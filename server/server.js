import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import sendEmailRouter from './routes/sendEmail.js';
import sendSmsRouter from './routes/sendSms.js';
import { segmentScript } from './utils/segmentScript.js';
import { synthesize } from './tts/elevenlabs.js';
import { mixAudio } from './audio/mix.js';
import { uploadAudio } from './storage/upload.js';

console.log('=== SERVER STARTUP BEGINNING ===');

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration - use ALLOWED_ORIGIN or default to localhost for development
const corsOrigin = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';
console.log('CORS Origin:', corsOrigin);

app.use(cors({
  origin: corsOrigin,
  credentials: true
}));

// Middleware
console.log('server.js: Setting up middleware...');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
console.log('server.js: Middleware configured');

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`server.js: ${req.method} ${req.url} - Body:`, JSON.stringify(req.body, null, 2));
  next();
});

// Environment variables check
console.log('Environment check:');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('PORT:', process.env.PORT);
console.log('ALLOWED_ORIGIN:', process.env.ALLOWED_ORIGIN || 'Not set (using localhost default)');
console.log('SUPABASE_URL:', process.env.SUPABASE_URL ? 'Present' : 'Missing');
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Present' : 'Missing');
console.log('ELEVENLABS_API_KEY:', process.env.ELEVENLABS_API_KEY ? 'Present' : 'Missing');
console.log('RESEND_API_KEY:', process.env.RESEND_API_KEY ? 'Present' : 'Missing');
console.log('EMAIL_FROM:', process.env.EMAIL_FROM || 'onboarding@resend.dev');

// Initialize Supabase
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false }
});

console.log('Supabase client initialized');

// Utility functions
function getOrSetGuestId(req, res) {
  let guestId = req.cookies?.guestId;
  if (!guestId) {
    guestId = crypto.randomUUID();
    res.cookie('guestId', guestId, {
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });
    console.log('Generated new guestId:', guestId);
  }
  return guestId;
}

// Routes
app.get('/healthz', (_req, res) => res.status(200).send('ok'));

app.get('/', (req, res) => {
  console.log('Health check route hit');
  res.json({ message: 'MeditateAI Server is running', timestamp: new Date().toISOString() });
});

app.get('/api/test', (req, res) => {
  console.log('Test route hit');
  res.json({
    message: 'Server is working',
    env: {
      nodeEnv: process.env.NODE_ENV,
      port: process.env.PORT,
      hasSupabaseUrl: !!supabaseUrl,
      hasSupabaseKey: !!supabaseServiceKey,
      hasResendKey: !!process.env.RESEND_API_KEY,
      hasElevenLabsKey: !!process.env.ELEVENLABS_API_KEY
    }
  });
});

// Serve placeholder logo image
app.get('/image.png', (req, res) => {
  console.log('Logo image requested - serving placeholder');

  const svgLogo = `
    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#d97706"/>
      <text x="16" y="20" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">M</text>
    </svg>
  `;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(svgLogo);
});

// Guest meditations list endpoint
app.get('/api/guest/meditations/list', (req, res) => {
  console.log('Guest meditations list endpoint hit');
  res.json([
    {
      id: 'guest-1',
      title: 'Quick Morning Focus',
      updated_at: '2024-01-15T08:00:00Z'
    },
    {
      id: 'guest-2',
      title: 'Evening Wind Down',
      updated_at: '2024-01-14T20:00:00Z'
    },
    {
      id: 'guest-3',
      title: 'Stress Relief Session',
      updated_at: '2024-01-13T15:30:00Z'
    }
  ]);
});

// Generate script endpoint
app.post('/api/generate-script', (req, res) => {
  console.log('Generate script endpoint hit');
  const { meditationId } = req.body;

  if (!meditationId) {
    return res.status(400).json({ error: 'meditationId is required' });
  }

  // Mock script generation
  setTimeout(() => {
    res.json({
      script: "Welcome to your personalized meditation session. Find a comfortable position and close your eyes. [PAUSE_2S] Take a deep breath in... and slowly exhale. [PAUSE_4S] Let's begin this journey of mindfulness together.",
      wordCount: 32
    });
  }, 2000);
});

