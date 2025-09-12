# Deployment Environment Variables

This document outlines the required environment variables for deploying the MeditateAI application.

## Frontend env

For frontend deployment (Amplify or CloudFront client):

```
NEXT_PUBLIC_SUPABASE_URL=https://qqfjtmvrxvofhxcugynw.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
# if you used Vite names too, also include:
VITE_SUPABASE_URL=https://qqfjtmvrxvofhxcugynw.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## Server env

For server deployment (Elastic Beanstalk or Amplify Function / Lambda):

```
SUPABASE_URL=https://qqfjtmvrxvofhxcugynw.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
OPENAI_API_KEY=YOUR_OPENAI_KEY
ELEVENLABS_API_KEY=YOUR_11LABS_KEY
RESEND_API_KEY=YOUR_RESEND_KEY
EMAIL_FROM=onboarding@resend.dev
ALLOWED_ORIGIN=https://app.yourdomain.com   # if client and server are on different origins
NODE_ENV=production
```

## Supabase Authentication Configuration

Supabase → Authentication → URL Configuration
- Site URL: https://app.yourdomain.com
- Redirect URLs: https://app.yourdomain.com/auth/callback
- Allowed cross-origin: https://app.yourdomain.com
- (Keep localhost entries for dev)

## Storage policy

- If Public: make "meditations" bucket public, store public path in audio_url.
- If Private: keep bucket private, generate signed URLs for playback on /session/[id].

Currently the app uses mocked audio URLs that point to static file paths without actual storage implementation.

## Health Check

ALB/EB health check points at /healthz.

## Amplify build

- Frontend: `npm ci && npm run build` (or Vite's build), output dir `dist/`
- Server (if Amplify Function): Node 18 runtime; include `.env` in function env

## Elastic Beanstalk

- Platform: Node.js 18
- Environment vars: set all server envs
- Health check: /healthz
- Logs: enable instance log streaming during first deploy