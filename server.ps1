param(
  [int]$Port = 4173
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ResolvedRoot = (Resolve-Path $Root).Path
$Listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $Port)
$Listener.Start()

Write-Host "DownAll local server listening on http://127.0.0.1:$Port/ (also http://localhost:$Port/)"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".ico"  = "image/x-icon"
  ".xml"  = "application/xml; charset=utf-8"
  ".txt"  = "text/plain; charset=utf-8"
}

function Send-HttpResponse {
  param(
    [System.Net.Sockets.NetworkStream]$Stream,
    [int]$StatusCode,
    [string]$StatusText,
    [string]$ContentType,
    [byte[]]$BodyBytes
  )
  $HeaderText = "HTTP/1.1 $StatusCode $StatusText`r`nContent-Type: $ContentType`r`nContent-Length: $($BodyBytes.Length)`r`nConnection: close`r`n`r`n"
  $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($HeaderText)
  $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
  if ($BodyBytes.Length -gt 0) {
    $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
  }
  $Stream.Flush()
}

try {
  while ($true) {
    $Client = $Listener.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::UTF8, $false, 4096, $true)
      $RequestLine = $Reader.ReadLine()
      if ([string]::IsNullOrWhiteSpace($RequestLine)) {
        $Client.Close()
        continue
      }

      $Parts = $RequestLine.Split(" ")
      $Method = $Parts[0].ToUpperInvariant()
      $RawTarget = if ($Parts.Length -ge 2) { $Parts[1] } else { "/" }
      $UrlPath = $RawTarget.Split("?")[0]

      $ContentLength = 0
      while ($true) {
        $Line = $Reader.ReadLine()
        if ($null -eq $Line -or $Line -eq "") { break }
        if ($Line -match "^Content-Length:\s*(\d+)") {
          $ContentLength = [int]$Matches[1]
        }
      }

      $BodyText = ""
      if ($ContentLength -gt 0) {
        $Buffer = New-Object char[] $ContentLength
        $TotalRead = 0
        while ($TotalRead -lt $ContentLength) {
          $ReadCount = $Reader.Read($Buffer, $TotalRead, $ContentLength - $TotalRead)
          if ($ReadCount -le 0) { break }
          $TotalRead += $ReadCount
        }
        $BodyText = -join $Buffer[0..($TotalRead - 1)]
      }

      if ($Method -eq "POST" -and $UrlPath -eq "/api/resolve") {
        $Payload = $null
        try { $Payload = $BodyText | ConvertFrom-Json } catch { $Payload = $null }

        if (-not $Payload -or -not $Payload.url) {
          $ErrBytes = [System.Text.Encoding]::UTF8.GetBytes('{"error":"A valid media URL is required."}')
          Send-HttpResponse -Stream $Stream -StatusCode 400 -StatusText "Bad Request" -ContentType "application/json; charset=utf-8" -BodyBytes $ErrBytes
          $Client.Close()
          continue
        }

        $Json = @{
          status  = "integration_required"
          message = "Local preview server active: configure MEDIA_PROVIDER_ENDPOINT and MEDIA_PROVIDER_API_KEY in api/resolve.js to enable real media downloads."
        } | ConvertTo-Json -Compress
        $JsonBytes = [System.Text.Encoding]::UTF8.GetBytes($Json)
        Send-HttpResponse -Stream $Stream -StatusCode 200 -StatusText "OK" -ContentType "application/json; charset=utf-8" -BodyBytes $JsonBytes
        $Client.Close()
        continue
      }

      $RelPath = $UrlPath.TrimStart("/")
      if ([string]::IsNullOrWhiteSpace($RelPath)) {
        $Candidate = Join-Path $ResolvedRoot "index.html"
      } else {
        $SafeRel = $RelPath -replace "/", "\"
        $Candidate = Join-Path $ResolvedRoot $SafeRel
        if (Test-Path $Candidate -PathType Container) {
          $Candidate = Join-Path $Candidate "index.html"
        } elseif (-not (Test-Path $Candidate -PathType Leaf)) {
          $IndexCandidate = Join-Path (Join-Path $ResolvedRoot $SafeRel) "index.html"
          if (Test-Path $IndexCandidate -PathType Leaf) {
            $Candidate = $IndexCandidate
          }
        }
      }

      if (Test-Path $Candidate -PathType Leaf) {
        $ResolvedFile = (Resolve-Path $Candidate).Path
        if ($ResolvedFile.StartsWith($ResolvedRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
          $Ext = [System.IO.Path]::GetExtension($ResolvedFile).ToLowerInvariant()
          $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
          $Bytes = [System.IO.File]::ReadAllBytes($ResolvedFile)
          Send-HttpResponse -Stream $Stream -StatusCode 200 -StatusText "OK" -ContentType $ContentType -BodyBytes $Bytes
          $Client.Close()
          continue
        }
      }

      $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      Send-HttpResponse -Stream $Stream -StatusCode 404 -StatusText "Not Found" -ContentType "text/plain; charset=utf-8" -BodyBytes $NotFound
    } catch {
      try {
        $Err = [System.Text.Encoding]::UTF8.GetBytes("500 Internal Server Error")
        Send-HttpResponse -Stream $Stream -StatusCode 500 -StatusText "Internal Server Error" -ContentType "text/plain; charset=utf-8" -BodyBytes $Err
      } catch {}
    } finally {
      $Client.Close()
    }
  }
} finally {
  $Listener.Stop()
}
