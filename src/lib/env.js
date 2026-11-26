// Validated once at startup. Every key is optional; invalid values fail fast.
function readEnv() {
  const raw = import.meta.env
  const formEndpoint = (raw.VITE_FORM_ENDPOINT ?? '').trim()
  const siteUrl = (raw.VITE_SITE_URL ?? '').trim()

  for (const [key, value] of [['VITE_FORM_ENDPOINT', formEndpoint], ['VITE_SITE_URL', siteUrl]]) {
    if (value && !/^https:\/\/\S+$/.test(value)) {
      throw new Error(`${key} must be an https URL. Received "${value}".`)
    }
  }

  return Object.freeze({ formEndpoint, siteUrl })
}

export const env = readEnv()
