# Prithivi Eight Investment Group — Website

Professional MVP website for **Prithivi Eight Investment Group Pvt. Ltd.**, a Nepal-based private limited holding and investment company.

Built with React, Vite, Tailwind CSS, Firebase Firestore, Cloud Functions, and Firebase Hosting.

## Features

- 7 responsive pages: Home, About, Sectors, Leadership, Project, Governance, Contact
- Data-driven content from `src/data/`
- Contact form with validation, Firestore storage, and email notifications
- Firebase Cloud Function (`sendInquiryEmail`) for secure email delivery
- Firestore security rules (public create only, no public read)
- Basic rate limiting on inquiry submissions

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, React Router DOM
- **Backend:** Firebase Firestore, Firebase Cloud Functions
- **Email:** Nodemailer (SMTP) or SendGrid
- **Hosting:** Firebase Hosting

## Setup

### 1. Install dependencies

```bash
npm install
cd functions && npm install && cd ..
```

### 2. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable **Firestore Database** (production mode)
4. Register a **Web App** and copy the Firebase config values

### 3. Configure environment variables

Copy the example env file and fill in your Firebase web config:

```bash
cp .env.example .env
```

Edit `.env` with your Firebase project credentials:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Copy and configure Firebase project ID:

```bash
cp .firebaserc.example .firebaserc
```

Edit `.firebaserc` and set your project ID.

### 4. Configure Cloud Function email settings

Set function environment parameters (choose **SMTP** or **SendGrid**):

**Option A — SMTP (Nodemailer)**

```bash
npx -y firebase-tools@latest functions:secrets:set SMTP_PASS
npx -y firebase-tools@latest functions:params:set AUTHORITY_EMAIL="authority@yourcompany.com"
npx -y firebase-tools@latest functions:params:set FROM_EMAIL="noreply@yourcompany.com"
npx -y firebase-tools@latest functions:params:set SMTP_HOST="smtp.gmail.com"
npx -y firebase-tools@latest functions:params:set SMTP_PORT="587"
npx -y firebase-tools@latest functions:params:set SMTP_USER="your-smtp-user"
```

**Option B — SendGrid**

```bash
npx -y firebase-tools@latest functions:secrets:set SENDGRID_API_KEY
npx -y firebase-tools@latest functions:params:set AUTHORITY_EMAIL="authority@yourcompany.com"
npx -y firebase-tools@latest functions:params:set FROM_EMAIL="noreply@yourcompany.com"
```

> **Security:** Never put SMTP passwords or API keys in frontend `.env` files. They belong only in Firebase Function secrets/params.

### 5. Deploy Firestore rules and indexes

```bash
npx -y firebase-tools@latest deploy --only firestore
```

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

To test with Firebase emulators:

```bash
npx -y firebase-tools@latest emulators:start
```

Set `VITE_USE_FUNCTIONS_EMULATOR=true` in `.env` for local function testing.

### 7. Deploy to Firebase Hosting

```bash
npm run build
npx -y firebase-tools@latest deploy --only hosting,functions
```

Your site will be live at `https://<project-id>.web.app`.

## Project Structure

```
src/
  components/     # Reusable UI and layout components
  data/           # Company, sector, board, and project data
  firebase/       # Firebase config and inquiry service
  pages/          # Route pages
  utils/          # Form validation helpers
functions/
  index.js        # sendInquiryEmail Cloud Function
```

## Contact Form Flow

1. User submits the contact form
2. Inquiry is saved to Firestore `inquiries` collection with `status: "new"`
3. Frontend calls the `sendInquiryEmail` callable Cloud Function
4. Function validates input, checks rate limits, and sends email to `AUTHORITY_EMAIL`

## Firestore Security Rules

- Public users can **create** inquiries (with field validation)
- Public users **cannot** read, update, or delete inquiries
- Admin access can be added later with Firebase Authentication

## Customisation

- Update company content in `src/data/`
- Replace contact placeholders in `src/data/companyData.js` (`footerContent`)
- Add Nepali language support later via i18n without changing page structure

## License

Private — Prithivi Eight Investment Group Pvt. Ltd.
