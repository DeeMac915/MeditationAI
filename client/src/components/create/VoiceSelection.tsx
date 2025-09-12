import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getVoiceOptions, VoiceOption } from '@/api/meditations';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';

const tones = [
  {
    id: 'soothing',
    name: 'Soothing',
    description: 'Gentle and calming, perfect for relaxation',
    icon: '🌊'
  },
  {
    id: 'compassionate',
    name: 'Compassionate',
    description: 'Warm and understanding, ideal for healing',
    icon: '💝'
  },
  {
    id: 'confident',
    name: 'Confident',
    description: 'Strong and assured, great for empowerment',
    icon: '⛰️'
  },
  {
    id: 'uplifting',
    name: 'Uplifting',
    description: 'Energising and positive, perfect for motivation',
    icon: '🌅'
  }
];

interface VoiceSelectionProps {
  selectedVoice?: 'male' | 'female';
  selectedTone?: 'soothing' | 'compassionate' | 'confident' | 'uplifting';
  onVoiceChange: (voice: 'male' | 'female') => void;
  onToneChange: (tone: 'soothing' | 'compassionate' | 'confident' | 'uplifting') => void;
}

export function VoiceSelection({ 
  selectedVoice, 
  selectedTone, 
  onVoiceChange, 
  onToneChange 
}: VoiceSelectionProps) {
  const { toast } = useToast();
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingPreview, setPlayingPreview] = useState<string | null>(null);

  useEffect(() => {
    const fetchVoices = async () => {
      try {
        console.log('Fetching voice options');
        const response = await getVoiceOptions();
        setVoices(response.voices);
      } catch (error: any) {
        console.error('Error fetching voices:', error);
        toast({
          title: "Error",
          description: "Failed to load voice options",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchVoices();
  }, [toast]);

  const handleToneSelect = (toneId: 'soothing' | 'compassionate' | 'confident' | 'uplifting') => {
    console.log('Selected tone:', toneId);
    onToneChange(toneId);
  };

  const handleVoiceSelect = (voiceType: 'male' | 'female') => {
    console.log('Selected voice:', voiceType);
    onVoiceChange(voiceType);
  };

  const handlePreviewPlay = (voiceId: string) => {
    console.log('Playing voice preview:', voiceId);
    // In a real app, this would play the audio preview
    setPlayingPreview(voiceId);
    
    // Simulate audio playback
    setTimeout(() => {
      setPlayingPreview(null);
    }, 3000);

    toast({
      title: "Playing Preview",
      description: "Voice preview is playing",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <p className="text-muted-foreground">
        Your guide's voice and tone will shape your meditation experience
      </p>

      {/* Tone Selection */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Choose Your Tone
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tones.map((tone, index) => (
            <motion.button
              key={tone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onClick={() => handleToneSelect(tone.id as any)}
              className={cn(
                "p-4 rounded-xl border-2 text-left transition-all duration-200 focus-ring",
                selectedTone === tone.id
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">{tone.icon}</div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {tone.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {tone.description}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Voice Selection */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Choose Your Voice
        </h3>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-8 bg-muted rounded w-20"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {voices.map((voice, index) => (
              <motion.div
                key={voice.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card
                  className={cn(
                    "cursor-pointer transition-all duration-200 hover:shadow-md",
                    selectedVoice === voice.type
                      ? "border-primary bg-primary/5 shadow-md"
                      : "hover:border-primary/50"
                  )}
                  onClick={() => handleVoiceSelect(voice.type)}
                  data-testid={`voice-${voice.type}`}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{voice.name}</span>
                      <span className="text-sm font-normal text-muted-foreground capitalize">
                        {voice.type}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePreviewPlay(voice.id);
                      }}
                      disabled={playingPreview === voice.id}
                      className="focus-ring"
                    >
                      {playingPreview === voice.id ? (
                        <>
                          <Pause className="mr-2 h-4 w-4" />
                          Playing...
                        </>
                      ) : (
                        <>
                          <Volume2 className="mr-2 h-4 w-4" />
                          Preview
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {(!selectedTone || !selectedVoice) && (
        <p className="text-sm text-destructive">
          Please select both a tone and voice to continue
        </p>
      )}
    </motion.div>
  );
}