# Selectify Mobile

React Native app built with Expo (SDK 57) and Expo Router.

## Installation

From the repository root:

```bash
pnpm install
```

## Running Expo

```bash
# From repo root
pnpm dev:mobile

# Or from this directory
pnpm start
```

Metro runs on port **3005** (`http://localhost:3005`).

Then scan the QR code with Expo Go, or press `a` / `i` for Android / iOS simulators.

## Running Android / iOS

```bash
# From repo root
pnpm android
pnpm ios

# Or from this directory
pnpm android
pnpm ios
```

## Type checking

```bash
pnpm typecheck:mobile
# or
pnpm --filter selectify-mobile typecheck
```

## Environment variables

Copy `.env-example` to `.env` and set values as needed:

```bash
cp .env-example .env
```

Use the `EXPO_PUBLIC_` prefix for client-accessible variables.

## Folder structure

```
mobile/
├── app/                 # Expo Router screens and layouts
├── src/
│   ├── components/ui/   # Shared UI components
│   ├── features/        # Feature modules
│   ├── hooks/           # Shared hooks
│   ├── services/api/    # API clients
│   ├── providers/       # React context providers
│   ├── stores/          # Client state
│   ├── theme/           # Colors, spacing, typography
│   ├── constants/       # App constants and env
│   ├── types/           # Shared TypeScript types
│   └── utils/           # Helpers
├── assets/
│   ├── images/
│   └── fonts/
├── app.json
├── package.json
└── tsconfig.json
```

Path alias: `@/*` maps to `src/*`.
