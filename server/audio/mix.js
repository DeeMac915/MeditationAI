import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import fs from 'fs';
import path from 'path';

export async function mixAudio(ttsSegments, backgroundName = 'healing-432hz') {
  console.log('Audio mixer: Starting with', ttsSegments.length, 'segments');
  
  const ffmpeg = new FFmpeg();
  await ffmpeg.load();
  
  try {
    // Write TTS segments to FFmpeg filesystem
    const segmentFiles = [];
    for (let i = 0; i < ttsSegments.length; i++) {
      const segment = ttsSegments[i];
      if (segment.type === 'tts' && segment.audioData) {
        const filename = `segment_${i}.mp3`;
        await ffmpeg.writeFile(filename, segment.audioData);
        segmentFiles.push(filename);
      } else if (segment.type === 'silence') {
        // Generate silence
        const filename = `silence_${i}.mp3`;
        const duration = segment.ms / 1000;
        await ffmpeg.exec([
          '-f', 'lavfi',
          '-i', `anullsrc=duration=${duration}:sample_rate=44100`,
          '-c:a', 'mp3',
          filename
        ]);
        segmentFiles.push(filename);
      }
    }
    
    // Create concat file
    const concatContent = segmentFiles.map(f => `file '${f}'`).join('\n');
    await ffmpeg.writeFile('concat.txt', concatContent);
    
    // Concatenate all segments
    await ffmpeg.exec([
      '-f', 'concat',
      '-safe', '0',
      '-i', 'concat.txt',
      '-c', 'copy',
      'speech.mp3'
    ]);
    
    // Generate background tone (432Hz sine wave)
    await ffmpeg.exec([
      '-f', 'lavfi',
      '-i', 'sine=frequency=432:duration=600',
      '-c:a', 'mp3',
      '-b:a', '128k',
      'background.mp3'
    ]);
    
    // Mix speech and background
    await ffmpeg.exec([
      '-i', 'speech.mp3',
      '-i', 'background.mp3',
      '-filter_complex', '[0]loudnorm=I=-16[speech];[1]volume=-28dB[bg];[speech][bg]amix=inputs=2:duration=first',
      '-c:a', 'mp3',
      '-b:a', '128k',
      'final.mp3'
    ]);
    
    // Read final output
    const outputData = await ffmpeg.readFile('final.mp3');
    console.log('Audio mixer: Generated final audio with size:', outputData.length);
    
    return outputData;
    
  } catch (error) {
    console.error('Audio mixing error:', error);
    throw new Error('Audio mixing failed: ' + error.message);
  }
}