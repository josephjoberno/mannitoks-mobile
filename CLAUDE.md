# Mannitoks Mobile - Application de Paiement Mobile

## Presentation du Projet

Mannitoks est une plateforme de services financiers permettant aux utilisateurs d'effectuer des operations de paiement et de transfert d'argent via mobile. Ce repo est l'application mobile React Native (Expo) qui consomme l'API REST Laravel du backend (`mannitoks-api`).

Site existant : https://mannitoks.com

## Phase Actuelle

**Phase 1** : Application mobile React Native + API REST Laravel 12.
- L'inscription utilisateur est EXCLUE de la Phase 1 (les utilisateurs existent deja dans la base legacy).
- Phase 2 (future) : Migration complete + ouverture inscription nouveaux clients.

## Stack Technologique

| Composant | Technologie |
|---|---|
| Framework | Expo SDK 54, React Native 0.81 |
| Langage | TypeScript 5.9 |
| Navigation | Expo Router 6 (file-based routing) |
| React | React 19.1 |
| Animations | React Native Reanimated 4 |
| Validation | validate.js |
| Linting | ESLint (expo config) |
| Architecture | New Architecture enabled |

## Equipe

| Role | Nom | GitHub |
|---|---|---|
| CEO | Chris Cherubin | [@cncherubin](https://github.com/cncherubin) |
| CTO | Joseph Joberno | [@josephjoberno](https://github.com/josephjoberno) |

## Structure du Projet

```
app/                  # Expo Router - routes basees sur les fichiers
├── (tabs)/           # Navigation par onglets (5 tabs)
│   ├── index.tsx     # Accueil (Home)
│   ├── contacts.tsx  # Contacts
│   ├── scanqrcode.tsx # Scanner QR
│   ├── insights.tsx  # Statistiques
│   └── account.tsx   # Compte
├── login.tsx         # Connexion
├── sendmoney*.tsx    # Flow envoi d'argent
├── requestmoney*.tsx # Flow demande d'argent
├── topup*.tsx        # Flow depot/recharge
├── withdraw*.tsx     # Flow retrait
├── transaction*.tsx  # Historique et details
├── settings*.tsx     # Parametres
└── signup*.tsx       # Inscription (Phase 2)

components/           # Composants reutilisables (Button, Input, Header...)
constants/            # Theme, fonts, icons, images, illustrations
theme/                # ThemeProvider (light/dark mode)
styles/               # Styles partages (CommonStyles, OnboardingStyles)
utils/                # Validation, helpers, actions/reducers
hooks/                # Custom hooks (useColorScheme)
assets/               # Fonts (Urbanist), icons, images
data/                 # Donnees statiques (FAQ)
```

## Modules Fonctionnels

### 1. Authentification
- Connexion par email ou telephone + mot de passe
- Code PIN
- OTP (One-Time Password)
- Mot de passe oublie

### 2. Parcours Multi-etapes (Multistep)
Toutes les transactions suivent un flow en 4 etapes :
1. Choix du moyen / destinataire
2. Saisie du montant
3. Verification et confirmation (frais affiches)
4. Resume et validation finale

### 3. Wallet
- Solde en temps reel sur l'ecran d'accueil
- Historique des mouvements
- Top-up (recharge) via multiples moyens
- Retrait de fonds

### 4. Transactions
- Envoi d'argent (sendmoney)
- Demande d'argent (requestmoney)
- Paiement partenaires
- Recu de transaction
- Historique detaille

### 5. Contacts
- Liste de contacts / beneficiaires
- Ajout de nouveaux contacts
- Contacts favoris
- Scan QR code pour ajouter

### 6. Parametres
- Profil utilisateur
- Securite du compte
- Methodes de paiement
- Notifications
- Comptes lies
- Apparence (theme light/dark)
- Langue
- FAQ et support

## Design System

### Typographie
- Police : **Urbanist** (15 variantes de poids)
- Tailles : h1 (30), h2 (26), h3 (22), h4 (20), body1-4 (18-14)

### Couleurs Principales
- Primary : `#A0E86F` (vert lime)
- Secondary : `#FFD300` (jaune)
- Tertiary : `#6C4DDA` (violet)
- Success : `#0ABE75`
- Error : `#F75555`
- Support light/dark mode

### Path Alias
- `@/*` pointe vers la racine du projet (`tsconfig.json`)

## API Backend

L'app consomme l'API REST du backend Laravel :
- Base URL : a configurer dans les variables d'environnement
- Auth : JWT / Sanctum tokens
- Versioning : `/api/v1/...`
- Pas encore d'HTTP client configure (a implementer)

## Conventions de Code

### TypeScript / React Native
- TypeScript strict mode active
- Composants fonctionnels uniquement (pas de classes)
- Expo Router pour la navigation (file-based routing)
- Path alias `@/` pour les imports
- Context API pour la gestion de theme (pas de Redux/Zustand)
- Reducer pattern pour les formulaires (`utils/actions/` + `utils/reducers/`)

### Nommage
- Fichiers de routes : `kebab-case.tsx` (ex: `sendmoneyamount.tsx`)
- Composants : `PascalCase.tsx` (ex: `Button.tsx`, `Header.tsx`)
- Constants : `camelCase.ts` (ex: `theme.ts`, `icons.ts`)
- Hooks : `use-kebab-case.ts` (ex: `use-color-scheme.ts`)

### Styles
- StyleSheet centralises dans `styles/`
- Theme via `constants/theme.ts` (COLORS, SIZES, FONTS)
- Dark mode via `theme/ThemeProvider.tsx`

### Validation
- `utils/ValidationConstraints.ts` pour les regles
- `utils/actions/formActions.ts` pour les actions de formulaire
- `utils/reducers/formReducers.ts` pour l'etat des formulaires

## Contraintes Non Fonctionnelles

- Performance : Navigation fluide < 16ms par frame
- Support : Android + iOS
- Offline : Gestion gracieuse de la perte de connexion
- Securite : Stockage securise des tokens, pas de donnees sensibles en clair

## Ressources

- [Google Drive - Documents partages](https://drive.google.com/drive/folders/16wASRky0_cL4nBbG7kH0dIcl0n7fm-Mh?usp=sharing)
- [Dropbox - Logos & Assets](https://www.dropbox.com/scl/fo/fyjl6awb68xywjyhn2u0e/h?rlkey=u5sekdrpgodfg5uwfqup8b87p&e=1&st=v79pfhj4&dl=0)
