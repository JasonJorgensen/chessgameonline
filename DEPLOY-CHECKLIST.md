# Deploy Chess App – Step-by-Step Checklist

Use this checklist to put your chess app on a real website (e.g. `https://your-chess.vercel.app`).

---

## Before you start

- [ ] Code is saved and ready to deploy
- [ ] You have a GitHub account (or can create one at github.com)
- [ ] You have a Vercel account (or can create one at vercel.com with GitHub)

---

## Part 1: GitHub

- [ ] **1.1** Go to [github.com](https://github.com) and sign in
- [ ] **1.2** Click the **+** icon (top right) → **New repository**
- [ ] **1.3** Name it (e.g. `chess-app`), set to Public, click **Create repository**
- [ ] **1.4** Open a terminal in your project folder
  - If `chess-app` is a subfolder (e.g. `openclaw/chess-app`): use the **parent** folder (e.g. `openclaw`)
  - If `chess-app` is the whole project: use the `chess-app` folder
- [ ] **1.5** Run these commands (replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name):

  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git branch -M main
  git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
  git push -u origin main
  ```

- [ ] **1.6** Confirm your code appears on GitHub

---

## Part 2: Vercel

- [ ] **2.1** Go to [vercel.com](https://vercel.com) and sign in (use “Continue with GitHub”)
- [ ] **2.2** Click **Add New** → **Project**
- [ ] **2.3** Either paste your repo URL (click **Import Third-Party Git Repository**) or find your repo in the list and click **Import**
- [ ] **2.4** Set **Root Directory**:
  - If you pushed the whole `chess-app` folder as the repo: leave blank
  - If you pushed a parent repo (e.g. `openclaw`) that contains `chess-app`: set to `chess-app`
- [ ] **2.5** Click **Deploy**
- [ ] **2.6** Wait for the build to finish (usually 1–2 minutes)
- [ ] **2.7** Click **Visit** to open your live site and confirm it loads

---

## Part 3: Redis (for multiplayer)

- [ ] **3.1** In your Vercel project, open the **Storage** tab
- [ ] **3.2** Click **Create Database**
- [ ] **3.3** Choose **Upstash Redis** (or **KV**)
- [ ] **3.4** Name it (e.g. `chess-rooms`) and click **Create**
- [ ] **3.5** Connect it to your project if prompted
- [ ] **3.6** Go to **Deployments** → open the **⋯** menu on the latest deployment → **Redeploy**
- [ ] **3.7** Test multiplayer: create a room and open the invite link on another device

---

## Done

- [ ] Your app is live at `https://your-project.vercel.app`
- [ ] Multiplayer works when you share invite links
- [ ] No need for `SITE_URL` or `.env.local` when using the live URL

---

## Quick reference

| Step | Where | What |
|------|-------|------|
| 1 | github.com | Create repo, push code |
| 2 | vercel.com | Import repo, deploy |
| 3 | Vercel → Storage | Create Upstash Redis, redeploy |
