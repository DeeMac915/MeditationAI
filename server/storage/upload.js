import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function uploadAudio(audioBuffer, guestId, userId, meditationId) {
  console.log('Storage: Uploading audio for meditation:', meditationId);
  
  const pathPrefix = guestId || userId || 'anonymous';
  const filePath = `meditations/${pathPrefix}/${meditationId}.mp3`;
  
  const { data, error } = await supabase.storage
    .from('meditations')
    .upload(filePath, audioBuffer, {
      contentType: 'audio/mpeg',
      upsert: true
    });
  
  if (error) {
    console.error('Storage upload error:', error);
    throw new Error('Failed to upload audio: ' + error.message);
  }
  
  // Get public URL
  const { data: urlData } = supabase.storage
    .from('meditations')
    .getPublicUrl(filePath);
  
  console.log('Storage: Audio uploaded to:', urlData.publicUrl);
  return urlData.publicUrl;
}