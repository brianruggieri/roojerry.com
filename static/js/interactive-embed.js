/* =============================================================
   Interactive Embed — Reusable fullscreen takeover controller
   Manages play/close, iframe lifecycle, fullscreen takeover,
   and hides site chrome (nav, background controls, etc.)
   when the interactive is active.

   Any project with an `interactive` front-matter param gets
   this behavior automatically.
   ============================================================= */

(function () {
  "use strict";

  var previews = document.querySelectorAll(".ie-preview");
  if (!previews.length) return; // no interactive triggers on this page

  var overlay = document.getElementById("ie-overlay");
  var backdrop = overlay && overlay.querySelector(".ie-overlay__backdrop");
  var closeBtn = overlay && overlay.querySelector(".ie-overlay__close");
  var frame = overlay && overlay.querySelector(".ie-overlay__frame");
  var src;
  if (!overlay || !frame) return;

  var isOpen = false;
  var activeOrigin = null;
  var closeTimer = null;

  /* Every iframe navigation after its first one adds an entry to the tab's
     joint session history. If close loaded about:blank into the same frame and
     the next open loaded the experiment again, browser Back (or a swipe) would
     only step the hidden frame back to about:blank inside the still-open
     overlay: a blank, themed screen. So each session gets a fresh iframe whose
     first navigation replaces its initial blank page and adds nothing. */
  function freshFrame() {
    var next = frame.cloneNode(false);
    next.setAttribute("src", "about:blank");
    next.removeAttribute("style");
    frame.replaceWith(next);
    frame = next;
  }

  // A page restored from history without the back/forward cache comes back
  // with the overlay closed, but the browser may reload the experiment the
  // frame last showed into it. Start every fresh page load from a clean frame.
  freshFrame();

  /* ── Helpers ── */

  function getPreviewRect() {
    return (activeOrigin || previews[0]).getBoundingClientRect();
  }

  function setFrameRect(rect) {
    frame.style.top = rect.top + "px";
    frame.style.left = rect.left + "px";
    frame.style.width = rect.width + "px";
    frame.style.height = rect.height + "px";
  }

  function lockScroll() {
    // html is the page scroller (background.css sets html { overflow-y: auto }),
    // so body { overflow: hidden } alone doesn't stop viewport scroll
    document.documentElement.style.overflow = "hidden";
  }

  function unlockScroll() {
    document.documentElement.style.overflow = "";
  }

  /* ── Open: play button clicked ── */

  function open(trigger) {
    if (isOpen) return;
    isOpen = true;

    activeOrigin = trigger.closest("[data-ie-origin]") || trigger;
    src = trigger.dataset.src;
    overlay.dataset.ieTheme = activeOrigin.dataset.ieTheme || "";

    var rect = getPreviewRect();

    // Position iframe exactly over the preview
    setFrameRect(rect);

    // Load the iframe src (deferred until open)
    if (!frame.src || frame.src === "about:blank") {
      frame.src = src;
    }

    // Show the overlay in the browser top layer — immune to page z-index
    overlay.showModal();

    // Hide site chrome (nav, bg controls, field controls, etc.)
    document.body.classList.add("ie-fullscreen-active");

    // Force layout before expanding
    void overlay.offsetHeight;

    // Expand: drop the inline preview rect so the CSS stage below the site bar
    // takes over. It stays right through rotation and toolbar changes.
    requestAnimationFrame(function () {
      frame.style.top = "";
      frame.style.left = "";
      frame.style.width = "";
      frame.style.height = "";
      overlay.classList.add("is-expanded");
    });

    lockScroll();
  }

  /* ── Close: close button clicked ── */

  function close() {
    if (!isOpen) return;

    // Animate back to the preview rect
    var rect = getPreviewRect();
    overlay.classList.remove("is-expanded");

    setFrameRect(rect);

    // Restore site chrome
    document.body.classList.remove("ie-fullscreen-active");

    // Wait for transition, then tear down
    var closing = frame;
    var onEnd = function () {
      closing.removeEventListener("transitionend", onEnd);
      clearTimeout(closeTimer);
      closeTimer = null;
      overlay.close();
      delete overlay.dataset.ieTheme;
      // Unload the experiment to free resources, without adding history
      freshFrame();
      unlockScroll();
      isOpen = false;
      activeOrigin = null;
    };

    closing.addEventListener("transitionend", onEnd);

    // Fallback timeout if transitionend doesn't fire (matches slowest CSS transition).
    // onEnd clears it, so it can never tear down an overlay reopened after this close.
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      if (isOpen) {
        onEnd();
      }
    }, 1000);
  }

  /* ── Event bindings ── */

  previews.forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      open(el);
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(el);
      }
    });
  });

  closeBtn.addEventListener("click", close);

  // Escape fires the dialog's cancel event — intercept so we get the
  // shrink-back animation instead of an instant close
  overlay.addEventListener("cancel", function (e) {
    e.preventDefault();
    close();
  });
})();
