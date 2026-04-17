/**
 * Server-side Agora credentials. Never expose the certificate to the client.
 */
export function getAgoraServerConfig(): {
  appId: string
  appCertificate: string
} | null {
  const appId = process.env.AGORA_APP_ID?.trim()
  const appCertificate = process.env.AGORA_APP_CERTIFICATE?.trim()
  if (!appId || !appCertificate) return null
  return { appId, appCertificate }
}

export function getAgoraEnvStatus(): {
  appIdConfigured: boolean
  appIdPreview: string | null
  certificateConfigured: boolean
  ready: boolean
} {
  const appId = process.env.AGORA_APP_ID?.trim() ?? process.env.NEXT_PUBLIC_AGORA_APP_ID?.trim()
  const cert = process.env.AGORA_APP_CERTIFICATE?.trim()
  const appIdConfigured = Boolean(appId)
  const certificateConfigured = Boolean(cert)
  const preview =
    appId && appId.length > 8
      ? `${appId.slice(0, 4)}…${appId.slice(-4)}`
      : appId
        ? `${appId.slice(0, 2)}…`
        : null
  return {
    appIdConfigured,
    appIdPreview: preview,
    certificateConfigured,
    ready: appIdConfigured && certificateConfigured,
  }
}
