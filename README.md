<p align="center">
  <img src="assets/illustrations/logo.png" alt="Mannitoks Logo" width="120">
</p>

<h1 align="center">Mannitoks Mobile</h1>

<p align="center">
  <strong>Application mobile de paiement et transfert d'argent pour Haiti</strong>
</p>

<p align="center">
  <a href="https://mannitoks.com">Site Web</a> &bull;
  <a href="https://drive.google.com/drive/folders/16wASRky0_cL4nBbG7kH0dIcl0n7fm-Mh?usp=sharing">Documents partages</a> &bull;
  <a href="https://www.dropbox.com/scl/fo/fyjl6awb68xywjyhn2u0e/h?rlkey=u5sekdrpgodfg5uwfqup8b87p&e=1&st=v79pfhj4&dl=0">Logos & Assets</a>
</p>

---

## A propos

Mannitoks est une plateforme de services financiers permettant aux utilisateurs d'effectuer des operations de paiement et de transfert d'argent via mobile. Cette application React Native (Expo) consomme l'API REST du backend Laravel ([mannitoks-api](https://github.com/mannitoks/mannitoks-api)).

## Equipe

| Role | Nom | GitHub |
|---|---|---|
| CEO | Chris Cherubin | [@cncherubin](https://github.com/cncherubin) |
| CTO | Joseph Joberno | [@josephjoberno](https://github.com/josephjoberno) |

## Stack Technologique

| Composant | Technologie |
|---|---|
| Framework | Expo SDK 54 |
| Runtime | React Native 0.81 |
| Langage | TypeScript 5.9 |
| Navigation | Expo Router 6 (file-based) |
| React | React 19.1 |
| Animations | React Native Reanimated 4 |
| Validation | validate.js |
| Linting | ESLint (expo config) |

## Phase de Developpement

**Phase 1** (actuelle) : Application mobile + API REST Laravel 12
- L'inscription utilisateur est exclue de cette phase

**Phase 2** (future) : Migration complete + inscription nouveaux clients

## Installation

### Pre-requis

- Node.js 20+
- npm
- Expo CLI (`npx expo`)
- Android Studio (emulateur Android) et/ou Xcode (simulateur iOS)

### Setup

```bash
# Cloner le repository
git clone https://github.com/mannitoks/mannitoks-mobile.git
cd mannitoks-mobile

# Installer les dependances
npm install

# Lancer l'application
npx expo start
```

### Lancer sur un appareil

```bash
# Android
npx expo start --android

# iOS
npx expo start --ios

# Web
npx expo start --web
```

## Structure du Projet

```
app/                  # Expo Router - routes basees sur les fichiers
├── (tabs)/           # Navigation par onglets (5 tabs)
│   ├── index.tsx     # Accueil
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

components/           # Composants reutilisables
constants/            # Theme, fonts, icons, images
theme/                # ThemeProvider (light/dark mode)
styles/               # Styles partages
utils/                # Validation, helpers
hooks/                # Custom hooks
assets/               # Fonts, icons, images
```

## Modules Fonctionnels

### Authentification
- Connexion par email ou telephone
- Mot de passe ou code PIN
- OTP (One-Time Password)
- Reinitialisation mot de passe

### Transactions
Toutes les transactions suivent un flow en 4 etapes :
1. Choix du moyen / destinataire
2. Saisie du montant
3. Verification et confirmation (frais affiches)
4. Resume et validation finale

- **Envoi d'argent** : Vers un autre utilisateur
- **Demande d'argent** : Demande a un contact
- **Top-up** : Recharge du wallet
- **Retrait** : Retrait de fonds

### Wallet
- Solde en temps reel sur l'accueil
- Historique des mouvements
- Multiples moyens de paiement

### Contacts
- Liste et favoris
- Ajout par recherche ou scan QR
- Details du contact

### Parametres
- Profil, securite, notifications
- Methodes de paiement, comptes lies
- Apparence (light/dark), langue
- FAQ et support

## Design System

| Element | Valeur |
|---|---|
| Police | Urbanist (15 variantes) |
| Primary | `#A0E86F` (vert lime) |
| Secondary | `#FFD300` (jaune) |
| Tertiary | `#6C4DDA` (violet) |
| Success | `#0ABE75` |
| Error | `#F75555` |
| Themes | Light + Dark mode |

## Linting

```bash
# Lancer ESLint
npx expo lint
```

## Documents & Ressources

- [Google Drive - Documents partages](https://drive.google.com/drive/folders/16wASRky0_cL4nBbG7kH0dIcl0n7fm-Mh?usp=sharing) : Cahier des charges, specs, documents de projet
- [Dropbox - Logos & Assets](https://www.dropbox.com/scl/fo/fyjl6awb68xywjyhn2u0e/h?rlkey=u5sekdrpgodfg5uwfqup8b87p&e=1&st=v79pfhj4&dl=0) : Logos, charte graphique, assets visuels
- [Backend API](https://github.com/mannitoks/mannitoks-api) : API REST Laravel 12

## Licence

Projet prive - Tous droits reserves.
****