/* =================================================================
   CONFIG · Interruptores de efectos
   Pon calquera flag a false para desactivar ese efecto.
   Con prefers-reduced-motion: reduce desactívanse TODOS os efectos
   de movemento automaticamente, independentemente destes valores.
   ================================================================= */
window.CONFIG = {
  intro: true,            // Néboa + anel de crecemento (1 vez por sesión)
  introFallbackMs: 3200,  // Pase o que pase, o contido amósase a este tempo
  windCanvas: true,       // Follas e trazos de vento no hero
  windCount: 48,          // Número de follas/trazos
  reveal: true,           // data-reveal escalonado
  split: true,            // Titulares data-split palabra a palabra
  glowText: true,         // Texto "quen somos" que se ilumina
  expandImage: true,      // Imaxe que se expande a pantalla completa
  hGallery: true,         // Galería horizontal fixada (escritorio)
  marquee: true,          // Banda de palabras reactiva ao scroll
  parallax: true,         // data-speed
  drawLines: true,        // Sendeiros SVG que se debuxan
  counters: true,         // Contadores animados
  magnetic: true,         // Botóns magnéticos
  tilt: true,             // Inclinación 3D das tarxetas
  fabBubbleMs: 7000,      // Bocadillo do botón flotante (0 = nunca)
  activeNotices: 2,       // Nº de avisos activos (0 oculta o punto do menú)
  defaultLang: 'gl'       // gl | es | en
};
