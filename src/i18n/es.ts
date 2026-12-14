export const es = {
  nav: { home: 'Inicio', catalog: 'Catálogo', faq: 'Dudas', news: 'Novedades', login: 'Acceso', cart: 'Carrito' },
  home: {
    title: 'Tu tienda de suministros digitales',
    lead: 'Plantilla de tienda para productos y suscripciones digitales, con catálogo, carrito, acceso y modo demo.',
    cta: 'Ver catálogo',
    secondary: 'Novedades',
    featured: 'Destacados',
  },
  categories: { all: 'Todos', ai: 'IA', streaming: 'Streaming', software: 'Software', gaming: 'Juegos' },
  catalog: { title: 'Catálogo', search: 'Buscar productos', empty: 'No hay productos que coincidan.', from: 'Desde' },
  product: { add: 'Añadir al carrito', soldOut: 'Agotado', inStock: 'En stock', variant: 'Opción', includes: 'Incluye', back: 'Volver al catálogo' },
  cart: { title: 'Carrito', empty: 'Tu carrito está vacío.', total: 'Total', checkout: 'Ir a pagar', remove: 'Quitar', close: 'Cerrar' },
  checkout: {
    title: 'Pago',
    demo: 'Modo demo: no se procesa ningún pago real.',
    email: 'Correo electrónico',
    pay: 'Confirmar pedido demo',
    done: 'Pedido de demostración registrado. Gracias.',
    empty: 'No hay nada que pagar todavía.',
  },
  login: {
    title: 'Acceso',
    google: 'Continuar con Google',
    demo: 'Firebase no está configurado: el acceso funciona en modo demo.',
    demoAction: 'Entrar en modo demo',
    signedIn: 'Sesión iniciada como',
    signOut: 'Cerrar sesión',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿Qué es esta plantilla?', a: 'Una tienda de ejemplo para productos digitales. Cambia los textos, productos y colores para hacerla tuya.' },
      { q: '¿Se procesan pagos reales?', a: 'No. Está en modo demo. Conecta tu pasarela de pago antes de vender de verdad.' },
      { q: '¿Cómo añado productos?', a: 'Edita src/data/products.ts o carga el catálogo desde tu API.' },
    ],
  },
  news: {
    title: 'Novedades',
    items: [
      { date: '2026-11-13', title: 'Versión 2.0', body: 'Reescrita con Astro, TypeScript, SCSS y Svelte.' },
      { date: '2026-11-13', title: 'Análisis de secretos', body: 'Gitleaks revisa cada commit y cada pull request.' },
    ],
  },
  footer: { rights: 'Todos los derechos reservados.', privacy: 'Privacidad', terms: 'Términos' },
  language: 'Idioma',
};

export type Dictionary = typeof es;
