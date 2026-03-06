# Personal OpenClaw Scaffold

This folder gives you a hardened, personal-use starting point that is easy to reuse.

## What this is for

- Telegram as the main owner-only control channel
- Gmail summaries routed back into OpenClaw later
- WhatsApp added later with QR pairing
- Fly.io deployment using env-backed secrets
- Tailscale used where Gmail Pub/Sub needs a supported public endpoint

## Files in this folder

- `personal.env.example`: secrets and personal IDs you fill in
- `personal-openclaw.template.json5`: hardened base config
- `gmail-hooks.snippet.json5`: Gmail webhook snippet to merge later
- `whatsapp.snippet.json5`: WhatsApp snippet to merge later
- `run-local.sh`: loads your env file and starts the gateway

## 1. Create your env file

```bash
cp examples/personal-openclaw/personal.env.example ~/.openclaw/personal.env
chmod 600 ~/.openclaw/personal.env
```

Edit `~/.openclaw/personal.env` and fill in your real values.

## 2. Use the hardened base config

Copy `examples/personal-openclaw/personal-openclaw.template.json5` into `~/.openclaw/openclaw.json`, then replace the owner ID placeholder with your own Telegram numeric ID.

The base config intentionally:

- keeps Telegram owner-only
- disables group ingress by default
- keeps the gateway on loopback
- uses a messaging-focused tool profile

## 3. Start locally

```bash
cd ~/openclaw
examples/personal-openclaw/run-local.sh
```

## 4. Add Gmail later

On Linux, install and authenticate `gcloud`, `gogcli`, and `tailscale` first.

Then merge `gmail-hooks.snippet.json5` into your config and run:

```bash
cd ~/openclaw
set -a
source ~/.openclaw/personal.env
set +a
pnpm openclaw webhooks gmail setup --account your-email@gmail.com
```

OpenClaw's supported Gmail setup uses Tailscale Funnel for the public push endpoint.

## 5. Add WhatsApp later

Merge `whatsapp.snippet.json5` into your config, then link the account:

```bash
cd ~/openclaw
set -a
source ~/.openclaw/personal.env
set +a
pnpm openclaw channels login --channel whatsapp
```

After QR login, start the gateway and approve your own first pairing request if needed:

```bash
pnpm openclaw pairing list whatsapp
pnpm openclaw pairing approve whatsapp <CODE>
```

## 6. Deploy to Fly.io later

OpenClaw's `fly.toml` already expects `/data` as the state directory. Set secrets like this:

```bash
fly secrets set OPENCLAW_GATEWAY_TOKEN=$(openssl rand -hex 32)
fly secrets set ANTHROPIC_API_KEY=sk-ant-...
fly secrets set TELEGRAM_BOT_TOKEN=123456:ABC...
```

Then deploy:

```bash
fly deploy
```

## 7. Tailscale guidance

- For the local/personal baseline, keep `gateway.bind` on loopback.
- For Gmail Pub/Sub, prefer the supported Tailscale Funnel path instead of inventing a custom public ingress.
- For Fly, keep secrets in `fly secrets`, not in `openclaw.json`.
