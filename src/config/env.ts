import "server-only"; // build fails if a Client Component ever imports this

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}. Add it to .env.local.`);
  return value;
}

export const env = {
  microcmsServiceDomain: required("MICROCMS_SERVICE_DOMAIN"),
  microcmsApiKey: required("MICROCMS_API_KEY"),
  // Getters: only the routes that use these fail when they're missing.
  get previewSecret() {
    return required("PREVIEW_SECRET");
  },
  get webhookSecret() {
    return required("MICROCMS_WEBHOOK_SECRET");
  },
};
