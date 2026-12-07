// The app page: whether this browser is showing the site as an installed app,
// and how to install it, said plainly, with no screenshots of a store that
// does not sell it.

(function () {
  "use strict";

  var standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  document.documentElement.classList.toggle("is-standalone", standalone);

  var status = document.querySelector("[data-app-status]");
  var button = document.querySelector("[data-app-install]");
  var hint = document.querySelector("[data-app-hint]");
  var installable = null;

  var say = function (text) {
    if (status) status.textContent = text;
  };

  if (standalone) {
    say("This window is the app: installed, offline, and on your home screen.");
    if (button) button.hidden = true;
  } else {
    say("This is the site in a browser tab. Install it and it opens from your home screen, with or without a connection.");
  }

  // Chromium decides on its own whether to offer the install, and hands the
  // offer over as an event. When it does, the button opens the real prompt;
  // when it does not, the button still answers, with the browser menu instead.
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    installable = event;
    if (hint) hint.hidden = true;
  });

  if (button) {
    button.addEventListener("click", function () {
      if (installable) {
        installable.prompt();
        installable = null;
        return;
      }
      var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
      var text = ios
        ? "On an iPhone or iPad, open the Share button at the foot of the screen and choose Add to Home Screen."
        : "Open this browser's menu (the three dots at the top right) and choose Install app, or Add to Home screen.";
      if (hint) {
        hint.textContent = text;
        hint.hidden = false;
      }
    });
  }

  window.addEventListener("appinstalled", function () {
    say("Installed. It opens from your home screen from now on.");
    if (button) button.hidden = true;
    if (hint) hint.hidden = true;
  });

  // Register the service worker that makes the app work offline. The file sits
  // inside the app folder because GitHub Pages serves the site from a
  // subfolder, and a service worker may only control what is beneath it.
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(function () {});
  }
})();
