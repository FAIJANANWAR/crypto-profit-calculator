# Crypto Profit & ROI Calculator

A fully functional, responsive, and deployment-ready **Crypto Profit & ROI Calculator** built using React, Vite, and Tailwind CSS. This application is optimized for speed, accurate to floating-point standards, and features a premium modern crypto-themed UI.

Developed as a developer trial task built for **Digital Heroes**.

---

## Developer Information
* **Full Name:** Faijan Anwar
* **Email:** [faizan244244@gmail.com](mailto:faizan244244@gmail.com)
* **Client Button:** **Built for Digital Heroes** (links to [digitalheroesco.com](https://digitalheroesco.com))
* **Footer Notice:** "Built using free tools and deployable on Vercel Hobby Plan."

---

## Features

1. **Real-Time Calculations:** Instantly computes investment metrics as the user types.
2. **Double Input Modes:** Fill calculations by entering **Quantity** of tokens directly, or inputting your target **Investment Amount (USD)** (which automatically computes token quantity based on buy price).
3. **Advanced Fees Schedule:** Toggle to add custom buying and selling exchange fee percentages (default: 0.1%).
4. **Input Validation:** Built-in safeguards showing warnings for negative values, non-numeric values, or illogical inputs.
5. **Quick Preset Coins:** One-click presets for Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and Dogecoin (DOGE) that autofill reasonable mock trading numbers.
6. **Copy Results Button:** Formats the entire trade profile into a clean, text-based clipboard snippet with dynamic success animations.
7. **Reset Utility:** Instantly restore default settings and clear error logs.
8. **"How It Works" Section:** Explains formulas for Total Investment, Total Return, Net Profit/Loss, and ROI with step-by-step math breakdowns.
9. **Responsive Design:** Premium dark-mode glassmorphic layouts tailored for mobile, tablet, and desktop viewports.

---

## Folder Structure

```text
d:\tracker\
├── public/
│   └── favicon.ico         # Legacy browser favicon support
├── src/
│   ├── assets/
│   │   └── logo.svg        # CryptoCalc emblem SVG
│   ├── components/
│   │   ├── Navbar.jsx      # Header with logo, developer stats, and CTA button
│   │   ├── Calculator.jsx  # Main Calculator card, presets, inputs, and formulas
│   │   └── InfoSection.jsx # Explained formulas and numeric trade walkthrough
│   ├── App.jsx             # Core layout page wrapper
│   ├── index.css           # Tailwind CSS directives, typography, and backgrounds
│   └── main.jsx            # React 19 app bootstrap entrypoint
├── tailwind.config.js      # Custom Tailwind theme and animations setup
├── postcss.config.js       # PostCSS processor rules for Tailwind
├── vite.config.js          # Vite configuration
├── package.json            # Scripts and packages manifest
└── README.md               # Documentation (this file)
```

---

## Screenshots Section

*Below are placeholder slots for visual walkthroughs once deployed:*

### Desktop View
`[Insert Desktop View Mockup / Screenshot]`

### Mobile Fluid View
`[Insert Mobile/Tablet View Mockup / Screenshot]`

---

## Local Setup

Follow these commands to configure and run the calculator in your local environment.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v18+ recommended) and npm installed.

1. **Clone or navigate to the directory:**
   ```bash
   cd d/tracker
   ```

2. **Install all dependencies:**
   ```bash
   npm install
   ```

3. **Launch the development server:**
   ```bash
   npm run dev
   ```
   *The server will start, typically exposing the port at [http://localhost:5173](http://localhost:5173).*

4. **Verify production bundle locally:**
   ```bash
   npm run build
   ```

---

## GitHub Setup

Push this repository to your GitHub account to enable continuous integration and easy Vercel links.

1. **Initialize Git repository in folder root:**
   ```bash
   git init
   ```

2. **Add all project source files:**
   ```bash
   git add .
   ```

3. **Create initial commit:**
   ```bash
   git commit -m "feat: initial commit of Crypto Profit Calculator"
   ```

4. **Create a remote repository on GitHub and link it:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/crypto-profit-calculator.git
   ```

5. **Push commits to GitHub:**
   ```bash
   git branch -M main
   git push -u origin main
   ```

---

## Vercel Deployment Steps

This project is tailored to compile under standard environments and is fully eligible for the **Vercel Hobby Plan** (100% Free).

### Option 1: Deployment via Git (Recommended)
1. Log in to your account at [Vercel](https://vercel.com).
2. Click **Add New** → **Project**.
3. Import your GitHub repository `crypto-profit-calculator`.
4. Leave build settings as default (Vercel automatically detects Vite framework configurations).
5. Click **Deploy**. Vercel will build and assign a production URL in less than a minute.

### Option 2: Deployment via Vercel CLI
If you prefer terminal-based deployment:
1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Log in to your Vercel account:
   ```bash
   vercel login
   ```
3. Initialize deployment inside the project root:
   ```bash
   vercel
   ```
   *(Accept default project settings when prompted).*
4. Deploy to production:
   ```bash
   vercel --prod
   ```
