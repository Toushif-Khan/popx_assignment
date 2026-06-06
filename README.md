# PopX App

A React.js implementation of the PopX mobile app UI — pixel-perfect clone of the Adobe XD design.

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Welcome | `/` | Landing page with two buttons |
| Login | `/login` | Email + Password login form |
| Create Account | `/create-account` | Registration form |
| Account Settings | `/account-settings` | Profile view with avatar |

## Tech Stack

- React 18
- React Router DOM v6 (for navigation between pages)
- Plain CSS (no external UI libraries)

---

## How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/popx-app.git
cd popx-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Deploy on Vercel

1. Push this project to a GitHub repository
2. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"New Project"** → Select your repository
4. Leave all settings as default (Vercel auto-detects Create React App)
5. Click **Deploy** — your live link will be ready in ~1 minute

---

## Project Structure

```
popx-app/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── pages/
│   │   ├── Welcome.js       # Landing page
│   │   ├── Welcome.css
│   │   ├── Login.js         # Login form
│   │   ├── Login.css
│   │   ├── CreateAccount.js # Registration form
│   │   ├── CreateAccount.css
│   │   ├── AccountSettings.js # Profile page
│   │   └── AccountSettings.css
│   ├── App.js               # Router setup
│   ├── App.css              # Global styles + mobile centering
│   └── index.js             # React entry point
├── .gitignore
├── package.json
└── README.md
```