// Render audio endpoint - NEW IMPLEMENTATION
app.post('/api/render-audio', async (req, res) => {
  console.log('=== RENDER AUDIO REQUEST ===');
  const { meditationId } = req.body;

  if (!meditationId) {
    return res.status(400).json({ error: 'meditationId is required' });
  }

  try {
    const guestId = getOrSetGuestId(req, res);
    console.log('Processing audio render for meditation:', meditationId, 'guestId:', guestId);

    // Mock meditation data for now
    const mockMeditation = {
      id: meditationId,
      script: "Welcome to your personalized meditation session. Find a comfortable position and close your eyes. [PAUSE_2S] Take a deep breath in... and slowly exhale. [PAUSE_4S] Let's begin this journey of mindfulness together. [BREATH_IN_4] [BREATH_HOLD_4] [BREATH_OUT_6] Feel your body relaxing with each breath.",
      voice: 'female_default',
      background: 'healing-432hz',
      guest_id: guestId
    };

    if (!mockMeditation.script) {
      return res.status(400).json({ error: 'Script required for audio generation' });
    }

    // Step 1: Segment the script
    console.log('Step 1: Segmenting script');
    const segments = segmentScript(mockMeditation.script);

    // Step 2: Generate TTS for each text segment
    console.log('Step 2: Generating TTS for segments');
    const processedSegments = [];
    
    for (const segment of segments) {
      if (segment.type === 'tts') {
        try {
          const audioData = await synthesize(segment.text, mockMeditation.voice);
          processedSegments.push({
            ...segment,
            audioData: audioData
          });
        } catch (error) {
          console.error('TTS generation failed for segment:', segment.text, error);
          // Continue with other segments
          processedSegments.push({
            type: 'silence',
            ms: 1000 // Add short silence instead
          });
        }
      } else {
        processedSegments.push(segment);
      }
    }

    // Step 3: Mix audio with background
    console.log('Step 3: Mixing audio');
    const finalAudio = await mixAudio(processedSegments, mockMeditation.background);

    // Step 4: Upload to storage
    console.log('Step 4: Uploading to storage');
    const audioUrl = await uploadAudio(finalAudio, guestId, null, meditationId);

    // Step 5: Update meditation record (mocked for now)
    console.log('Step 5: Audio generation complete');

    res.json({ audioUrl });

  } catch (error) {
    console.error('Audio rendering failed:', error);
    res.status(500).json({ 
      error: 'Audio rendering failed', 
      message: error.message 
    });
  }
});

// Use email and SMS routers
console.log('server.js: Mounting email router...');
try {
  app.use(sendEmailRouter);
  console.log('server.js: Email router mounted successfully');
} catch (error) {
  console.error('server.js: Error mounting email router:', error);
}

console.log('server.js: Mounting SMS router...');
try {
  app.use(sendSmsRouter);
  console.log('server.js: SMS router mounted successfully');
} catch (error) {
  console.error('server.js: Error mounting SMS router:', error);
}

// 404 handler for debugging
app.use('*', (req, res) => {
  console.log(`server.js: 404 - Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ error: 'Route not found', method: req.method, url: req.originalUrl });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Global error handler caught:', err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Available routes:');
  console.log('  GET  /healthz - Health check for ALB/EB');
  console.log('  GET  / - Health check');
  console.log('  GET  /api/test - Test endpoint');
  console.log('  GET  /image.png - Meditatr logo');
  console.log('  GET  /api/guest/meditations/list - Guest meditations list');
  console.log('  POST /api/generate-script - Generate meditation script');
  console.log('  POST /api/render-audio - Render meditation audio (NEW)');
  console.log('  POST /api/send-email - Send meditation via email');
  console.log('  POST /api/send-sms - Send meditation via SMS');
  console.log('=== SERVER STARTUP COMPLETE ===');
});