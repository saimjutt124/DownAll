import { validateMediaUrl } from "./validators.js";
import { resolveMediaViaApi } from "./api-client.js";
import { initNavigation } from "./nav.js";
import { initFaqAccordions } from "./faq.js";
import { initTheme } from "./theme.js";
import { initI18n, t } from "./i18n.js";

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
  const qualityButtons = widget.querySelectorAll("[data-quality-value]");

  if (!form || !input || !submitBtn || !statusRegion) return;

  let isSubmitting = false;
  let selectedQuality = toolId === "youtube-mp3" || toolId === "instagram-mp3" ? "mp3" : "auto";

  const syncClearButton = () => {
    if (!clearBtn) return;
    clearBtn.classList.toggle("is-visible", input.value.trim().length > 0);
  };

  qualityButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      selectedQuality = btn.getAttribute("data-quality-value") || "auto";
      qualityButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-selected", active);
        other.setAttribute("aria-pressed", String(active));
      });
    });
  });

  const setLoading = (isLoading) => {
    isSubmitting = isLoading;
    submitBtn.disabled = isLoading;
    if (pasteBtn) pasteBtn.disabled = isLoading;
    submitBtn.classList.toggle("is-loading", isLoading);
    form.setAttribute("aria-busy", String(isLoading));

    const submitTextKey = toolId === "youtube-mp3" || toolId === "instagram-mp3" ? "hero.convert" : "hero.download";
    if (isLoading) {
      submitBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${escapeHtml(t("hero.processing"))}</span>`;
    } else {
      const iconSvg =
        toolId === "youtube-mp3" || toolId === "instagram-mp3"
          ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
          : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5"/><path d="M5 20h14"/></svg>';
      submitBtn.innerHTML = `${iconSvg}<span data-i18n="${submitTextKey}">${escapeHtml(t(submitTextKey))}</span>`;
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
      ? `<img src="${escapeHtml(result.thumbnailUrl)}" alt="Thumbnail for ${escapeHtml(result.title)}" loading="lazy" width="68" height="52" />`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;

    const formatRows = result.formats
      .map((fmt) => {
        const hasValidUrl = typeof fmt.downloadUrl === "string" && /^https?:\/\//i.test(fmt.downloadUrl);
        const actionBtn = hasValidUrl
          ? `<a class="btn btn--primary" href="${escapeHtml(fmt.downloadUrl)}" download rel="noopener noreferrer">${escapeHtml(t("hero.download"))} ${escapeHtml(fmt.format || "File")}</a>`
          : `<button class="btn btn--secondary btn--disabled" type="button" disabled>Unavailable</button>`;
        return `
          <div class="format-row">
            <div class="format-row__info">
              <span class="format-tag">${escapeHtml(fmt.format || "MP4")}</span>
              <div>
                <strong>${escapeHtml(fmt.quality || "Standard Quality")}</strong>
                ${fmt.size ? `<div class="format-meta">${escapeHtml(fmt.size)}</div>` : ""}
              </div>
            </div>
            ${actionBtn}
          </div>
        `;
      })
      .join("");

    statusRegion.innerHTML = `
      <div class="result-card">
        <div class="result-card__header">
          <div class="result-card__meta">
            <div class="result-card__thumb">${thumbMarkup}</div>
            <div>
              <span class="result-card__platform">${escapeHtml(result.platformName)} &bull; ${escapeHtml(result.contentType)}</span>
              <h3 class="result-card__title">${escapeHtml(result.title)}</h3>
              ${result.author ? `<div class="result-card__sub">${escapeHtml(result.author)}</div>` : ""}
              ${result.duration ? `<div class="result-duration">Duration: ${escapeHtml(result.duration)}</div>` : ""}
            </div>
          </div>
          <span class="result-badge result-badge--ready">${escapeHtml(t("res.readyBadge"))}</span>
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
              <h3 class="result-card__title">${escapeHtml(t("res.verified"))} (ID: ${escapeHtml(result.mediaId)})</h3>
              <div class="result-card__sub">${escapeHtml(result.normalizedUrl)}</div>
            </div>
          </div>
          <span class="result-badge result-badge--config">${escapeHtml(t("res.configBadge"))}</span>
        </div>
        <div class="integration-notice">
          <strong>${escapeHtml(t("res.noDownloadTitle"))}</strong>
          ${escapeHtml(t("res.noDownloadBody"))}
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
        renderAlert("info", t("err.clipboardUnsupported"), t("err.clipboardUnsupportedDesc"));
        input.focus();
        return;
      }

      try {
        const text = await navigator.clipboard.readText();
        if (!text || !text.trim()) {
          renderAlert("info", t("err.clipboardEmpty"), t("err.clipboardEmptyDesc"));
          return;
        }
        input.value = text.trim();
        syncClearButton();
        statusRegion.innerHTML = "";
        const pastedCheck = validateMediaUrl(input.value, toolId);
        if (!pastedCheck.valid) {
          renderAlert(
            "error",
            t("err.invalidTitle"),
            t(pastedCheck.errorKey) || pastedCheck.error,
            pastedCheck.suggestedRoute || "",
            pastedCheck.suggestedLabel || ""
          );
        }
        input.focus();
      } catch {
        renderAlert("info", t("err.clipboardDenied"), t("err.clipboardDeniedDesc"));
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
    if (isSubmitting) return;

    const validation = validateMediaUrl(input.value, toolId);

    if (!validation.valid) {
      renderAlert(
        "error",
        t("err.invalidTitle"),
        t(validation.errorKey) || validation.error,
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
      quality: selectedQuality,
      parsed: validation
    });

    setLoading(false);

    if (result.status === "ready") {
      renderReadyResult(result);
    } else if (result.status === "integration_required") {
      renderIntegrationRequired(result);
    } else {
      const msg = result.errorKey ? t(result.errorKey) : result.message;
      renderAlert("error", t("err.processTitle"), msg || "An unexpected error occurred.");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initI18n();
  initNavigation();
  initFaqAccordions();
  initDownloaderWidget();
});
