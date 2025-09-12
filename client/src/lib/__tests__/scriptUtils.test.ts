import { segmentScript, slowEntireScript, validateScriptMarkers } from '../scriptUtils';

describe('scriptUtils', () => {
  describe('segmentScript', () => {
    it('should handle empty or invalid input', () => {
      expect(segmentScript('')).toEqual([]);
      expect(segmentScript(null as any)).toEqual([]);
      expect(segmentScript(undefined as any)).toEqual([]);
    });

    it('should segment text without markers', () => {
      const script = 'Welcome to your meditation session.';
      const result = segmentScript(script);
      
      expect(result).toEqual([
        {
          type: 'text',
          content: 'Welcome to your meditation session.'
        }
      ]);
    });

    it('should segment text with pause markers', () => {
      const script = 'Welcome to your meditation. [PAUSE_2S] Take a deep breath.';
      const result = segmentScript(script);
      
      expect(result).toEqual([
        {
          type: 'text',
          content: 'Welcome to your meditation.'
        },
        {
          type: 'pause',
          content: '[PAUSE_2S]',
          duration: 2
        },
        {
          type: 'text',
          content: 'Take a deep breath.'
        }
      ]);
    });

    it('should segment text with breath markers', () => {
      const script = 'Now breathe in [BREATH_IN_4] hold [BREATH_HOLD_4] and out [BREATH_OUT_6].';
      const result = segmentScript(script);
      
      expect(result).toEqual([
        {
          type: 'text',
          content: 'Now breathe in'
        },
        {
          type: 'breath_in',
          content: '[BREATH_IN_4]',
          duration: 4
        },
        {
          type: 'text',
          content: 'hold'
        },
        {
          type: 'breath_hold',
          content: '[BREATH_HOLD_4]',
          duration: 4
        },
        {
          type: 'text',
          content: 'and out'
        },
        {
          type: 'breath_out',
          content: '[BREATH_OUT_6]',
          duration: 6
        },
        {
          type: 'text',
          content: '.'
        }
      ]);
    });

    it('should handle mixed markers', () => {
      const script = 'Welcome. [PAUSE_2S] Breathe in [BREATH_IN_4] and relax.';
      const result = segmentScript(script);
      
      expect(result).toHaveLength(5);
      expect(result[1].type).toBe('pause');
      expect(result[3].type).toBe('breath_in');
    });
  });

  describe('slowEntireScript', () => {
    it('should handle empty input', () => {
      expect(slowEntireScript('')).toBe('');
      expect(slowEntireScript(null as any)).toBe(null);
    });

    it('should add pauses after sentences without existing pauses', () => {
      const script = 'Welcome to meditation. Take a deep breath. Relax completely.';
      const result = slowEntireScript(script);
      
      expect(result).toContain('[PAUSE_2S]');
      expect(result.split('[PAUSE_2S]')).toHaveLength(3); // 2 pauses added
    });

    it('should not add pauses where they already exist', () => {
      const script = 'Welcome. [PAUSE_4S] Take a breath. Already has pause.';
      const result = slowEntireScript(script);
      
      // Should not add pause after first sentence since it already has one
      expect(result).toMatch(/Welcome\. \[PAUSE_4S\]/);
      // Should add pause after second sentence
      expect(result).toMatch(/breath\. \[PAUSE_2S\]/);
    });

    it('should handle different punctuation marks', () => {
      const script = 'Question? Exclamation! Statement.';
      const result = slowEntireScript(script);
      
      expect(result.split('[PAUSE_2S]')).toHaveLength(3);
    });
  });

  describe('validateScriptMarkers', () => {
    it('should return no errors for valid markers', () => {
      const script = 'Text [PAUSE_2S] more text [BREATH_IN_4] [BREATH_HOLD_4] [BREATH_OUT_6]';
      const errors = validateScriptMarkers(script);
      
      expect(errors).toEqual([]);
    });

    it('should detect invalid pause markers', () => {
      const script = 'Text [PAUSE_] [PAUSE_ABC] [PAUSE_2X]';
      const errors = validateScriptMarkers(script);
      
      expect(errors).toHaveLength(3);
      expect(errors[0]).toContain('Invalid pause marker');
    });

    it('should detect invalid breath markers', () => {
      const script = 'Text [BREATH_] [BREATH_INVALID_4] [BREATH_IN_]';
      const errors = validateScriptMarkers(script);
      
      expect(errors).toHaveLength(3);
      expect(errors[0]).toContain('Invalid breath marker');
    });

    it('should detect unknown markers', () => {
      const script = 'Text [UNKNOWN_MARKER] [CUSTOM_TAG]';
      const errors = validateScriptMarkers(script);
      
      expect(errors).toHaveLength(2);
      expect(errors[0]).toContain('Unknown marker');
    });
  });
});