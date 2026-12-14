/* Sangres del Uruguay - PWA v1.0.0 */

(() => {
  "use strict";

  let installPrompt = null;

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none"
        });

        console.log("SDU PWA: Service Worker registrado.");
      } catch (error) {
        console.error("SDU PWA:", error);
      }
    });
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;

    window.dispatchEvent(
      new Event("sdu-install-available")
    );
  });

  window.instalarSDU = async function () {
    if (installPrompt) {
      await installPrompt.prompt();

      const result = await installPrompt.userChoice;
      installPrompt = null;

      return result.outcome === "accepted";
    }

    alert(
      "Para instalar Sangres del Uruguay, utiliza la opción " +
      "Instalar aplicación o Añadir a pantalla de inicio " +
      "del menú de tu navegador."
    );

    return false;
  };

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    console.log("Sangres del Uruguay instalado.");
  });

  if (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  ) {
    document.documentElement.classList.add("sdu-app");
  }
})();
