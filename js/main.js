(function () {
  if (document.querySelector(".wa-float")) return;
  var link = document.createElement("a");
  link.className = "wa-float";
  link.href = "https://wa.me/8615018485957";
  link.rel = "noopener";
  link.setAttribute("aria-label", "Написать в WhatsApp: +86 150 1848 5957");
  link.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.01 3C9.39 3 4 8.3 4 14.82c0 2.61.86 5.03 2.32 7.01L4.7 28.3l6.68-1.74A12.1 12.1 0 0 0 16.01 26.6C22.63 26.6 28 21.32 28 14.82 28 8.3 22.63 3 16.01 3zm0 21.78c-1.86 0-3.6-.5-5.1-1.38l-.36-.21-3.96 1.03 1.06-3.85-.24-.4a9.7 9.7 0 0 1-1.5-5.15c0-5.4 4.48-9.8 10.1-9.8s10.1 4.4 10.1 9.8-4.48 9.96-10.1 9.96zm5.54-7.34c-.3-.15-1.8-.88-2.08-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.46-2.42-1.48-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.14 4.53 1.92.82 2.67.89 3.63.75.59-.09 1.8-.73 2.05-1.44.25-.7.25-1.31.18-1.44-.08-.12-.28-.2-.58-.35z"/></svg>';
  document.body.appendChild(link);
  document.body.classList.add("has-wa-float");
})();

(function () {
  if (document.querySelector(".mail-float")) return;
  var address = "summer@yucore.ltd";
  var wrap = document.createElement("div");
  wrap.className = "mail-float-wrap";

  var button = document.createElement("button");
  button.type = "button";
  button.className = "mail-float";
  button.setAttribute("aria-label", "Электронная почта");
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "mail-float-panel");
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3.25" y="5.25" width="17.5" height="13.5" rx="1.4" stroke="#ffffff" stroke-width="3.6"/><path d="M4 7.15 12 13.05 20 7.15" stroke="#ffffff" stroke-width="3.6"/><rect x="3.25" y="5.25" width="17.5" height="13.5" rx="1.4" stroke="currentColor" stroke-width="1.7"/><path d="M4 7.15 12 13.05 20 7.15" stroke="currentColor" stroke-width="1.7"/></svg>';

  var panel = document.createElement("div");
  panel.id = "mail-float-panel";
  panel.className = "mail-float-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Электронная почта");
  panel.innerHTML = '<span class="mail-float-address">' + address + '</span><button type="button" class="mail-float-copy">Копировать</button><span class="mail-float-status" aria-live="polite"></span>';

  wrap.appendChild(panel);
  wrap.appendChild(button);
  document.body.appendChild(wrap);
  document.body.classList.add("has-mail-float");

  var copyBtn = panel.querySelector(".mail-float-copy");
  var status = panel.querySelector(".mail-float-status");
  var copyTimer = null;

  function setOpen(open) {
    panel.hidden = !open;
    button.setAttribute("aria-expanded", open ? "true" : "false");
    wrap.classList.toggle("is-open", open);
    if (!open) {
      copyBtn.textContent = "Копировать";
      copyBtn.classList.remove("is-copied");
      status.textContent = "";
      if (copyTimer) {
        clearTimeout(copyTimer);
        copyTimer = null;
      }
    }
  }

  function showCopied() {
    copyBtn.textContent = "Скопировано";
    copyBtn.classList.add("is-copied");
    status.textContent = "Адрес скопирован";
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(function () {
      copyBtn.textContent = "Копировать";
      copyBtn.classList.remove("is-copied");
      status.textContent = "";
      copyTimer = null;
    }, 2000);
  }

  function fallbackCopy() {
    var field = document.createElement("textarea");
    field.value = address;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(field);
    showCopied();
  }

  button.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    setOpen(panel.hidden);
  });

  copyBtn.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(showCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  });

  document.addEventListener("click", function (event) {
    if (!panel.hidden && !wrap.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !panel.hidden) {
      setOpen(false);
      button.focus();
    }
  });

  var nav = document.getElementById("site-nav");
  if (nav && typeof MutationObserver === "function") {
    var observer = new MutationObserver(function () {
      if (nav.classList.contains("is-open")) setOpen(false);
    });
    observer.observe(nav, { attributes: true, attributeFilter: ["class"] });
  }
})();

