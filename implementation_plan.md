# Villicho Calling App - Phase 1 Implementation Plan

This document outlines the implementation plan for Phase 1 of the Villicho Calling App project, setting up the foundation for the voice and video calling platform.

## Proposed Changes

We will approach Phase 1 according to the 3 sub-prompts in your instructions:

### Prompt 1A - Monorepo Scaffold

We will initialize a modern `pnpm` workspace-based monorepo.

*   Initialize `package.json` for the workspace root.
*   Create a `pnpm-workspace.yaml` defining our `apps/*` and `packages/*` folders.
*   **Apps:**
    *   `apps/mobile-user`: Run `npx create-expo-app@latest` to generate an Expo SDK 55 app with React Native and Expo Router.
    *   `apps/mobile-host`: Run `npx create-expo-app@latest` to generate the host app.
    *   `apps/web-admin`: Run `npx create-next-app@latest` to scaffold a Next.js 16 app with the App Router, TypeScript, and Tailwind CSS.
*   **Packages:**
    *   `packages/shared`: containing `package.json`, `tsconfig.json`, `src/types.ts` (database schema types), `src/supabase.ts` (shared clients), and `src/constants.ts` (coins, configuration).
    *   `packages/ui`: Shared React Native UI definitions (useful for both apps).
*   **Root Configs:**
    *   Shared `.prettierrc` and eslint config.
    *   Root `tsconfig.base.json` extended by all projects.
    *   `.env.example` mapping all the necessary variables.

---

### Prompt 1B - Supabase Setup + RLS

Set up local database migrations using Supabase structure.

*   Create folder `supabase/migrations/`.
*   [NEW] `001_schema.sql`: Contains the table definitions (`users`, `hosts`, `calls`, `coin_transactions`, `coin_packages`, `reviews`, `host_earnings`). Includes correct constraints, relationships, and indices.
*   [NEW] `002_rls.sql`: Applies the Row Level Security policies per table requirements (user updates own row, service role full access, read permissions appropriately applied).
*   [NEW] `003_functions.sql`: Adds Postgres functions `deduct_coins`, `add_coins`, and `end_call_and_settle`.
*   [NEW] `004_seed.sql`: Includes initial insert operations for the ₹99, ₹299, and ₹599 coin packages.

*Note: These migrations can be mapped/deployed directly into your Supabase project.*

---

### Prompt 1C - Auth (Both Mobile Apps)

Implement phone-number based OTP authentication using `@supabase/supabase-js` within the Expo apps (`mobile-user` and `mobile-host`).

*   **Setup:** Ensure `@supabase/supabase-js`, `react-native-url-polyfill`, and `@react-native-async-storage/async-storage` are correctly referenced.
*   **Shared Auth:** Since the auth logic is almost entirely duplicated between `mobile-user` and `mobile-host` aside from inserting host vs user roles, we will implement this cleanly, potentially within generic functions in `packages/shared`, or directly scaffolded in both apps as specified in the prompt.
*   **For both apps:**
    *   [NEW] `src/lib/supabase.ts`: Client initialized with Async Storage.
    *   [NEW] `src/lib/auth.ts`: Functions (`sendOTP`, `verifyOTP`, `signOut`, `getCurrentUser`).
    *   [NEW] `src/hooks/useAuth.ts`: Handle context / session tracking and role insertion on initial sign in.
    *   [NEW] `src/app/(auth)/login.tsx`: Phone number input screen.
    *   [NEW] `src/app/(auth)/verify.tsx`: 6-digit OTP verification screen template.
    *   [NEW] `src/app/_layout.tsx`: Root layout providing auth gating.

## User Review Required

> [!IMPORTANT]
> - Since `create-expo-app` might utilize standard NPM or Yarn by default we will need to re-link dependencies correctly using `pnpm install` in the monorepo root. 
> - As UI consistency was specifically called out (especially for `web-admin`), standard Next.js layouts will initially use empty templates until Phase 3 where actual components are added.
> - Please confirm if you already have a physical Supabase instance you plan to run these migrations against right away, or if doing it as raw SQL files mapped out is sufficient for Phase 1.

## Verification Plan

### Automated / Setup Verification
- Verify that running `pnpm install` works smoothly from the root.
- Ensure running TS compiler `pnpm -r exec tsc --noEmit` passes for all workspaces showing types are cleanly linked.
- The SQL syntax will be validated.

### Manual Verification
- We can serve the Next app (`pnpm run dev --filter web-admin`) to ensure Next.js 16 initializes.
- We can start the Expo dev server for either mobile app to ensure no bundle errors explicitly surface on startup regarding missing deps or Supabase misconfigurations.
