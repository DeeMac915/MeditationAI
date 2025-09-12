export function segmentScript(script) {
  console.log('segmentScript: Processing script with length:', script.length);
  
  const segments = [];
  
  // Split script into sentences while preserving markers
  const parts = script.split(/([.!?]\s+|\[PAUSE_[24]S\]|\[BREATH_(?:IN|HOLD|OUT)_\d+\])/);
  
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    if (!part) continue;
    
    if (part.match(/\[PAUSE_2S\]/)) {
      segments.push({ type: 'silence', ms: 2000 });
    } else if (part.match(/\[PAUSE_4S\]/)) {
      segments.push({ type: 'silence', ms: 4000 });
    } else if (part.match(/\[BREATH_(?:IN|HOLD|OUT)_\d+\]/)) {
      // Breathing sequence - add 5 seconds of silence
      segments.push({ type: 'silence', ms: 5000 });
    } else if (part.match(/[.!?]\s*$/)) {
      // Sentence ending - add the text and a pause
      const prevPart = parts[i - 1];
      if (prevPart && prevPart.trim()) {
        segments.push({ type: 'tts', text: prevPart.trim() + part });
        segments.push({ type: 'silence', ms: 2000 });
      }
    } else if (part.length > 0 && !part.match(/[.!?]\s*$/)) {
      // Regular text without sentence ending
      segments.push({ type: 'tts', text: part });
    }
  }
  
  console.log('segmentScript: Generated', segments.length, 'segments');
  return segments;
}