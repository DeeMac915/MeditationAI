export interface ScriptSegment {
  type: 'text' | 'pause' | 'breath_in' | 'breath_hold' | 'breath_out';
  content: string;
  duration?: number;
}

/**
 * Segments a meditation script into processable parts for audio generation
 * @param script - The raw script text with markers
 * @returns Array of script segments
 */
export function segmentScript(script: string): ScriptSegment[] {
  if (!script || typeof script !== 'string') {
    return [];
  }

  const segments: ScriptSegment[] = [];
  
  // Split by markers while preserving them
  const parts = script.split(/(\[(?:PAUSE_\d+S?|BREATH_(?:IN|HOLD|OUT)_\d+)\])/);
  
  for (const part of parts) {
    if (!part.trim()) continue;
    
    // Check if it's a marker
    const pauseMatch = part.match(/\[PAUSE_(\d+)S?\]/);
    const breathMatch = part.match(/\[BREATH_(IN|HOLD|OUT)_(\d+)\]/);
    
    if (pauseMatch) {
      segments.push({
        type: 'pause',
        content: part,
        duration: parseInt(pauseMatch[1])
      });
    } else if (breathMatch) {
      const breathType = breathMatch[1].toLowerCase() as 'in' | 'hold' | 'out';
      segments.push({
        type: `breath_${breathType}` as 'breath_in' | 'breath_hold' | 'breath_out',
        content: part,
        duration: parseInt(breathMatch[2])
      });
    } else {
      // Regular text content
      const textContent = part.trim();
      if (textContent) {
        segments.push({
          type: 'text',
          content: textContent
        });
      }
    }
  }
  
  return segments;
}

/**
 * Adds pause markers at the end of sentences if missing
 * @param script - The script text
 * @returns Script with pause markers added
 */
export function slowEntireScript(script: string): string {
  if (!script) return script;
  
  // Split into sentences and add pauses where missing
  return script
    .split(/([.!?]+)/)
    .map((part, index, array) => {
      // If this is a sentence ending punctuation
      if (/[.!?]+/.test(part) && index < array.length - 1) {
        const nextPart = array[index + 1] || '';
        // If next part doesn't start with a pause marker, add one
        if (!nextPart.trim().startsWith('[PAUSE_')) {
          return part + ' [PAUSE_2S]';
        }
      }
      return part;
    })
    .join('');
}

/**
 * Inserts text at cursor position in a textarea
 * @param textarea - The textarea element
 * @param textToInsert - Text to insert
 */
export function insertAtCursor(textarea: HTMLTextAreaElement, textToInsert: string): void {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const value = textarea.value;
  
  const newValue = value.substring(0, start) + textToInsert + value.substring(end);
  textarea.value = newValue;
  
  // Set cursor position after inserted text
  const newCursorPos = start + textToInsert.length;
  textarea.setSelectionRange(newCursorPos, newCursorPos);
  
  // Trigger change event
  const event = new Event('input', { bubbles: true });
  textarea.dispatchEvent(event);
}

/**
 * Validates script markers
 * @param script - The script to validate
 * @returns Array of validation errors
 */
export function validateScriptMarkers(script: string): string[] {
  const errors: string[] = [];
  
  // Find all markers
  const markers = script.match(/\[([^\]]+)\]/g) || [];
  
  for (const marker of markers) {
    const content = marker.slice(1, -1); // Remove brackets
    
    // Validate pause markers
    if (content.startsWith('PAUSE_')) {
      const match = content.match(/^PAUSE_(\d+)S?$/);
      if (!match) {
        errors.push(`Invalid pause marker: ${marker}`);
      }
    }
    // Validate breath markers
    else if (content.startsWith('BREATH_')) {
      const match = content.match(/^BREATH_(IN|HOLD|OUT)_(\d+)$/);
      if (!match) {
        errors.push(`Invalid breath marker: ${marker}`);
      }
    }
    // Unknown marker
    else {
      errors.push(`Unknown marker: ${marker}`);
    }
  }
  
  return errors;
}