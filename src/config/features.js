// Feature switches, fixed at build time.
// To turn one off, set it to false in .env (or on the command line) and redeploy:
//   VITE_FEATURE_FOR_FREELANCERS=false npm run build
const on = (value, fallback = true) =>
  value === undefined || value === '' ? fallback : ['true', '1', 'on', 'yes'].includes(String(value).toLowerCase())

export const FEATURES = {
  forBusinesses: on(import.meta.env.VITE_FEATURE_FOR_BUSINESSES),
  forFreelancers: on(import.meta.env.VITE_FEATURE_FOR_FREELANCERS),
}