(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  var path = location.pathname;
  var marks = [
    ["/products/", "/products/"],
    ["/applications/", "/applications/"],
    ["/industries/", "/industries/"],
    ["/about/", "/about/"],
    ["/faq/", "/faq/"]
  ];
  marks.forEach(function (pair) {
    if (path.indexOf(pair[0]) === 0) {
      var link = document.querySelector('#site-nav a[href="' + pair[1] + '"]');
      if (link) link.setAttribute("aria-current", "page");
    }
  });
  if (path === "/quote/" || path === "/quote/index.html") {
    document.querySelectorAll('a.btn-quote').forEach(function (link) {
      link.setAttribute("aria-current", "page");
    });
  }

  var form = document.getElementById("quote-form");
  if (!form) return;

  var params = new URLSearchParams(location.search);
  var need = params.get("need");
  if (need && /^[a-z0-9-]+$/.test(need)) {
    var option = form.querySelector('option[data-slug="' + need + '"]');
    if (option) option.selected = true;
  }
  var modelParam = params.get("model");
  if (modelParam && /^[A-Za-z0-9][A-Za-z0-9 ._-]{0,79}$/.test(modelParam)) {
    var modelInput = form.querySelector('[name="model"]');
    if (modelInput && !modelInput.value) modelInput.value = modelParam;
  }

  var errorBox = document.getElementById("form-error");
  function showError(message) {
    if (!errorBox) return;
    errorBox.textContent = message;
    errorBox.classList.add("is-on");
  }

  form.addEventListener("submit", function (event) {
    if (form.dataset.fallback === "1") return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    event.preventDefault();
    var contact = form.querySelector('[name="email_or_whatsapp"]');
    var reply = form.querySelector('[name="_replyto"]');
    if (reply && contact && contact.value.indexOf("@") !== -1) {
      reply.value = contact.value.trim();
    }
    var subject = form.querySelector('[name="_subject"]');
    var needField = form.querySelector('[name="need"]');
    if (subject && needField && needField.value) {
      var modelNow = form.querySelector('[name="model"]');
      var modelBit = modelNow && modelNow.value ? " / " + modelNow.value.trim() : "";
      subject.value = "Запрос КП Yucore: " + needField.value + modelBit;
    }
    var source = form.querySelector('[name="source_page"]');
    if (source) source.value = document.referrer || location.href;
    var button = form.querySelector('[type="submit"]');
    var label = button ? button.textContent : "";
    if (button) {
      button.disabled = true;
      button.textContent = "Отправка…";
    }
    var action = form.getAttribute("action") || "";
    var ajax = action.replace("://formsubmit.co/", "://formsubmit.co/ajax/");
    fetch(ajax, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        var ok = response.ok && (data.success === true || data.success === "true");
        if (ok) {
          location.href = "/quote/thanks/";
          return;
        }
        var raw = (data && data.message) ? String(data.message) : "";
        if (raw.toLowerCase().indexOf("activat") !== -1) {
          showError("Форма на сайте пока не доставляет сообщения в почтовый ящик компании. Отправьте этот запрос в WhatsApp или по электронной почте, чтобы он дошёл до Summer.");
        } else {
          showError("Служба формы не приняла запрос. Отправьте его в WhatsApp или по электронной почте — он дойдёт до Summer.");
        }
        if (button) {
          button.disabled = false;
          button.textContent = label;
        }
      });
    }).catch(function () {
      form.dataset.fallback = "1";
      form.submit();
    });
  });
})();

