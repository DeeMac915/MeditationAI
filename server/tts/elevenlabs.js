import fetch from 'node-fetch';

const VOICE_IDS = {
  male_default: 'pNInz6obpgDQGcFmaJgB',
  female_default: 'Xb7hH8MSUJpSbSDYk0k2'
};

export async function synthesize(text, voiceId = 'female_default') {
  console.log('ElevenLabs: Synthesizing text with length:', text.length);
  
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    throw new Error('ELEVENLABS_API_KEY not configured');
  }
  
  const actualVoiceId = VOICE_IDS[voiceId] || voiceId;
  
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${actualVoiceId}`, {
    method: 'POST',
    headers: {
      'Accept': 'audio/mpeg',
      'Content-Type': 'application/json',
      'xi-api-key': apiKey
    },
    body: JSON.stringify({
      text: text,
      model_id: 'eleven_monolingual_v1',
      voice_settings: {
        stability: 0.4,
        similarity_boost: 0.2,
        style: 0.2,
        use_speaker_boost: true
      }
    })
  });
  
  if (!response.ok) {
    const error = await response.text();
    console.error('ElevenLabs API error:', error);
    throw new Error(`ElevenLabs API error: ${response.status}`);
  }
  
  const audioBuffer = await response.arrayBuffer();
  console.log('ElevenLabs: Generated audio with size:', audioBuffer.byteLength);
  
  return new Uint8Array(audioBuffer);
}