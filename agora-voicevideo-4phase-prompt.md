# Production-Ready Voice & Video Call App — 4-Phase Cursor AI Prompt Pack

**Stack:** Agora.io · Expo (React Native) · Next.js 16 · Supabase · Railway  
**Apps:** User Mobile App · Host Mobile App · Admin Panel (Web)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    AGORA.IO CLOUD                        │
│          RTC (Voice/Video) + RTM (Messaging)            │
└─────────┬───────────────────────────────┬───────────────┘
          │                               │
┌─────────▼──────────┐         ┌──────────▼──────────┐
│  EXPO USER APP      │         │  EXPO HOST APP       │
│  - Browse hosts     │         │  - Manage schedule   │
│  - Join calls       │         │  - Start/end calls   │
│  - Coins wallet     │         │  - View earnings     │
│  - Chat             │         │  - Host dashboard    │
└─────────┬──────────┘         └──────────┬──────────┘
          │                               │
┌─────────▼───────────────────────────────▼──────────────┐
│              NEXT.JS 16 API + ADMIN PANEL               │
│  /api/agora/token  · /api/calls  · /api/users           │
│  Admin: Users · Hosts · Calls · Earnings · Reports      │
└─────────────────────┬───────────────────────────────────┘
                      │
            ┌─────────▼──────────┐
            │    SUPABASE         │
            │  Postgres + Auth    │
            │  Realtime + Storage │
            └────────────────────┘
```

---

## Database Schema (Supabase)

```sql
-- Users table (all app users)
create table users (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_url text,
  phone text unique,
  role text check (role in ('user', 'host', 'admin')) default 'user',
  coin_balance integer default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Hosts profile (extra info for hosts)
create table hosts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  bio text,
  category text, -- 'voice_chat' | 'video_chat' | 'gaming' | 'education'
  per_minute_coins integer default 10,
  is_online boolean default false,
  is_verified boolean default false,
  total_minutes integer default 0,
  rating numeric(3,2) default 5.0,
  created_at timestamptz default now()
);

-- Calls table
create table calls (
  id uuid primary key default gen_random_uuid(),
  channel_name text unique not null,
  host_user_id uuid references users(id),
  user_user_id uuid references users(id),
  call_type text check (call_type in ('voice', 'video')) not null,
  status text check (status in ('pending', 'active', 'ended', 'missed')) default 'pending',
  started_at timestamptz,
  ended_at timestamptz,
  duration_seconds integer,
  coins_deducted integer default 0,
  agora_channel text,
  created_at timestamptz default now()
);

-- Coin transactions
create table coin_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  type text check (type in ('purchase', 'deduct', 'refund', 'gift', 'earning')),
  amount integer not null,
  description text,
  call_id uuid references calls(id),
  razorpay_order_id text,
  created_at timestamptz default now()
);

-- Coin packages
create table coin_packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  coins integer not null,
  price_inr integer not null,
  bonus_coins integer default 0,
  is_active boolean default true
);

