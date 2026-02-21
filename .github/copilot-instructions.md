# Mannitoks Mobile - Application de Paiement Mobile

## Presentation du Projet

Mannitoks est une plateforme de services financiers pour Haiti. Ce repo est l'application mobile React Native (Expo) qui consomme l'API REST Laravel du backend (`mannitoks-api`).

## Stack Technologique

- Framework : Expo SDK 54, React Native 0.81
- Langage : TypeScript 5.9 (strict mode)
- Navigation : Expo Router 6 (file-based routing)
- React : React 19.1
- Animations : React Native Reanimated 4
- Validation : validate.js
- New Architecture enabled

## Phase Actuelle

Phase 1 : Application mobile + API REST. L'inscription est exclue (utilisateurs existants).

## Structure du Projet

- `app/` : Routes Expo Router (file-based)
- `app/(tabs)/` : 5 onglets (Home, Contacts, Scan QR, Insights, Account)
- `components/` : Composants reutilisables
- `constants/` : Theme, fonts, icons, images
- `theme/` : ThemeProvider (light/dark mode)
- `styles/` : Styles partages
- `utils/` : Validation, helpers, actions/reducers
- `hooks/` : Custom hooks
- `assets/` : Fonts (Urbanist), icons, images

## Modules : Auth, Transactions (4 etapes), Wallet, Contacts, Parametres

## Design System

- Police : Urbanist (15 variantes)
- Primary : `#A0E86F` | Secondary : `#FFD300` | Tertiary : `#6C4DDA`
- Success : `#0ABE75` | Error : `#F75555`
- Light/dark mode

## Conventions

- Composants fonctionnels TypeScript uniquement
- Expo Router file-based routing
- Path alias `@/` pour les imports
- Context API pour le theme
- Reducer pattern pour les formulaires
- Routes : `kebab-case.tsx` | Composants : `PascalCase.tsx`
- Styles centralises dans `styles/` et `constants/theme.ts`

## API Backend

- Backend : Laravel 12 API REST (`mannitoks-api`)
- Auth : JWT / Sanctum tokens
- Versioning : `/api/v1/...`
