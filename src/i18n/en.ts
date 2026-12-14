import type { Dictionary } from './es';

export const en: Dictionary = {
  nav: { home: 'Home', catalog: 'Catalog', faq: 'FAQ', news: 'News', login: 'Sign in', cart: 'Cart' },
  home: {
    title: 'Your digital supply store',
    lead: 'A storefront template for digital goods and subscriptions, with catalog, cart, sign-in and a demo mode.',
    cta: 'Browse catalog',
    secondary: 'News',
    featured: 'Featured',
  },
  categories: { all: 'All', ai: 'AI', streaming: 'Streaming', software: 'Software', gaming: 'Gaming' },
  catalog: { title: 'Catalog', search: 'Search products', empty: 'No products match.', from: 'From' },
  product: { add: 'Add to cart', soldOut: 'Sold out', inStock: 'In stock', variant: 'Option', includes: 'Includes', back: 'Back to catalog' },
  cart: { title: 'Cart', empty: 'Your cart is empty.', total: 'Total', checkout: 'Checkout', remove: 'Remove', close: 'Close' },
  checkout: {
    title: 'Checkout',
    demo: 'Demo mode: no real payment is processed.',
    email: 'Email address',
    pay: 'Place demo order',
    done: 'Demo order recorded. Thank you.',
    empty: 'Nothing to pay for yet.',
  },
  login: {
    title: 'Sign in',
    google: 'Continue with Google',
    demo: 'Firebase is not configured: sign-in runs in demo mode.',
    demoAction: 'Enter demo mode',
    signedIn: 'Signed in as',
    signOut: 'Sign out',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'What is this template?', a: 'A sample store for digital goods. Change the copy, products and colours to make it yours.' },
      { q: 'Are real payments processed?', a: 'No. It runs in demo mode. Connect your payment provider before selling for real.' },
      { q: 'How do I add products?', a: 'Edit src/data/products.ts or load the catalogue from your API.' },
    ],
  },
  news: {
    title: 'News',
    items: [
      { date: '2026-11-13', title: 'Version 2.0', body: 'Rewritten with Astro, TypeScript, SCSS and Svelte.' },
      { date: '2026-11-13', title: 'Secret scanning', body: 'Gitleaks checks every commit and pull request.' },
    ],
  },
  footer: { rights: 'All rights reserved.', privacy: 'Privacy', terms: 'Terms' },
  language: 'Language',
};
