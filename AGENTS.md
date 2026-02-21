# Mannitoks Mobile - Application de Paiement Mobile

## Presentation du Projet

Mannitoks est une plateforme de services financiers pour Haiti. Ce repo est l'application mobile React Native (Expo) qui consomme l'API REST Laravel du backend (`mannitoks-api`).

Site existant : https://mannitoks.com

## Stack Technologique

- Framework : Expo SDK 54, React Native 0.81
- Langage : TypeScript 5.9 (strict mode)
- Navigation : Expo Router 6 (file-based routing)
- React : React 19.1
- Animations : React Native Reanimated 4
- Validation : validate.js
- Linting : ESLint (expo config)
- New Architecture enabled

## Phase Actuelle

**Phase 1** : Application mobile + API REST Laravel 12.
- L'inscription utilisateur est EXCLUE de la Phase 1.
- Phase 2 : Migration complete + inscription nouveaux clients.

## Equipe

| Role | Nom | GitHub |
|---|---|---|
| CEO | Chris Cherubin | [@cncherubin](https://github.com/cncherubin) |
| CTO | Joseph Joberno | [@josephjoberno](https://github.com/josephjoberno) |

## Structure du Projet

- `app/` : Routes Expo Router (file-based)
- `app/(tabs)/` : 5 onglets (Home, Contacts, Scan QR, Insights, Account)
- `components/` : Composants reutilisables (Button, Input, Header...)
- `constants/` : Theme, fonts, icons, images
- `theme/` : ThemeProvider (light/dark mode)
- `styles/` : Styles partages
- `utils/` : Validation, helpers, actions/reducers
- `hooks/` : Custom hooks
- `assets/` : Fonts (Urbanist), icons, images
- `data/` : Donnees statiques (FAQ)

## Modules Fonctionnels

### Authentification
- Login email/telephone + mot de passe/PIN
- OTP, mot de passe oublie

### Transactions (Flow 4 etapes)
1. Choix du moyen/destinataire
2. Saisie du montant
3. Verification + frais
4. Validation finale

Types : Envoi, Demande, Top-up, Retrait, Paiement partenaires

### Wallet
- Solde temps reel, historique, top-up, retrait

### Contacts
- Liste, favoris, ajout, scan QR

## Design System

- Police : Urbanist (15 variantes)
- Primary : `#A0E86F` | Secondary : `#FFD300` | Tertiary : `#6C4DDA`
- Success : `#0ABE75` | Error : `#F75555`
- Support light/dark mode
- Path alias : `@/*` vers la racine

## Conventions de Code

### TypeScript / React Native
- Composants fonctionnels uniquement
- Expo Router pour la navigation (file-based)
- Path alias `@/` pour les imports
- Context API pour le theme (pas de Redux/Zustand)
- Reducer pattern pour les formulaires

### Nommage
- Routes : `kebab-case.tsx` (ex: `sendmoneyamount.tsx`)
- Composants : `PascalCase.tsx` (ex: `Button.tsx`)
- Constants : `camelCase.ts` (ex: `theme.ts`)
- Hooks : `use-kebab-case.ts` (ex: `use-color-scheme.ts`)

### Styles
- StyleSheet centralises dans `styles/`
- Theme via `constants/theme.ts` (COLORS, SIZES, FONTS)
- Dark mode via `theme/ThemeProvider.tsx`

### Validation
- Regles dans `utils/ValidationConstraints.ts`
- Actions dans `utils/actions/formActions.ts`
- Reducers dans `utils/reducers/formReducers.ts`

## API Backend

- Backend : Laravel 12 API REST (`mannitoks-api`)
- Auth : JWT / Sanctum tokens
- Versioning : `/api/v1/...`

## Ressources

- [Google Drive](https://drive.google.com/drive/folders/16wASRky0_cL4nBbG7kH0dIcl0n7fm-Mh?usp=sharing)
- [Dropbox - Logos](https://www.dropbox.com/scl/fo/fyjl6awb68xywjyhn2u0e/h?rlkey=u5sekdrpgodfg5uwfqup8b87p&e=1&st=v79pfhj4&dl=0)
