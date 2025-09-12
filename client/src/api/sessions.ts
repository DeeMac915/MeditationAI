import api from './api';

// Description: Get session details by ID
// Endpoint: GET /api/sessions/:id
// Request: {}
// Response: { session: { id: string, title: string, description: string, duration: number, goal?: string, voice?: string, tone?: string, background?: string, script?: string, audio_url?: string } }
export const getSessionDetails = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock different sessions based on ID
      const mockSessions = {
        'session-1': {
          id: 'session-1',
          title: 'Morning Focus Meditation',
          description: 'Start your day with clarity and intention',
          duration: 10,
          goal: 'focus',
          voice: 'female',
          tone: 'confident',
          background: 'focus-binaural-40hz',
          script: 'Welcome to your morning focus meditation. Find a comfortable seated position and close your eyes. Take a deep breath in through your nose... and slowly exhale through your mouth. Let\'s begin this journey of mindfulness and focus together.',
          audio_url: '/api/audio/morning-focus.mp3'
        },
        'session-2': {
          id: 'session-2',
          title: 'Evening Relaxation',
          description: 'Unwind and release the stress of the day',
          duration: 15,
          goal: 'anxiety',
          voice: 'male',
          tone: 'soothing',
          background: 'nature-ocean',
          script: 'Welcome to your evening relaxation session. Allow yourself to settle into this moment of peace. Take a deep breath and feel your body beginning to relax...',
          audio_url: null // No audio URL to test generation button
        },
        'guest-1': {
          id: 'guest-1',
          title: 'Quick Morning Focus',
          description: 'A brief meditation to center your mind',
          duration: 5,
          goal: 'focus',
          voice: 'female',
          tone: 'uplifting',
          background: 'healing-432hz',
          script: 'Good morning. Let\'s take a few minutes to focus your mind for the day ahead...',
          audio_url: null // No audio URL to test generation button
        },
        'guest-2': {
          id: 'guest-2',
          title: 'Evening Wind Down',
          description: 'Gentle relaxation for better sleep',
          duration: 12,
          goal: 'sleep',
          voice: 'male',
          tone: 'soothing',
          background: 'nature-rain',
          script: 'As the day comes to an end, allow yourself to transition into a state of deep relaxation...',
          audio_url: '/api/audio/evening-winddown.mp3'
        }
      };

      const session = mockSessions[id] || {
        id: id,
        title: 'Sample Meditation',
        description: 'A peaceful meditation session',
        duration: 10,
        script: 'Welcome to your meditation session. Find a comfortable position and begin to breathe deeply...',
        audio_url: null
      };

      resolve({ session });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/sessions/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Download session audio by ID
// Endpoint: GET /api/sessions/:id/download
// Request: {}
// Response: File download
export const downloadSessionAudio = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real implementation, this would trigger a file download
      const link = document.createElement('a');
      link.href = `/api/audio/meditation-${id}.mp3`;
      link.download = `meditation-${id}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      resolve({ success: true, message: 'Download started' });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const response = await api.get(`/api/sessions/${id}/download`, { responseType: 'blob' });
  //   const url = window.URL.createObjectURL(new Blob([response.data]));
  //   const link = document.createElement('a');
  //   link.href = url;
  //   link.setAttribute('download', `meditation-${id}.mp3`);
  //   document.body.appendChild(link);
  //   link.click();
  //   link.remove();
  //   return { success: true };
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};