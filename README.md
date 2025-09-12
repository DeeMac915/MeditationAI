# MeditateAI

A web application for creating personalized guided meditation sessions using AI.

## Features

### Guided Breathing (/breathe)
- **Breathing Modes**: Three preset breathing patterns for different needs:
  - **Anxiety Relief**: 4-4-6 breathing (inhale 4s, hold 4s, exhale 6s)
  - **Sleep Preparation**: 4-2-8 breathing (inhale 4s, hold 2s, exhale 8s)
  - **Focus Enhancement**: 6-2-4 breathing (inhale 6s, hold 2s, exhale 4s)
- **Session Timer**: Configurable sessions from 1-60 minutes
- **Visual Animation**: Breathing dot that expands and contracts with your breath
- **Accessibility**: Respects `prefers-reduced-motion` and includes screen reader support

### Daily Affirmations (/affirmations)
- **Categories**: Affirmations organized by theme:
  - Sleep & Rest
  - Anxiety Relief
  - Self-Worth
  - Healing
  - Focus & Clarity
- **Auto-Play**: Affirmations cycle every 6-10 seconds when playing
- **Background Audio**: Optional ambient sound support (placeholder)
- **Full-Screen Experience**: Immersive text display with smooth transitions

## Setup

### Prerequisites
- Node.js 18+
- Supabase account

### Supabase Configuration

1. Create a new Supabase project at https://supabase.com
2. Go to Settings > API to get your project URL and anon key
3. Copy `client/.env.local.example` to `client/.env.local` and fill in your Supabase credentials:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Enable Email Magic Links in Supabase

1. Go to your Supabase project dashboard
2. Navigate to Authentication > Settings
3. Scroll down to "Auth Providers" section
4. Ensure "Email" is enabled
5. Under "Email Auth Settings":
   - Enable "Enable email confirmations" if you want email verification
   - Set "Site URL" to `http://localhost:5173` for development
   - Add `http://localhost:5173/**` to "Redirect URLs"
6. Configure email templates under Authentication > Email Templates if needed
7. For production, update the Site URL and Redirect URLs to your production domain

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run start
```

The application will be available at http://localhost:5173

## Authentication

The app uses Supabase magic link authentication. Users enter their email address and receive a magic link to sign in - no passwords required.

## Development

- Frontend: React + Vite running on port 5173
- Backend: Express.js running on port 3000
- Database: Supabase (PostgreSQL)