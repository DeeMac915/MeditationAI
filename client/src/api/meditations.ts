import api from './api';

export interface MeditationListItem {
  id: string;
  title?: string;
  updated_at?: string;
  audio_url?: string;
}

// Voice options
export const VOICE_OPTIONS = [
  { id: 'male', label: 'Male Voice', elevenlabs_id: 'pNInz6obpgDQGcFmaJgB' },
  { id: 'female', label: 'Female Voice', elevenlabs_id: 'Xb7hH8MSUJpSbSDYk0k2' }
];

// Background options
export const BACKGROUND_OPTIONS = [
  { id: 'healing-432hz', label: 'Healing 432Hz', description: 'Healing frequency tones' },
  { id: 'focus-binaural-40hz', label: 'Focus Binaural 40Hz', description: 'Gamma waves for focus' },
  { id: 'energising-10hz', label: 'Energising 10Hz Isochronic', description: 'Alpha waves for energy' },
  { id: 'nature-rain', label: 'Nature Rain', description: 'Gentle rainfall sounds' },
  { id: 'nature-ocean', label: 'Nature Ocean', description: 'Calming ocean waves' }
];

// Description: Get voice options for meditation creation
// Endpoint: GET /api/voice-options
// Request: {}
// Response: { voices: Array<{ id: string, label: string, elevenlabs_id: string }> }
export const getVoiceOptions = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        voices: VOICE_OPTIONS
      });
    }, 200);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/voice-options');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get background options for meditation creation
// Endpoint: GET /api/background-options
// Request: {}
// Response: { backgrounds: Array<{ id: string, label: string, description: string }> }
export const getBackgroundOptions = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        backgrounds: BACKGROUND_OPTIONS
      });
    }, 200);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/background-options');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get user's completed meditations
