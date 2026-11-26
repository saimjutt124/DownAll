import { validateMediaUrl } from "./validators.js";
import { resolveMediaViaApi } from "./api-client.js";
import { initNavigation } from "./nav.js";
import { initFaqAccordions } from "./faq.js";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function initDownloaderWidget() {
  const widget = document.querySelector("[data-downloader]");
  if (!widget) return;

  const toolId = widget.getAttribute("data-tool-id") || "all";
  const form = widget.querySelector("[data-downloader-form]");
  const input = widget.querySelector("[data-downloader-input]");
  const pasteBtn = widget.querySelector("[data-paste-btn]");
  const clearBtn = widget.querySelector("[data-clear-btn]");
  const submitBtn = widget.querySelector("[data-submit-btn]");
  const statusRegion = widget.querySelector("[data-downloader-status]");
  const sampleChips = widget.querySelectorAll("[data-sample-url]");

  if (!form || !input || !submitBtn || !statusRegion) return;

  const defaultBtnHtml = submitBtn.innerHTML;

  const syncClearButton = () => {
    if (!clearBtn) return;
    clearBtn.classList.toggle("is-visible", input.value.trim().length > 0);
  };

  const setLoading = (isLoading) => {
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle("is-loading", isLoading);
    if (isLoading) {
      submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Processing...</span>';
    } else {
      submitBtn.innerHTML = defaultBtnHtml;
    }
  };

  const renderAlert = (variant, title, message, linkHref = "", linkLabel = "") => {
    const linkMarkup =
      linkHref && linkLabel
        ? `<a class="alert__link" href="${escapeHtml(linkHref)}">${escapeHtml(linkLabel)} &rarr;</a>`
        : "";
    statusRegion.innerHTML = `
      <div class="alert alert--${escapeHtml(variant)}" role="${variant === "error" ? "alert" : "status"}">
        <div class="alert__body">
          <div class="alert__title">${escapeHtml(title)}</div>
          <div>${escapeHtml(message)}</div>
          ${linkMarkup}
        </div>
      </div>
    `;
  };

  const renderReadyResult = (result) => {
    const thumbMarkup = result.thumbnailUrl
      ? `<img src="${escapeHtml(result.thumbnailUrl)}" alt="Thumbnail for ${escapeHtml(result.title)}" />`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;

    const formatRows = result.formats
      .map(
        (fmt) => `
          <div class="format-row">
            <div class="format-row__info">
              <span class="format-tag">${escapeHtml(fmt.format || "MP4")}</span>
              <div>
                <strong>${escapeHtml(fmt.quality || "Standard Quality")}</strong>
                ${fmt.size ? `<div class="format-meta">${escapeHtml(fmt.size)}</div>` : ""}
              </div>
            </div>
            <a class="btn btn--primary" href="${escapeHtml(fmt.downloadUrl)}" download rel="noopener noreferrer">
              Download ${escapeHtml(fmt.format || "File")}
            </a>
          </div>
        `
      )
      .join("");

    statusRegion.innerHTML = `
      <div class="result-card">
        <div class="result-card__header">
          <div class="result-card__meta">
            <div class="result-card__thumb">${thumbMarkup}</div>
            <div>
              <span class="result-card__platform">${escapeHtml(result.platformName)} &bull; ${escapeHtml(result.contentType)}</span>
              <h3 class="result-card__title">${escapeHtml(result.title)}</h3>
              ${result.author ? `<div class="result-card__sub">Creator: ${escapeHtml(result.author)}</div>` : ""}
            </div>
          </div>
          <span class="result-badge result-badge--ready">Ready to Download</span>
        </div>
        <div class="result-formats">${formatRows}</div>
      </div>
    `;
  };

  const renderIntegrationRequired = (result) => {
    statusRegion.innerHTML = `
      <div class="result-card">
        <div class="result-card__header">
          <div class="result-card__meta">
            <div class="result-card__thumb" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
            </div>
            <div>
              <span class="result-card__platform">${escapeHtml(result.platformName)} &bull; ${escapeHtml(result.contentType)}</span>
              <h3 class="result-card__title">Valid URL Verified (ID: ${escapeHtml(result.mediaId)})</h3>
              <div class="result-card__sub">${escapeHtml(result.normalizedUrl)}</div>
            </div>
          </div>
          <span class="result-badge result-badge--config">Backend Integration Required</span>
        </div>
        <div class="integration-notice">
          <strong>No media file was downloaded</strong>
          DownAll verified your ${escapeHtml(result.platformName)} URL, but a licensed media extraction API is not connected in this environment (${escapeHtml(result.reason)}).
          To enable real downloads, configure a legitimate provider in <code>api/resolve.js</code> (via <code>MEDIA_PROVIDER_ENDPOINT</code> and <code>MEDIA_PROVIDER_API_KEY</code>) or point <code>window.DOWNALL_API_ENDPOINT</code> to your backend service.
        </div>
      </div>
    `;
  };

  input.addEventListener("input", syncClearButton);
  syncClearButton();

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      syncClearButton();
      statusRegion.innerHTML = "";
      input.focus();
    });
  }

  if (pasteBtn) {
    pasteBtn.addEventListener("click", async () => {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        renderAlert(
          "info",
          "Clipboard access unavailable",
          "Your browser does not allow automatic clipboard reading here. Click the input box and press Ctrl+V (or Cmd+V on Mac) to paste your link."
        );
        input.focus();
        return;
      }

      try {
        const text = await navigator.clipboard.readText();
        if (!text || !text.trim()) {
          renderAlert(
            "info",
            "Clipboard is empty",
            "Copy an Instagram, Snapchat, or YouTube link first, then click Paste again."
          );
          return;
        }
        input.value = text.trim();
        syncClearButton();
        statusRegion.innerHTML = "";
        input.focus();
      } catch {
        renderAlert(
          "info",
          "Clipboard permission needed",
          "Please allow clipboard access when prompted, or paste the URL manually using Ctrl+V / Cmd+V."
        );
        input.focus();
      }
    });
  }

  sampleChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const sample = chip.getAttribute("data-sample-url");
      if (!sample) return;
      input.value = sample;
      syncClearButton();
      statusRegion.innerHTML = "";
      input.focus();
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const validation = validateMediaUrl(input.value, toolId);

    if (!validation.valid) {
      renderAlert(
        "error",
        "Invalid or unsupported URL",
        validation.error,
        validation.suggestedRoute || "",
        validation.suggestedLabel || ""
      );
      return;
    }

    setLoading(true);
    statusRegion.innerHTML = "";

    const result = await resolveMediaViaApi({
      url: validation.normalizedUrl,
      toolId,
      parsed: validation
    });

    setLoading(false);

    if (result.status === "ready") {
      renderReadyResult(result);
    } else if (result.status === "integration_required") {
      renderIntegrationRequired(result);
    } else {
      renderAlert("error", "Unable to process link", result.message || "An unexpected error occurred.");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initFaqAccordions();
  initDownloaderWidget();
});
