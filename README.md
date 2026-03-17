This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Playing with a friend on the same WiFi (e.g. iPhone)

Invite links use `localhost` by default, which only works on your computer. To play with someone on another device (phone, tablet, another laptop) on the same WiFi, follow these steps.

---

#### Step 1: Find your computer's IP address

Your IP address is a number like `192.168.1.105` that other devices on your WiFi use to reach your computer.

**On Windows:**

1. Press the Windows key, type `cmd`, and press Enter to open Command Prompt.
2. Type `ipconfig` and press Enter.
3. Scroll until you see "Wireless LAN adapter Wi-Fi" (or "Ethernet adapter" if you use a cable).
4. Look for the line that says **IPv4 Address**. The number next to it (e.g. `192.168.1.105`) is your IP. Write it down.

**On Mac:**

1. Open Terminal (press Cmd+Space, type `Terminal`, press Enter).
2. Type `ipconfig getifaddr en0` and press Enter.
3. A number like `192.168.1.105` will appear. That's your IP. Write it down.

---

#### Step 2: Create the `.env.local` file

1. Open the `chess-app` folder in your project (the folder that contains `package.json`).
2. Create a new file named `.env.local` (including the dot at the start).
   - In VS Code: Right-click in the folder → New File → type `.env.local`.
   - Or use Notepad/TextEdit: create a new file, name it `.env.local`, and save it in the chess-app folder.
3. Open `.env.local` and add this line (replace `192.168.1.105` with your actual IP from Step 1):

   ```
   SITE_URL=http://192.168.1.105:3000
   ```

4. Save the file.

---

#### Step 3: Start (or restart) the dev server

1. If the dev server is already running, stop it (press Ctrl+C in the terminal).
2. In the chess-app folder, run:

   ```bash
   pnpm dev
   ```

3. Wait until you see "Ready" in the terminal.

---

#### Step 4: Open the app using your IP address

1. On your computer, open a browser.
2. In the address bar, type `http://YOUR_IP:3000` (replace YOUR_IP with your IP, e.g. `http://192.168.1.105:3000`).
3. Press Enter. The chess app should load.

> **Important:** Use your IP address, not `localhost`. If you use localhost, the invite links will still be wrong.

---

#### Step 5: Create a room and share the link

1. Click **Play With a Friend**.
2. The invite link will be copied automatically. It will look like `http://192.168.1.105:3000/r/abc123` (using your IP).
3. Send that link to your friend (e.g. via iMessage, WhatsApp, or email).
4. When they tap or click the link on their phone or computer, they will join the game.

---

**Troubleshooting:**

- **"Safari can't connect" or "Couldn't connect to server"** → Make sure both devices are on the same WiFi. Double-check that the IP in `.env.local` matches your computer's IP.
- **Link still has localhost** → You may have opened the app via localhost. Use `http://YOUR_IP:3000` instead.
- **Firewall blocking** → Some firewalls block incoming connections. You may need to allow Node.js or your terminal through the firewall.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy to a real website (so anyone can play from anywhere)

To put your chess app on the internet (e.g. `https://my-chess-game.vercel.app`) so you can share links with anyone, use **Vercel**. It's free for small projects.

**→ See [DEPLOY-CHECKLIST.md](DEPLOY-CHECKLIST.md) for a step-by-step checklist you can follow.**

---

#### Step 1: Put your code on GitHub

1. Create an account at [github.com](https://github.com) if you don't have one.
2. Create a new repository (click the + icon → New repository). Name it something like `chess-app`.
3. If your chess app is inside a larger project (e.g. `openclaw/chess-app`), you may need to copy just the chess-app folder into a new repo, or deploy the whole project and set the root to `chess-app` in Vercel.
4. Push your code to GitHub. If you're new to Git:
   - [GitHub's guide to pushing code](https://docs.github.com/en/get-started/quickstart/create-a-repo#push-your-code-to-github)

---

#### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (you can use your GitHub account).
2. Click **Add New** → **Project**.
3. Import your GitHub repository. Select the repo you created.
4. **Root Directory:** If your chess app is in a subfolder called `chess-app`, set the root to `chess-app`. Otherwise leave it as the default.
5. Click **Deploy**. Wait a few minutes. Vercel will give you a URL like `https://your-project.vercel.app`.

---

#### Step 3: Add Redis (required for multiplayer)

The app needs Redis to store game rooms. Without it, multiplayer will not work on Vercel.

1. In your Vercel project dashboard, go to the **Storage** tab.
2. Click **Create Database**.
3. Choose **Upstash Redis** (or **KV** if you see that option).
4. Name it (e.g. `chess-rooms`) and click **Create**.
5. Vercel will automatically add the Redis environment variables to your project. You may need to **Redeploy** the project for the changes to take effect.

---

#### Step 4: Open your live site

1. Go to your Vercel URL (e.g. `https://your-project.vercel.app`).
2. The chess app should be live. Anyone with the link can play.
3. Create a room and share the invite link. It will work from any device (iPhone, Android, etc.) anywhere in the world.

---

**Summary:**

- **Vercel** (vercel.com) = free hosting for your app
- **GitHub** = where your code lives (Vercel needs this to deploy)
- **Upstash Redis** = stores game rooms so multiplayer works

You do **not** need `SITE_URL` or `.env.local` when deployed. Vercel uses your real URL automatically.
