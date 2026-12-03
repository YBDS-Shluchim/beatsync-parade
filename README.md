# Beatsync

Beatsync is a high-precision web audio player built for multi-device playback. The official app is [beatsync.gg](https://www.beatsync.gg/).

https://github.com/user-attachments/assets/2aa385a7-2a07-4ab5-80b1-fda553efc57b

## Features

- **Millisecond-accurate synchronization**: Abstracts [NTP-inspired](https://en.wikipedia.org/wiki/Network_Time_Protocol) time synchronization primitives to achieve a high degree of accuracy
- **Cross-platform**: Works on any device with a modern browser (Chrome recommended for best performance)
- **Spatial audio:** Allows controlling device volumes through a virtual listening source for interesting sonic effects
- **Polished interface**: Smooth loading states, status indicators, and all UI elements come built-in
- **Self-hostable**: Run your own instance with a few commands


> [!NOTE]
> Beatsync is in early development. Mobile support is working, but experimental. Please consider creating an issue or contributing with a PR if you run into problems!

## Quickstart

This project uses [Turborepo](https://turbo.build/repo).

Fill in the `.env` file in `apps/client` with the following:

```sh
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws
```

Run the following commands to start the server and client:

```sh
bun install          # installs once for all workspaces
bun dev              # starts both client (:3000) and server (:8080)
```

## Single-room mode

Set `SINGLE_ROOM=1` on the server and `NEXT_PUBLIC_SINGLE_ROOM=1` on the client. The homepage opens a shared internal room (`000000`) directly, and `/room` is the share link.

## Admin URL key

Set `ADMIN_SECRET` on the server to require a secret for admin access. When configured, ordinary users are not automatically promoted to admin. Give admins a URL containing the secret in its path:

- Single-room mode: `/room/admin/<ADMIN_SECRET>`
- Multi-room mode: `/room/<roomId>/admin/<ADMIN_SECRET>`

Anyone with that URL can become an admin. Treat it as a credential; URLs can be retained in browser history and server/proxy logs. If `ADMIN_SECRET` is unset, the existing first-join admin promotion remains enabled in regular mode (demo mode continues using `DEMO_ADMIN_SECRET`, defaulting to `beatsync`).

## Hide participants

Set `HIDE_PARTICIPANTS=1` on the server and `NEXT_PUBLIC_HIDE_PARTICIPANTS=1` on the client. Non-admins won’t see participant details or counts; admins still can. This works in either single-room or multi-room mode.

## Hide the left panel

Set `NEXT_PUBLIC_HIDE_LEFT_PANEL=1` on the client to hide the entire left panel for everyone, including its mobile Session tab. This hides room sharing, playback permissions, tips, and audio upload controls. Unset the variable to show it again.

## Hide chat

Set `NEXT_PUBLIC_HIDE_CHAT=1` on the client to hide Chat for everyone. Unset the variable to show it again.

## Hide Spatial

Set `NEXT_PUBLIC_HIDE_SPATIAL=1` on the client to hide Spatial for everyone. Unset the variable to show it again.

| Directory         | Purpose                                                        |
| ----------------- | -------------------------------------------------------------- |
| `apps/server`     | Bun HTTP + WebSocket server                                    |
| `apps/client`     | Next.js frontend with Tailwind & Shadcn/ui                     |
| `packages/shared` | Type-safe schemas and functions shared between client & server |
