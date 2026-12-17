// Minimal consent manager for third-party scripts/embeds.
//
// Storage: localStorage["cac_consent_v1"] = JSON string:
//   { analytics: boolean, media: boolean, support: boolean, updatedAt: ISOString }
//
// Default: no optional categories enabled until opt-in.
(function () {
  var STORAGE_KEY = "cac_consent_v1";
  var GA_MEASUREMENT_ID = "G-SFJ8Y5E56M";
  var ZENDESK_SNIPPET_SRC =
    "https://static.zdassets.com/ekr/snippet.js?key=0de064eb-1892-4a0e-8ff9-bd8c3a3f49d8";
  // In-memory fallback when persistent storage is unavailable.
  var memoryConsent = null;

  function safeJsonParse(str) {
    try {
      return JSON.parse(str);
    } catch (e) {
      return null;
    }
  }

  function setStatus(message, isError) {
    var el = document.getElementById("consent-status");
    if (!el) return;
    el.textContent = message || "";
    el.setAttribute("data-level", isError ? "error" : "info");
  }

  function announceChoice(consent) {
    if (consent._persistenceFailed) {
      setStatus("Browser storage unavailable. Choices apply to this page only. Close it to end any previously loaded services.", true);
    } else {
      setStatus("Privacy settings saved.", false);
    }
  }

  function getConsent() {
    if (memoryConsent) return memoryConsent;
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? safeJsonParse(raw) : null;
      if (!parsed || !["analytics", "media", "support"].every(function (key) {
        return typeof parsed[key] === "boolean";
      })) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function setConsent(consent) {
    var payload = {
      analytics: consent.analytics === true,
      media: !!consent.media,
      support: !!consent.support,
      updatedAt: new Date().toISOString(),
    };
    // Best effort persist; fall back to memory if blocked.
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      memoryConsent = null;
    } catch (e) {
      memoryConsent = payload;
      // Let caller decide how to message the user.
      payload._persistenceFailed = true;
    }
    return payload;
  }

  function ensureDataLayer() {
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function () {
        window.dataLayer.push(arguments);
      };
  }

  function injectScriptOnce(id, src) {
    if (document.getElementById(id)) return;
    var s = document.createElement("script");
    s.id = id;
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function enableAnalytics() {
    ensureDataLayer();
    injectScriptOnce("ga4-gtag", "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_MEASUREMENT_ID));
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);
  }

  function enableZendesk() {
    // Configure Zendesk before loading.
    window.zESettings = {
      webWidget: {
        contactForm: { attachments: false },
      },
    };
    // Zendesk's loader expects the script tag id to be "ze-snippet" so it can
    // locate itself and extract the `key` query param.
    //
    // Use a plain script tag appended to <body> (no async) to closely match the
    // standard Zendesk embed pattern and avoid loader edge-cases.
    if (document.getElementById("ze-snippet")) return;
    var s = document.createElement("script");
    s.id = "ze-snippet";
    s.type = "text/javascript";
    // Provide the recommended zE queue stub for cases where the snippet is
    // injected dynamically. The Zendesk loader uses `window.zE.s` as a fallback
    // to locate its own script element and read the `key` param.
    window.zE =
      window.zE ||
      function () {
        (window.zE.q = window.zE.q || []).push(arguments);
      };
    window.zE.s = s;

    // Use setAttribute to ensure the URL (incl. query params) is preserved.
    s.setAttribute("src", ZENDESK_SNIPPET_SRC);
    s.addEventListener("load", function () {
      // Some configurations keep the launcher hidden unless explicitly shown.
      try {
        if (window.zE) window.zE("webWidget", "show");
      } catch (e) {}
    });
    (document.body || document.head).appendChild(s);
  }

  var placeholders = new WeakMap();

  function renderYouTubeEmbeds(enabled) {
    var embeds = document.querySelectorAll(".video-embed[data-youtube-id]");
    for (var i = 0; i < embeds.length; i++) {
      var el = embeds[i];
      if (!enabled && placeholders.has(el)) {
        el.replaceChildren(...placeholders.get(el));
        placeholders.delete(el);
        el.removeAttribute("data-rendered");
      }
      if (!enabled || placeholders.has(el)) continue;
      var videoId = el.getAttribute("data-youtube-id");
      if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) continue;

      // Replace placeholder with privacy-enhanced iframe.
      var iframe = document.createElement("iframe");
      iframe.width = "560";
      iframe.height = "315";
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(videoId) +
        "?rel=0";
      iframe.title = "CAC Ontology overview video";
      iframe.frameBorder = "0";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;

      // Clear placeholder and insert iframe.
      placeholders.set(el, Array.from(el.childNodes));
      el.replaceChildren(iframe);
      el.setAttribute("data-rendered", "true");
    }
  }

  function applyConsent(consent) {
    if (consent.analytics && !document.getElementById("ga4-gtag")) enableAnalytics();
    if (consent.support && !document.getElementById("ze-snippet")) enableZendesk();
    renderYouTubeEmbeds(consent.media);
  }

  function showBanner() {
    var banner = document.getElementById("consent-banner");
    if (!banner) return;
    banner.hidden = false;
  }

  function hideBanner() {
    var banner = document.getElementById("consent-banner");
    if (!banner) return;
    banner.hidden = true;
  }

  function openSettings() {
    var modal = document.getElementById("consent-settings");
    if (!modal) return;
    setStatus("", false);
    modal.showModal();
  }

  function closeSettings() {
    var modal = document.getElementById("consent-settings");
    if (!modal) return;
    modal.close();
  }

  function syncSettingsUi(consent) {
    var c = consent || { analytics: false, media: false, support: false };
    var a = document.getElementById("consent-analytics");
    var m = document.getElementById("consent-media");
    var s = document.getElementById("consent-support");
    if (a) a.checked = !!c.analytics;
    if (m) m.checked = !!c.media;
    if (s) s.checked = !!c.support;
  }

  function wireEvents() {
    // Banner buttons
    var acceptAll = document.getElementById("consent-accept-all");
    if (acceptAll) {
      acceptAll.addEventListener("click", function () {
        var c = setConsent({ analytics: true, media: true, support: true });
        hideBanner();
        applyConsent(c);
        announceChoice(c);
      });
    }

    var reject = document.getElementById("consent-reject");
    if (reject) {
      reject.addEventListener("click", function () {
        var c = setConsent({ analytics: false, media: false, support: false });
        hideBanner();
        // No third-party loads. Existing cookies (if any) must be handled by the vendor/browser.
        syncSettingsUi(c);
        announceChoice(c);
      });
    }

    var customize = document.getElementById("consent-customize");
    if (customize) {
      customize.addEventListener("click", function () {
        syncSettingsUi(getConsent());
        openSettings();
      });
    }

    // Settings open links/buttons
    var openButtons = document.querySelectorAll(".js-open-privacy-settings");
    for (var i = 0; i < openButtons.length; i++) {
      openButtons[i].addEventListener("click", function (e) {
        e.preventDefault();
        syncSettingsUi(getConsent());
        openSettings();
      });
      openButtons[i].hidden = false;
    }

    // Settings close
    var closeBtn = document.getElementById("consent-close");
    if (closeBtn) closeBtn.addEventListener("click", closeSettings);

    // Settings save
    var saveBtn = document.getElementById("consent-save");
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        var a = document.getElementById("consent-analytics");
        var m = document.getElementById("consent-media");
        var s = document.getElementById("consent-support");
        var previous = getConsent() || {};
        var c = setConsent({
          analytics: a.checked,
          media: m.checked,
          support: s.checked,
        });
        closeSettings();
        hideBanner();
        // A reload removes third-party scripts that already ran in this document.
        if ((previous.analytics && !c.analytics) || (previous.support && !c.support)) {
          if (!c._persistenceFailed) {
            window.location.reload();
            return;
          }
        }
        applyConsent(c);
        announceChoice(c);
      });
    }
  }

  // The native disclosure also works without scripting.
  function enhanceNavigation() {
    var menu = document.querySelector(".compact details");
    if (!menu) return;
    function closeOutside(event) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    }
    document.addEventListener("click", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !menu.open) return;
      menu.open = false;
      menu.querySelector("summary").focus();
    });
  }

  // Init
  document.addEventListener("DOMContentLoaded", function () {
    wireEvents();
    enhanceNavigation();

    var consent = getConsent();
    if (!consent) {
      // First visit: show banner, do not load third parties.
      showBanner();
      return;
    }

    // Returning visit: apply stored consent.
    applyConsent(consent);
    hideBanner();
  });
})();

