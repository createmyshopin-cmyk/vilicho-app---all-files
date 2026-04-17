import { RtcTokenBuilder, RtcRole, RtmTokenBuilder, RtmRole } from "agora-access-token"

const TOKEN_TTL_SEC = 3600

export type ParticipantRole = "host" | "audience"

export function buildAgoraTokens(params: {
  appId: string
  appCertificate: string
  channelName: string
  uid: number
  role: ParticipantRole
}): { rtcToken: string; rtmToken: string; expiresAt: number } {
  const now = Math.floor(Date.now() / 1000)
  const privilegeExpiredTs = now + TOKEN_TTL_SEC
  const rtcRole = params.role === "host" ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER
  const rtcToken = RtcTokenBuilder.buildTokenWithUid(
    params.appId,
    params.appCertificate,
    params.channelName,
    params.uid,
    rtcRole,
    privilegeExpiredTs
  )
  const rtmToken = RtmTokenBuilder.buildToken(
    params.appId,
    params.appCertificate,
    String(params.uid),
    RtmRole.Rtm_User,
    privilegeExpiredTs
  )
  return {
    rtcToken,
    rtmToken,
    expiresAt: privilegeExpiredTs,
  }
}
