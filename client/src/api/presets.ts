import api from './api';

// Description: Get all meditation presets
// Endpoint: GET /api/presets
// Request: {}
// Response: { presets: Array<{ _id: string, title: string, duration: number, category: string, description: string, audio_url: string | null, created_at: string }> }
export const getPresets = async () => {
  console.log('API: Fetching all presets');
  // Mocking the response with sample data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        presets: [
          {
            _id: '1',
            title: 'Morning Mindfulness',
            duration: 10,
            category: 'mindfulness',
            description: 'Start your day with peaceful awareness',
            audio_url: 'https://example.com/audio/morning-mindfulness.mp3',
            created_at: '2024-01-15T08:00:00Z'
          },
          {
            _id: '2',
            title: 'Stress Relief',
            duration: 15,
            category: 'stress',
            description: 'Release tension and find calm',
            audio_url: null,
            created_at: '2024-01-14T10:30:00Z'
          },
          {
            _id: '3',
            title: 'Deep Sleep',
            duration: 20,
            category: 'sleep',
            description: 'Drift into peaceful slumber',
            audio_url: 'https://example.com/audio/deep-sleep.mp3',
            created_at: '2024-01-13T21:00:00Z'
          },
          {
            _id: '4',
            title: 'Focus Boost',
            duration: 12,
            category: 'focus',
            description: 'Enhance concentration and clarity',
            audio_url: 'https://example.com/audio/focus-boost.mp3',
            created_at: '2024-01-12T14:15:00Z'
          },
          {
            _id: '5',
            title: 'Anxiety Relief',
            duration: 18,
            category: 'anxiety',
            description: 'Find peace in moments of worry',
            audio_url: null,
            created_at: '2024-01-11T16:45:00Z'
          },
          {
            _id: '6',
            title: 'Self-Confidence',
            duration: 14,
            category: 'confidence',
            description: 'Build inner strength and self-worth',
            audio_url: 'https://example.com/audio/self-confidence.mp3',
            created_at: '2024-01-10T09:20:00Z'
          }
        ]
      });
    }, 800);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/presets');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get affirmations by category
// Endpoint: GET /api/affirmations?category={category}
// Request: { category: string }
// Response: { affirmations: Array<{ _id: string, text: string, category: string }> }
export const getAffirmationsByCategory = async (category: string) => {
  console.log('API: Fetching affirmations for category:', category);
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        affirmations: [
          {
            _id: '1',
            text: 'I am worthy of love and respect',
            category: category
          },
          {
            _id: '2',
            text: 'I trust in my ability to overcome challenges',
            category: category
          },
          {
            _id: '3',
            text: 'I am grateful for this moment',
            category: category
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/affirmations?category=${category}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};