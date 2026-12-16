(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme");
  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("main-nav");

  // Restore saved theme
  try {
    var savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      root.setAttribute("data-theme", savedTheme);
    }
  } catch (e) {}

  function isDarkActive() {
    var attr = root.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function syncThemeLabel() {
    if (!themeBtn) return;
    themeBtn.textContent = isDarkActive() ? "Light" : "Dark";
  }

  syncThemeLabel();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = isDarkActive() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncThemeLabel();
    });
  }

  // Mobile navigation toggle
  function setMenuState(open) {
    if (!nav || !menuBtn) return;
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "Close" : "Menu";
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = nav.classList.contains("open");
      setMenuState(!isOpen);
    });

    // Close menu when a nav link is tapped on mobile
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuState(false);
      });
    });

    // Reset menu state when resizing to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) {
        setMenuState(false);
      }
    });
  }
})();
