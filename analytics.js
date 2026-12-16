// Certificado Médico Virtual — Google Analytics 4
//
// Para activar la medición, pega aquí el ID de medición de GA4 (formato G-XXXXXXXXXX).
// Mientras esté vacío, este archivo no carga nada ni envía datos.
var GA_MEASUREMENT_ID = "G-D2N0VT0G86";

(function () {
  if (!GA_MEASUREMENT_ID) return;

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);

  // Cada clic a WhatsApp se registra como "generate_lead" (marcarlo como evento clave en GA4).
  // data-servicio y data-ubicacion en el enlace dicen qué servicio y qué botón fue.
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest('a[href*="wa.me/"]') : null;
    if (!link) return;
    window.gtag("event", "generate_lead", {
      method: "whatsapp",
      servicio: link.getAttribute("data-servicio") || "general",
      ubicacion: link.getAttribute("data-ubicacion") || "otro",
      transport_type: "beacon"
    });
  });
})();
