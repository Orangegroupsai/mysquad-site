# MySquad Brand Site

Home page + Privacy Policy + Terms of Service for MySquad Google verification.

## Project Structure

```
mysquad-site/
├── package.json
├── next.config.js
└── app/
    ├── layout.js
    ├── page.js               ← Home page
    ├── page.module.css
    ├── privacy/
    │   ├── page.js           ← Privacy Policy
    │   └── policy.module.css
    └── terms/
        └── page.js           ← Terms of Service
```

## Pages

- `/` — Home page (about MySquad + Orange Groups AI + policy buttons)
- `/privacy` — Privacy Policy (includes Google API Limited Use disclosure)
- `/terms` — Terms of Service

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

---

## DEPLOY TO VERCEL — STEP BY STEP

### Step 1: Install Node.js
Go to https://nodejs.org and download the LTS version. Install it.

### Step 2: Install Git
Go to https://git-scm.com and install Git for Windows.

### Step 3: Test locally first
Open a terminal inside this `mysquad-site/` folder and run:

```bash
npm install
npm run dev
```

Visit http://localhost:3000 and confirm all 3 pages work.

### Step 4: Create a GitHub account
Go to https://github.com and sign up (free).

### Step 5: Create a new GitHub repository
1. Click the "+" button in the top right on GitHub
2. Click "New repository"
3. Name it `mysquad-site`
4. Leave it Public
5. Do NOT initialise with README (leave it empty)
6. Click "Create repository"

### Step 6: Push this project to GitHub
Open a terminal inside this `mysquad-site/` folder and run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/mysquad-site.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

### Step 7: Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account
2. Click "Add New Project"
3. Find and click "Import" next to `mysquad-site`
4. Vercel auto-detects Next.js — leave all settings as default
5. Click "Deploy"
6. Wait ~60 seconds. Your site goes live on a `.vercel.app` URL.

### Step 8: Connect a verification subdomain
Since `orangegroupsai.online` already points to your n8n app, use a dedicated subdomain for this site.

1. In your Vercel project dashboard → Settings → Domains
2. Click "Add Domain" → type `verify.orangegroupsai.online` → Add
3. Vercel shows the DNS record to add:

| Type  | Name   | Value                |
|-------|--------|----------------------|
| CNAME | verify | cname.vercel-dns.com |

### Step 9: Update your DNS records
Log into wherever you bought `orangegroupsai.online` (Namecheap, GoDaddy, etc.):
- Find "DNS Settings" or "Manage DNS"
- Add the `verify` CNAME record exactly as shown above
- Save changes
- DNS propagation takes 5–30 minutes

### Step 10: Enter URLs in Google Cloud Console
Once live at `https://verify.orangegroupsai.online`, go to:
**Google Cloud Console → APIs & Services → OAuth consent screen → Edit App**

| Field                  | Value                                      |
|------------------------|--------------------------------------------|
| Application home page  | `https://verify.orangegroupsai.online`     |
| Privacy policy URL     | `https://verify.orangegroupsai.online/privacy` |
| Terms of service URL   | `https://verify.orangegroupsai.online/terms`   |
| Authorized domain      | `orangegroupsai.online`                    |