-- Reviews
create table reviews (
  id uuid primary key default gen_random_uuid(),
  call_id uuid references calls(id),
  reviewer_id uuid references users(id),
  host_id uuid references users(id),
  rating integer check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- Host earnings
create table host_earnings (
  id uuid primary key default gen_random_uuid(),
  host_user_id uuid references users(id),
  call_id uuid references calls(id),
  coins_earned integer,
  inr_equivalent numeric(10,2),
  payout_status text default 'pending',
  created_at timestamptz default now()
);
```

---

# PHASE 1 — Project Scaffold + Supabase + Auth

## Prompt 1A — Monorepo Scaffold

```
You are a senior full-stack engineer. Scaffold a production-ready monorepo for a voice/video call platform.

MONOREPO STRUCTURE:
/apps
  /mobile-user      → Expo SDK 55 (React Native) — User app
  /mobile-host      → Expo SDK 55 (React Native) — Host app
  /web-admin        → Next.js 16 with App Router — Admin panel + API
/packages
  /shared           → Shared TypeScript types, constants, Supabase client
  /ui               → Shared React Native UI components

ROOT TOOLING:
- pnpm workspaces
- TypeScript 5 strict mode across all apps
- ESLint + Prettier shared config
- .env.example with all required vars

ENVIRONMENT VARIABLES NEEDED (create .env.example):
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
NEXT_PUBLIC_API_URL=

Create:
1. Root package.json with pnpm workspaces
2. packages/shared/src/types.ts with full TypeScript types for all DB tables
3. packages/shared/src/supabase.ts with createClient helper (browser + server)
4. packages/shared/src/constants.ts with COIN_PACKAGES, CALL_RATES, APP_CONFIG
5. tsconfig.base.json shared across all apps

Use strict TypeScript. Export everything from packages/shared/index.ts.
```

---

## Prompt 1B — Supabase Setup + RLS

```
You are a Supabase expert. Write complete SQL migrations and RLS policies for this voice/video call platform.

DATABASE SCHEMA: [paste the schema from the Architecture Overview above]

Write these files:

FILE: supabase/migrations/001_schema.sql
- All CREATE TABLE statements with proper indexes
- Index on: calls(host_user_id), calls(user_user_id), calls(status), users(auth_id), coin_transactions(user_id)

FILE: supabase/migrations/002_rls.sql
RLS POLICIES (enable RLS on all tables):
- users: users can read all, update own row only; service role full access
- hosts: public read (for browse); hosts update own row; service role full access
- calls: participants can read own calls; service role full access
- coin_transactions: users read own transactions only; service role insert/read
- host_earnings: hosts read own earnings; service role full access
- reviews: authenticated users insert; public read

FILE: supabase/migrations/003_functions.sql
Write these Postgres functions:
1. deduct_coins(user_id uuid, amount integer, call_id uuid) — atomic deduction, returns new balance
2. add_coins(user_id uuid, amount integer, type text, description text) — atomic addition
3. end_call_and_settle(call_id uuid) — calculates duration, deducts coins, credits host, updates call status

FILE: supabase/migrations/004_seed.sql
Seed data: 3 coin packages (₹99→100 coins, ₹299→350 coins, ₹599→750 coins with 50 bonus)

Use exact SQL. No ORM. Production-safe.
```

---

## Prompt 1C — Auth (Both Mobile Apps)

```
You are a React Native / Expo expert. Implement phone OTP authentication using Supabase Auth for BOTH mobile apps.

STACK: expo sdk 55, @supabase/supabase-js v2, expo-router v3, TypeScript

Create these files for BOTH apps (mobile-user and mobile-host):

FILE: src/lib/supabase.ts
- Supabase client with AsyncStorage session persistence
- Platform-appropriate fetch (use react-native URL polyfill)

FILE: src/lib/auth.ts
Functions:
- sendOTP(phone: string): Promise<{error: string | null}>
- verifyOTP(phone: string, token: string): Promise<{user: User | null, error: string | null}>
- signOut(): Promise<void>
- getCurrentUser(): Promise<User | null>

FILE: src/hooks/useAuth.ts
- useAuth() hook with: user, isLoading, isAuthenticated
- Subscribe to onAuthStateChange
- On first login, auto-create user row in public.users table with role='user' (for user app) or role='host' (for host app)

FILE: src/app/(auth)/login.tsx
- Phone number input screen (E.164 format with India +91 prefix)
- Beautiful UI with brand colors
- Keyboard-aware scroll view
- "Send OTP" button with loading state

FILE: src/app/(auth)/verify.tsx  
- 6-digit OTP input (individual digit boxes)
- Auto-submit on 6th digit
- 60-second resend countdown
- Error display

FILE: src/app/_layout.tsx
- Root layout with auth gate
- Redirect unauthenticated users to /login
- Redirect authenticated users to /(tabs)/home

Use expo-router file-based routing. TypeScript strict. Handle all error states.
```

---

# PHASE 2 — Agora Integration (Core Call Feature)

## Prompt 2A — Agora Token API (Next.js)

```
You are a Next.js 16 and Agora.io expert. Build a production-ready Agora RTC + RTM token generation API.

STACK: Next.js 16 App Router, TypeScript, agora-access-token npm package

FILE: app/api/agora/token/route.ts
POST endpoint that:
1. Validates request: { channelName, uid, role: 'host' | 'audience', callType: 'voice' | 'video' }
2. Verifies Supabase JWT from Authorization header (use service role to validate)
3. Generates RTC token using RtcTokenBuilder with PUBLISHER role for hosts, SUBSCRIBER for users
4. Generates RTM token for the same uid
5. Token expiry: 3600 seconds
6. Returns: { rtcToken, rtmToken, channelName, appId, expiresAt }
7. Rate limiting: max 10 token requests per user per minute (use Supabase to track)

FILE: app/api/calls/create/route.ts
POST endpoint:
1. Body: { hostId, callType: 'voice' | 'video' }
2. Check caller has enough coins (min 1 minute worth)
3. Generate unique channelName: `call_${nanoid(12)}`
4. Insert call row in DB with status='pending'
5. Send push notification to host (Expo Push Notifications)
6. Return: { callId, channelName, rtcToken, rtmToken, appId }

FILE: app/api/calls/[callId]/end/route.ts
POST endpoint:
1. Mark call as ended, set ended_at = now()
2. Calculate duration_seconds
3. Call end_call_and_settle() Postgres function
4. Return call summary

FILE: app/api/calls/[callId]/route.ts
GET endpoint: Return call details with host and user info

Use proper Next.js error handling with consistent { data, error } response shape.
All endpoints require authentication via Supabase JWT.
```

---

## Prompt 2B — Agora RTC Hook (Shared Mobile)

```
You are an expert in Agora.io React Native SDK and Expo. Build a production-ready Agora RTC hook for voice and video calls.

PACKAGE: react-native-agora v4 (latest)
TARGET: packages/shared/src/hooks/useAgoraCall.ts

HOOK INTERFACE:
interface UseAgoraCallReturn {
  // State
  callState: 'idle' | 'connecting' | 'connected' | 'ended' | 'error'
  localVideoEnabled: boolean
  localAudioEnabled: boolean
  remoteVideoEnabled: boolean
  remoteAudioEnabled: boolean
  isSpeakerOn: boolean
  callDuration: number // seconds
  
  // Actions
  joinCall: (params: JoinCallParams) => Promise<void>
  leaveCall: () => Promise<void>
  toggleVideo: () => void
  toggleAudio: () => void
  toggleSpeaker: () => void
  switchCamera: () => void
  
  // Refs for video views
  localUid: number | null
  remoteUid: number | null
}

interface JoinCallParams {
  channelName: string
  token: string
  appId: string
  uid: number
  callType: 'voice' | 'video'
  role: 'host' | 'user'
}

IMPLEMENTATION REQUIREMENTS:
1. Initialize RtcEngine with audio + video config
2. Enable video only when callType === 'video'
3. Track callDuration with setInterval (increment every second when connected)
4. Handle events: onUserJoined, onUserOffline, onConnectionStateChanged, onTokenPrivilegeWillExpire
5. On token expiry: call /api/agora/token to get new token and renewToken()
6. Cleanup engine on unmount (engine.destroy())
7. Handle camera/mic permissions before joining
8. isSpeakerOn: default true for video calls, false for voice calls

Also create:
FILE: packages/shared/src/components/AgoraVideoView.tsx
- Platform-aware RtcSurfaceView wrapper
- Props: uid, channelId, style
- Shows placeholder (avatar) when video is disabled

FILE: packages/shared/src/hooks/useCallTimer.ts  
- Formats seconds to MM:SS
- Triggers low-balance warning at 2 minutes remaining

TypeScript strict. Handle all permission flows with expo-camera and expo-audio.
```

---

## Prompt 2C — Call Screen UI (User App)

```
You are a React Native / Expo UI expert. Build production-ready call screens for the USER mobile app.

DESIGN: Dark theme. Clean. Inspired by FaceTime + Clubhouse aesthetics.
STACK: expo sdk 55, expo-router, react-native-agora v4, TypeScript

FILE: src/app/(call)/voice-call.tsx
Voice Call Screen:
- Full screen dark background with subtle animated gradient
- Host avatar (large circular, 120px) centered
- Host name + "Live Voice Call" label
- Duration timer (MM:SS) — green when active
- Coin burn rate indicator: "~2 coins/min" in corner
- Bottom toolbar: [Mute] [Speaker] [End Call (red)]
- When remote audio enabled: pulsing ring animation around avatar
- When muted: mic icon shows strike-through

FILE: src/app/(call)/video-call.tsx
Video Call Screen:
- Remote video: full screen (AgoraVideoView with remoteUid)
- Local video: PiP in top-right corner (120x180, draggable)
- Overlay: host name bottom-left, duration top-right
- Bottom toolbar: [Flip Camera] [Mute] [Video On/Off] [End Call (red)]
- Fade controls after 3 seconds of no touch, tap to show again
- When remote video disabled: show host avatar centered

FILE: src/app/(call)/call-ended.tsx
Post-Call Screen:
- Duration summary
- Coins deducted
- 5-star rating component
- "Leave a review" optional text
- "Call Again" + "Back to Home" CTAs

FILE: src/app/(call)/incoming-call.tsx (for HOST app)
Incoming Call Screen:
- Caller name + avatar
- Call type badge (Voice/Video)
- Pulsing ring animation  
- [Accept (green)] [Decline (red)] buttons
- Auto-decline after 30 seconds with animation

Use expo-linear-gradient, expo-haptics. Animations with Reanimated 3.
```

---

# PHASE 3 — Full App Screens

## Prompt 3A — User App (Home + Browse + Wallet)

```
You are a React Native expert building a social voice/video call app for the Indian market.

STACK: expo sdk 55, expo-router, Supabase, TypeScript
DESIGN: Modern, vibrant. Think: bold colors, card-based layout, smooth animations.

Build the complete USER APP tab navigation:

FILE: src/app/(tabs)/_layout.tsx
Bottom tab bar: Home | Browse | Calls | Wallet | Profile
Icons: expo/vector-icons Ionicons

FILE: src/app/(tabs)/home.tsx
Home Screen:
- Header: "Good [morning/evening], [name]!" + coin balance badge
- "Online Now" horizontal scroll: host cards (avatar, name, online dot, per-min rate)
- "Top Rated Hosts" section: vertical list
- Host Card component: avatar, name, category badge, rating, ₹/min, "Call Now" button
- Pull to refresh
- Loading skeletons (use Animated for shimmer effect)

FILE: src/app/(tabs)/browse.tsx
Browse Screen:
- Category filter pills: All · Voice Chat · Video Chat · Gaming · Education
- Search bar (filter by name)
- Grid layout (2 columns) of host cards
- Infinite scroll with Supabase pagination (20 per page)
- Filter modal: by rating, price range, availability

FILE: src/components/HostCard.tsx
- Avatar with online indicator
- Name, category, rating (star icon)
- Per-minute cost in coins
- [Voice Call] [Video Call] buttons
- On tap: check coin balance → navigate to call or show TopUpModal

FILE: src/app/(tabs)/calls.tsx
Call History Screen:
- Tabs: All · Voice · Video
- Call row: host avatar, name, duration, coins spent, date, call type icon
- Tap to see call details + option to rate if unrated

FILE: src/app/(tabs)/wallet.tsx
Wallet Screen:
- Current balance (large, prominent)
- "Add Coins" section: coin packages from DB (use CoinPackageCard)
- Transaction history: infinite scroll, grouped by date
- Transaction row: type icon, description, amount (red for deduct, green for add)

FILE: src/app/wallet/checkout.tsx
Checkout Screen (Razorpay integration):
- Package summary
- Razorpay Checkout (use react-native-razorpay)
- On success: call /api/payments/verify → add coins to wallet
- Show success animation (Lottie or Reanimated confetti)

FILE: src/app/(tabs)/profile.tsx
- Avatar (upload via Supabase Storage)
- Display name, phone
- Stats: Total calls, Total minutes
- Settings: Notifications, Privacy, Help, Logout

Supabase realtime subscription on users.coin_balance for live balance updates.
```

---

## Prompt 3B — Host App

```
You are a React Native expert building the HOST side of a voice/video call platform.

STACK: expo sdk 55, expo-router, Supabase Realtime, react-native-agora, TypeScript

FILE: src/app/(tabs)/dashboard.tsx
Host Dashboard:
- Online/Offline toggle (prominent, top of screen)
  → Toggle updates hosts.is_online in Supabase
- Today's stats cards: Calls today, Minutes today, Coins earned today
- Weekly earnings chart (simple bar chart using Victory Native or react-native-gifted-charts)
- "Go Live" quick action button

FILE: src/hooks/useIncomingCalls.ts
Supabase Realtime subscription hook:
- Subscribe to calls table INSERT where host_user_id = currentUserId AND status = 'pending'
- On new call: trigger push notification + show IncomingCallModal
- Auto-cleanup subscription on unmount

FILE: src/app/(tabs)/schedule.tsx
Schedule Screen:
- Set availability hours per day (toggle + time picker)
- Calendar view of past/upcoming booked slots
- Blocked time management

FILE: src/app/(tabs)/earnings.tsx
Earnings Screen:
- Total balance (coins + INR equivalent)
- Pending payout amount
- "Request Payout" button (min ₹500)
- Earnings history list
- Breakdown chart: by day/week/month

FILE: src/app/(tabs)/profile.tsx (Host version)
- Profile photo + cover photo
- Bio editor (250 char limit)
- Category selection
- Per-minute rate setting (coins, with INR preview)
- Rating display with review list
- Verification badge status

FILE: src/app/calls/active.tsx (Host active call screen)
- Same call UI as user app (reuse shared components)
- Additional: Timer shows earnings counter ("Earning: 24 coins")
- End call triggers settlement

Expo Push Notifications integration:
- Register device token on login → store in users table
- Handle foreground notification for incoming calls
```

---

## Prompt 3C — Admin Panel (Next.js 16)

```
You are a Next.js 16 expert building a production admin panel. Use App Router, TypeScript, and Tailwind CSS.

DESIGN: Clean SaaS dashboard. Dark sidebar. White content area. Use shadcn/ui components.

FILE: app/(admin)/layout.tsx
Sidebar layout:
- Logo + app name
- Nav items: Dashboard · Users · Hosts · Calls · Transactions · Packages · Reports · Settings
- Active state indicator
- Collapsible on mobile

FILE: app/(admin)/dashboard/page.tsx
Overview Dashboard:
- KPI cards: Total Users, Active Hosts, Calls Today, Revenue Today
- Line chart: calls over last 30 days (Recharts)
- Pie chart: call type split (voice vs video)
- Recent calls table (last 10, with status badges)
- Live online hosts count (Supabase Realtime)

FILE: app/(admin)/users/page.tsx
Users Management:
- Data table with: Avatar, Name, Phone, Role, Coin Balance, Joined Date, Status
- Search + filter by role/status
- Actions: View Profile, Edit, Suspend, Add Coins
- Pagination (25 per page)

FILE: app/(admin)/hosts/page.tsx
Hosts Management:
- Table: Avatar, Name, Category, Rating, Total Calls, Earnings, Online Status, Verified
- Filter: by category, verified status, online status
- Actions: Verify Host, Suspend, View Reviews, View Earnings
- "Pending Verification" tab

FILE: app/(admin)/calls/page.tsx
Calls Log:
- Table: Call ID, User, Host, Type, Duration, Coins, Status, Date
- Filter by: date range, call type, status
- Export to CSV button
- Click row → Call Detail Modal (full call info)

FILE: app/(admin)/transactions/page.tsx
Transactions:
- Table: User, Type, Amount, Description, Call ref, Date
- Filter by type (purchase/deduct/refund)
- Daily revenue chart
- Total revenue stats

FILE: app/(admin)/packages/page.tsx
Coin Packages CRUD:
- List all packages with: name, coins, bonus, price, active toggle
- Add/Edit package form (modal)
- Activate/deactivate toggle

FILE: app/(admin)/reports/page.tsx
Reports:
- Revenue report (date range → CSV export)
- Top hosts by earnings
- Top users by spending
- Call duration distribution

FILE: app/(admin)/settings/page.tsx
Platform Settings:
- Commission rate (% of coins going to admin vs host)
- Min payout amount
- Coin per INR rate
- Maintenance mode toggle

Use server components where possible. Client components only for interactive parts.
Supabase server client with service role for all admin queries.
Protect all admin routes with middleware: check user role === 'admin'.
```

---

# PHASE 4 — Production Hardening

## Prompt 4A — Real-time Coin Deduction Engine

```
You are an expert in Supabase Edge Functions and real-time systems. Build a production-grade coin deduction engine for live calls.

PROBLEM: While a call is active, coins must be deducted every 60 seconds. If user runs out of coins, the call must be terminated.

FILE: supabase/functions/call-billing/index.ts
Supabase Edge Function (Deno):
- Called via Supabase Realtime presence or a cron (every 60s)
- Input: { callId, userId, hostId, ratePerMinute }
- Logic:
  1. Fetch current coin balance
  2. If balance < ratePerMinute → terminate call (update calls.status = 'ended', publish realtime event)
  3. If balance >= ratePerMinute → call deduct_coins(), credit host_earnings
  4. Return { success, remainingBalance, terminated }

FILE: packages/shared/src/hooks/useCallBilling.ts (Mobile)
- Poll /api/calls/billing every 60 seconds during active call
- On low balance (< 2 minutes worth): trigger haptic warning + show LowBalanceOverlay
- On terminated event from Supabase Realtime: navigate to call-ended screen

FILE: app/api/calls/billing/route.ts (Next.js)
- POST with callId
- Run billing cycle for that call
- Return new balance + terminated status

FILE: app/api/webhooks/call-end/route.ts
- Agora webhook endpoint for channel events (user left, channel destroyed)
- Validate Agora webhook signature
- Auto-end any calls where channel is empty > 30 seconds

CRITICAL REQUIREMENTS:
- Use Postgres transactions for all coin operations (no race conditions)
- Idempotency: billing calls with same callId+minute should not double-charge
- Handle network failures: if billing fails, do not terminate call — retry 3 times
```

---

## Prompt 4B — Push Notifications + Real-time

```
You are an expert in Expo Push Notifications and Supabase Realtime. Build the complete notification system.

FILE: packages/shared/src/lib/notifications.ts
- registerForPushNotifications(): requests permission, gets Expo token, saves to DB
- sendLocalNotification(title, body, data): for foreground notifications
- setupNotificationHandlers(): configure notification listeners

FILE: app/api/notifications/send/route.ts (Next.js)
Service function to send Expo Push Notifications:
- Input: { userId, title, body, data }
- Fetch user's push token from DB
- Send via Expo Push API (https://exp.host/--/api/v2/push/send)
- Handle invalid tokens (remove from DB)
- Batch support for multiple recipients

NOTIFICATION TRIGGERS:
1. Incoming call → HOST gets "Incoming [Voice/Video] Call from [Username]"
2. Call missed → HOST gets "You missed a call from [Username]"  
3. Low balance → USER gets "Low balance! Top up to keep calling"
4. Payout processed → HOST gets "Your payout of ₹[amount] is being processed"
5. New review → HOST gets "[Username] left you a 5-star review"

FILE: packages/shared/src/hooks/useRealtimeCall.ts
Supabase Realtime subscription for call status changes:
- Subscribe to calls table where id = currentCallId
- Handle: status changes (pending→active, active→ended)
- Handle: force terminate from server

FILE: packages/shared/src/hooks/useOnlineHosts.ts
Live online hosts counter:
- Subscribe to hosts table changes on is_online column
- Used on home screen for live "X hosts online" indicator
```

---

## Prompt 4C — Security, Error Handling & Deployment

```
You are a senior DevOps/Security engineer. Harden this production app for launch.

SECURITY:

FILE: middleware.ts (Next.js)
- Protect all /api routes (require valid Supabase JWT)
- Protect all /(admin) routes (require role = 'admin')
- Rate limiting: 100 req/min per IP for public endpoints, 20/min for auth endpoints
- CORS: allow only your Expo app origins
- Add security headers (X-Frame-Options, CSP, etc.)

FILE: app/api/_lib/auth.ts
- validateRequest(req): verifies Supabase JWT, returns user or throws 401
- requireRole(user, role): throws 403 if role mismatch
- Wrapper: withAuth(handler) and withAdminAuth(handler)

FILE: packages/shared/src/lib/error-handler.ts
Mobile error handler:
- Global error boundary component
- Sentry integration (expo-sentry) for crash reporting
- API error parsing: { error: string, code: string } → user-friendly messages
- Offline detection and retry queue

DEPLOYMENT:

FILE: .github/workflows/deploy.yml
GitHub Actions CI/CD:
- On push to main:
  - Run TypeScript check (tsc --noEmit)
  - Run ESLint
  - Deploy web-admin to Railway (or Vercel)
  - Deploy Supabase Edge Functions
- On PR: run checks only

FILE: railway.json
Railway deployment config for Next.js app:
- Build: npm run build
- Start: npm start
- Health check endpoint: /api/health

FILE: app/api/health/route.ts
Health check endpoint:
- Check DB connection
- Return { status: 'ok', timestamp, version }

FILE: apps/mobile-user/eas.json + apps/mobile-host/eas.json
EAS Build config:
- development: local dev client
- preview: internal testing (APK)
- production: app store builds

MONITORING:

FILE: app/api/_lib/logger.ts
Structured logging:
- Log all API requests with: method, path, userId, duration, statusCode
- Error logging with stack traces
- Use console.log in structured JSON format (Railway auto-captures)

PERFORMANCE:

FILE: packages/shared/src/lib/query-client.ts
React Query (TanStack Query) setup for mobile:
- Default stale time: 5 minutes for host lists
- Optimistic updates for coin balance
- Offline persistence with AsyncStorage

Supabase query optimizations:
- Add composite indexes for common query patterns
- Use Supabase connection pooling (PgBouncer) for production
- Enable Supabase's built-in rate limiting
```

---

## Prompt 4D — Final Polish + App Store Prep

```
You are an expert in Expo EAS and React Native app store submission. Finalize the apps for production launch.

ONBOARDING:

FILE: src/app/(onboarding)/_layout.tsx + screens
3-screen onboarding (user app):
1. "Talk to anyone, anytime" — illustration + CTA
2. "Pay only for what you use" — coins explainer with animation
3. "Safe & private" — privacy features

Store onboarding_completed flag in AsyncStorage. Show only once.

APP CONFIG:

FILE: apps/mobile-user/app.json
Complete Expo config:
- Name: "VoiceLink" (or your brand)
- Bundle ID: com.yourcompany.voicelink.user
- Version: 1.0.0, build: 1
- Splash screen config
- Permissions: CAMERA, MICROPHONE, NOTIFICATIONS
- Android: adaptive icon, package name
- iOS: info.plist entries for microphone/camera usage strings

FILE: apps/mobile-host/app.json
Same structure:
- Name: "VoiceLink Host"
- Bundle ID: com.yourcompany.voicelink.host
- Additional background audio permission

APP STORE METADATA (create docs/app-store-metadata.md):
User App:
- Title: "VoiceLink - Live Voice & Video"
- Subtitle: "Chat with hosts, anytime"
- Keywords: voice chat, video call, live chat, talk
- Description (170 words): write compelling store description
- Privacy policy URL: placeholder

Host App:
- Title: "VoiceLink Host - Earn with Calls"
- Description: host-focused (earn money, flexible hours)

PERFORMANCE CHECKLIST (create docs/launch-checklist.md):
- [ ] Supabase RLS policies tested for all tables
- [ ] Agora App Certificate enabled (production mode)
- [ ] Razorpay live keys configured
- [ ] Expo push notifications tested on real device
- [ ] Error monitoring (Sentry) DSN configured
- [ ] Railway environment variables set
- [ ] Database backups enabled (Supabase)
- [ ] Rate limiting verified
- [ ] Call billing edge function deployed
- [ ] Load test: 50 concurrent calls simulation
- [ ] App Store screenshots (6.5" iPhone, 5.5" iPhone, iPad)
- [ ] Privacy policy + Terms of Service pages live
- [ ] Admin panel password-protected with strong admin user
```

---

## Quick Reference

### Key Dependencies

**Mobile (both apps):**
```
react-native-agora@4
@supabase/supabase-js@2
expo-router@3
expo-notifications
react-native-razorpay
@tanstack/react-query
react-native-reanimated@3
expo-linear-gradient
expo-camera
expo-av
```

**Web Admin:**
```
next@16
@supabase/ssr
shadcn/ui
recharts
agora-access-token
```

### Agora Token Flow
```
Mobile → POST /api/agora/token → Server validates JWT → 
agora-access-token generates RTC+RTM tokens → Return tokens →
Mobile joins Agora channel with tokens
```

### Call Lifecycle
```
User taps "Call Host"
→ POST /api/calls/create (creates DB row, sends push to host)
→ Host sees IncomingCallModal
→ Host accepts → both get tokens → join Agora channel
→ Billing runs every 60s (deduct coins)
→ Either party ends call → POST /api/calls/[id]/end
→ Postgres settles coins, credits host earnings
→ Post-call rating screen
```

### Coin Economy
```
User buys coins (Razorpay) → coins added to wallet
User calls host → X coins/min deducted
Host earns Y coins/min (Y = X × commission_rate, e.g. 80%)
Host requests payout → admin reviews → bank transfer
```

---

*Built for Railway + Supabase + Expo EAS. Production-ready for India market.*
