(() => {
  const store = window.MKG_LINKS || {};
  if (store.appStore) {
    document
      .querySelectorAll('a[href="#app-store"], a[href="index.html#app-store"]')
      .forEach((a) => {
        a.href = store.appStore;
      });
  }
  if (store.playStore) {
    document
      .querySelectorAll('a[href="#play-store"], a[href="index.html#play-store"]')
      .forEach((a) => {
        a.href = store.playStore;
      });
  }
  const offlineInstaller = store.offlineMsi || store.governmentMsi;
  if (offlineInstaller) {
    document
      .querySelectorAll(
        'a[href="#offline-msi"], a[href="offline.html#offline-msi"], a[href="#government-msi"], a[href="government.html#government-msi"], a[href="offline.html#government-msi"]',
      )
      .forEach((a) => {
        a.href = offlineInstaller;
      });
  }
  if (store.windowsMsi) {
    document
      .querySelectorAll('a[href="#windows-msi"], a[href="index.html#windows-msi"]')
      .forEach((a) => {
        a.href = store.windowsMsi;
      });
  }
  if (store.macDmg) {
    document
      .querySelectorAll('a[href="#mac-dmg"], a[href="index.html#mac-dmg"]')
      .forEach((a) => {
        a.href = store.macDmg;
      });
  }

  const adsTagId = "AW-18556937590";
  const conversionSendTo = {
    download_windows: "AW-18556937590/uPEACML5icIdEPbK0ZBF",
    download_mac: "AW-18556937590/kazjCMX5icIdEPbK0ZBF",
  };

  function ensureAdsTag() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", adsTagId);
      const script = document.createElement("script");
      script.async = true;
      script.src =
        "https://www.googletagmanager.com/gtag/js?id=" + adsTagId;
      document.head.appendChild(script);
    }
  }

  function downloadClick(href) {
    const url = String(href || "");
    if (/mac-dmg|\.dmg(\?|#|$)/i.test(url)) {
      return { platform: "mac", edition: "standard", eventName: "download_mac" };
    }
    if (/offline-msi|government-msi|offline-v|MasterKeyGenie-Offline|government-v/i.test(url)) {
      return {
        platform: "windows",
        edition: "offline",
        eventName: "download_windows",
      };
    }
    if (/windows-msi|\.msi(\?|#|$)/i.test(url)) {
      return {
        platform: "windows",
        edition: "standard",
        eventName: "download_windows",
      };
    }
    return null;
  }

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      const info = downloadClick(link.getAttribute("href") || link.href);
      if (!info) return;
      const sendTo = conversionSendTo[info.eventName];
      if (!sendTo) return;

      const href = link.href;
      const openInNewTab =
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0 ||
        link.target === "_blank";

      ensureAdsTag();

      if (openInNewTab || !href) {
        window.gtag("event", "conversion", { send_to: sendTo });
        return;
      }

      event.preventDefault();
      let followed = false;
      const go = () => {
        if (followed) return;
        followed = true;
        window.location.href = href;
      };
      window.gtag("event", "conversion", {
        send_to: sendTo,
        event_callback: go,
      });
      window.setTimeout(go, 1000);
    },
    true,
  );

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        links.querySelectorAll(".nav-item.has-submenu.is-open").forEach((item) => {
          item.classList.remove("is-open");
          const btn = item.querySelector(".nav-submenu-toggle");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
      });
    });
  }

  document.querySelectorAll(".nav-item.has-submenu").forEach((item) => {
    const button = item.querySelector(".nav-submenu-toggle");
    if (!button) return;
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const open = !item.classList.contains("is-open");
      document.querySelectorAll(".nav-item.has-submenu.is-open").forEach((other) => {
        if (other === item) return;
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".nav-submenu-toggle");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest(".nav-item.has-submenu")) return;
    document.querySelectorAll(".nav-item.has-submenu.is-open").forEach((item) => {
      item.classList.remove("is-open");
      const btn = item.querySelector(".nav-submenu-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".nav-item.has-submenu.is-open").forEach((item) => {
      item.classList.remove("is-open");
      const btn = item.querySelector(".nav-submenu-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
