// Feature switches, fixed at build time.
// To turn one off, set it to false in .env (or on the command line) and redeploy:
//   VITE_FEATURE_CAREERS=false npm run build
const on = (value, fallback = true) =>
  value === undefined || value === '' ? fallback : ['true', '1', 'on', 'yes'].includes(String(value).toLowerCase())

export const FEATURES = {
  careers: on(import.meta.env.VITE_FEATURE_CAREERS),
  whatsappButton: on(import.meta.env.VITE_FEATURE_WHATSAPP_BUTTON),
  portfolioFilters: on(import.meta.env.VITE_FEATURE_PORTFOLIO_FILTERS),
}