(function () {
  var root = document.querySelector("[data-showcase]");
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll(".showcase-slide"));
  var dots = Array.prototype.slice.call(root.querySelectorAll("[data-dot]"));
  var lineLink = root.querySelector("[data-showcase-line]");
  var slogan = root.querySelector(".showcase-slogan");
  var frame = root.querySelector(".hero-frame");
  var prev = root.querySelector("[data-showcase-prev]");
  var next = root.querySelector("[data-showcase-next]");
  var index = 0;
  var timer = 0;
  var hoverPaused = false;
  var focusPaused = false;
  var pointerDown = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hold = 5500;

  function show(n) {
    var nextIndex = (n + slides.length) % slides.length;
    var prevIndex = index;
    var changed = nextIndex !== prevIndex;
    index = nextIndex;
    slides.forEach(function (slide, i) {
      var on = i === index;
      slide.classList.toggle("is-current", on);
      slide.classList.toggle("is-leaving", changed && !reduce.matches && i === prevIndex && !on);
      if (on) {
        slide.removeAttribute("aria-hidden");
        slide.removeAttribute("inert");
      } else {
        slide.setAttribute("aria-hidden", "true");
        slide.setAttribute("inert", "");
      }
    });
    dots.forEach(function (dot, i) {
      var on = i === index;
      dot.setAttribute("aria-selected", on ? "true" : "false");
      if (on) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    var current = slides[index];
    var sloganOn = !!(current && current.hasAttribute("data-slogan"));
    if (frame) frame.classList.toggle("is-slogan", sloganOn);
    if (slogan) slogan.setAttribute("aria-hidden", sloganOn ? "false" : "true");
    if (lineLink && current) {
      if (sloganOn) {
        lineLink.textContent = "";
        lineLink.setAttribute("hidden", "");
        lineLink.setAttribute("tabindex", "-1");
      } else {
        lineLink.removeAttribute("hidden");
        lineLink.removeAttribute("tabindex");
        lineLink.textContent = current.getAttribute("data-line") || "";
        lineLink.setAttribute("href", current.getAttribute("href") || "#");
      }
    }
    if (frame && current) {
      frame.setAttribute("data-ink", current.getAttribute("data-ink") || "paper");
      var scrim = current.getAttribute("data-scrim");
      if (scrim) frame.setAttribute("data-scrim", scrim);
      else frame.removeAttribute("data-scrim");
    }
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = 0;
    }
  }

  function start() {
    stop();
    if (reduce.matches || hoverPaused || focusPaused) return;
    timer = window.setInterval(function () {
      show(index + 1);
    }, hold);
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      show(i);
      start();
    });
  });
  if (prev) prev.addEventListener("click", function () { show(index - 1); start(); });
  if (next) next.addEventListener("click", function () { show(index + 1); start(); });

  root.addEventListener("mouseenter", function () {
    hoverPaused = true;
    stop();
  });
  root.addEventListener("mouseleave", function () {
    hoverPaused = false;
    start();
  });
  root.addEventListener("pointerdown", function () {
    pointerDown = true;
  });
  root.addEventListener("pointerup", function () {
    window.setTimeout(function () { pointerDown = false; }, 0);
  });
  root.addEventListener("pointercancel", function () {
    pointerDown = false;
  });
  root.addEventListener("focusin", function () {
    if (pointerDown) return;
    focusPaused = true;
    stop();
  });
  root.addEventListener("focusout", function (event) {
    if (root.contains(event.relatedTarget)) return;
    focusPaused = false;
    start();
  });
  root.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    var tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    event.preventDefault();
    show(index + (event.key === "ArrowRight" ? 1 : -1));
    start();
  });
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", function () {
      if (reduce.matches) {
        slides.forEach(function (slide) { slide.classList.remove("is-leaving"); });
        stop();
      } else {
        start();
      }
    });
  }

  show(0);
  start();
})();

(function () {
  var frame = document.querySelector(".home-bridge-frame");
  if (!frame) return;
  var video = frame.querySelector(".home-bridge-video");
  var button = frame.querySelector(".home-bridge-toggle");
  if (!video || !button) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function paint() {
    var paused = video.paused;
    button.textContent = paused ? "Воспроизвести" : "Пауза";
    button.setAttribute("aria-pressed", paused ? "false" : "true");
  }
  function setPaused(paused) {
    if (paused) video.pause();
    else {
      var pending = video.play();
      if (pending && typeof pending.catch === "function") pending.catch(function () {});
    }
  }
  function applyMotion() {
    if (reduce.matches) {
      video.removeAttribute("autoplay");
      video.pause();
      try { video.currentTime = 0; } catch (e) {}
      paint();
      return;
    }
    video.setAttribute("autoplay", "");
    setPaused(false);
  }

  button.addEventListener("click", function () {
    setPaused(!video.paused);
  });
  video.addEventListener("click", function () {
    setPaused(!video.paused);
  });
  video.addEventListener("play", paint);
  video.addEventListener("pause", paint);
  frame.addEventListener("keydown", function (event) {
    if (event.key !== " " && event.key !== "Enter") return;
    if (event.target === button) return;
    event.preventDefault();
    setPaused(!video.paused);
  });
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", applyMotion);
  }
  applyMotion();
})();