// Endpoint: GET /api/meditations/user
// Request: {}
// Response: { meditations: Array<{ _id: string, title: string, goal: string, duration_minutes: number, tone: string, voice: string, background: string, audio_url?: string, createdAt: string, updatedAt: string }> }
export const getUserMeditations = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        meditations: [
          {
            _id: 'meditation1',
            title: 'Morning Focus Session',
            goal: 'focus',
            duration_minutes: 10,
            tone: 'confident',
            voice: 'female',
            background: 'focus-binaural-40hz',
            audio_url: '/api/audio/meditation-1.mp3',
            createdAt: '2024-01-15T08:00:00Z',
            updatedAt: '2024-01-15T08:30:00Z'
          },
          {
            _id: 'meditation2',
            title: 'Evening Relaxation',
            goal: 'anxiety',
            duration_minutes: 15,
            tone: 'soothing',
            voice: 'male',
            background: 'nature-ocean',
            createdAt: '2024-01-14T20:00:00Z',
            updatedAt: '2024-01-14T20:15:00Z'
          },
          {
            _id: 'meditation3',
            title: 'Sleep Preparation',
            goal: 'sleep',
            duration_minutes: 20,
            tone: 'soothing',
            voice: 'female',
            background: 'healing-432hz',
            createdAt: '2024-01-13T22:00:00Z',
            updatedAt: '2024-01-13T22:10:00Z'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/meditations/user');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get meditation drafts for current user
// Endpoint: GET /api/meditations/drafts
// Request: {}
// Response: { drafts: Array<{ _id: string, title: string, goal: string, duration_minutes: number, tone: string, voice: string, background: string, createdAt: string, updatedAt: string }> }
export const getMeditationDrafts = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        drafts: [
          {
            _id: 'draft1',
            title: 'Morning Focus Session',
            goal: 'focus',
            duration_minutes: 10,
            tone: 'confident',
            voice: 'female',
            background: 'focus-binaural-40hz',
            createdAt: '2024-01-15T08:00:00Z',
            updatedAt: '2024-01-15T08:30:00Z'
          },
          {
            _id: 'draft2',
            title: 'Evening Relaxation',
            goal: 'anxiety',
            duration_minutes: 15,
            tone: 'soothing',
            voice: 'male',
            background: 'nature-ocean',
            createdAt: '2024-01-14T20:00:00Z',
            updatedAt: '2024-01-14T20:15:00Z'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/meditations/drafts');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new meditation draft
// Endpoint: POST /api/meditations/drafts
// Request: { title?: string, goal: string, duration_minutes: number, tone: string, voice: string, background: string }
// Response: { draft: { _id: string, title: string, goal: string, duration_minutes: number, tone: string, voice: string, background: string, createdAt: string, updatedAt: string } }
export const createMeditationDraft = (data) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        draft: {
          _id: 'new-draft-' + Date.now(),
          title: data.title || 'Untitled Meditation',
          goal: data.goal,
          duration_minutes: data.duration_minutes,
          tone: data.tone,
          voice: data.voice,
          background: data.background,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/meditations/drafts', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update a meditation draft
// Endpoint: PUT /api/meditations/drafts/:id
// Request: { title?: string, goal?: string, duration_minutes?: number, tone?: string, voice?: string, background?: string }
// Response: { draft: { _id: string, title: string, goal: string, duration_minutes: number, tone: string, voice: string, background: string, createdAt: string, updatedAt: string } }
export const updateMeditationDraft = (id, data) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        draft: {
          _id: id,
          title: data.title || 'Updated Meditation',
          goal: data.goal || 'focus',
          duration_minutes: data.duration_minutes || 10,
          tone: data.tone || 'soothing',
          voice: data.voice || 'female',
          background: data.background || 'nature-ocean',
          createdAt: '2024-01-15T08:00:00Z',
          updatedAt: new Date().toISOString()
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/meditations/drafts/${id}`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Delete a meditation draft
// Endpoint: DELETE /api/meditations/drafts/:id
// Request: {}
// Response: { success: boolean, message: string }
export const deleteMeditationDraft = (id) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Draft deleted successfully'
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.delete(`/api/meditations/drafts/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Generate complete meditation (script + audio)
// Endpoint: POST /api/meditations/generate
// Request: { goal: string, duration_minutes: number, tone: string, voice: string, background: string }
// Response: { meditation: { _id: string, script: string, audioUrl: string, duration: number } }
export const generateMeditation = (data) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        meditation: {
          _id: 'meditation-' + Date.now(),
          script: "Welcome to your personalized meditation session. Find a comfortable position and close your eyes. Take a deep breath in... and slowly exhale. Let's begin this journey of mindfulness together.",
          audioUrl: '/api/audio/meditation-sample.mp3',
          duration: data.duration_minutes * 60, // Convert minutes to seconds
          createdAt: new Date().toISOString()
        }
      });
    }, 3000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/meditations/generate', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Generate meditation script from draft
// Endpoint: POST /api/meditations/drafts/:id/generate-script
// Request: {}
// Response: { script: string, wordCount: number }
export const generateMeditationScript = (draftId) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        script: "Welcome to your personalized meditation session. Find a comfortable position and close your eyes. Take a deep breath in... and slowly exhale. Let's begin this journey of mindfulness together.",
        wordCount: 32
      });
    }, 2000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/meditations/drafts/${draftId}/generate-script`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Save meditation script to draft
// Endpoint: PUT /api/meditations/drafts/:id/script
// Request: { script: string }
// Response: { success: boolean, message: string, draft: object }
export const saveMeditationScript = (draftId, script) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Script saved successfully',
        draft: {
          _id: draftId,
          script: script,
          updatedAt: new Date().toISOString()
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/meditations/drafts/${draftId}/script`, { script });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Generate audio from meditation script
// Endpoint: POST /api/meditations/drafts/:id/generate-audio
// Request: {}
// Response: { audioUrl: string, duration: number }
export const generateMeditationAudio = (draftId) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        audioUrl: '/api/audio/meditation-sample.mp3',
        duration: 600 // 10 minutes in seconds
      });
    }, 5000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/meditations/drafts/${draftId}/generate-audio`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: List guest meditations (for users without accounts)
// Endpoint: GET /api/meditations/guest
// Request: { limit?: number }
// Response: Array<{ id: string, title?: string, updated_at?: string }>
export const listGuestMeditations = (limit = 10): Promise<MeditationListItem[]> => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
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
      ].slice(0, limit));
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.get(`/api/meditations/guest?limit=${limit}`);
  //   return response.data;
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

export async function renderMeditationAudio(meditationId: string): Promise<{ audioUrl: string }> {
  console.log('renderMeditationAudio: Starting audio render for meditation:', meditationId);
  
  try {
    const res = await fetch('/api/render-audio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ meditationId }),
    });
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error('renderMeditationAudio: API error:', res.status, errorData);
      throw new Error(errorData.error || errorData.message || 'Audio rendering failed');
    }
    
    const result = await res.json();
    console.log('renderMeditationAudio: Audio render completed successfully:', result.audioUrl);
    return result;
  } catch (error) {
    console.error('renderMeditationAudio: Error during audio rendering:', error);
    throw new Error(error?.response?.data?.error || error.message || 'Failed to render meditation audio');
  }
}