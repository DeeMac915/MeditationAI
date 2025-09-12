import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { getBackgroundOptions, BackgroundOption } from '@/api/meditations';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';

interface BackgroundSelectionProps {
  selectedBackground?: string;
  onBackgroundChange: (background: string) => void;
}

export function BackgroundSelection({ selectedBackground, onBackgroundChange }: BackgroundSelectionProps) {
  const { toast } = useToast();
  const [backgrounds, setBackgrounds] = useState<BackgroundOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingPreview, setPlayingPreview] = useState<string | null>(null);
  const [volume, setVolume] = useState([70]);

  useEffect(() => {
    const fetchBackgrounds = async () => {
      try {
        console.log('Fetching background options');
        const response = await getBackgroundOptions();
        setBackgrounds(response.backgrounds);
      } catch (error: any) {
        console.error('Error fetching backgrounds:', error);
        toast({
          title: "Error",
          description: "Failed to load background options",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBackgrounds();
  }, [toast]);

  const handleBackgroundSelect = (backgroundId: string) => {
    console.log('Selected background:', backgroundId);
    onBackgroundChange(backgroundId);
  };

  const handlePreviewPlay = (backgroundId: string) => {
    console.log('Playing background preview:', backgroundId);
    // In a real app, this would play the audio preview
    setPlayingPreview(backgroundId);

    // Simulate audio playback
    setTimeout(() => {
      setPlayingPreview(null);
    }, 5000);

    toast({
      title: "Playing Preview",
      description: "Background audio preview is playing",
    });
  };

  const getBackgroundIcon = (type: string) => {
    switch (type) {
      case 'frequency':
        return '〰️';
      case 'binaural':
        return '🧠';
      case 'isochronic':
        return '⚡';
      case 'nature':
        return '🌿';
      default:
        return '🎵';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <p className="text-muted-foreground">
        Choose sounds that will enhance your meditation journey
      </p>

      {/* Volume Control */}
      <div className="bg-muted/30 rounded-lg p-4">
        <div className="flex items-center gap-4">
          <VolumeX className="h-4 w-4 text-muted-foreground" />
          <Slider
            value={volume}
            onValueChange={setVolume}
            max={100}
            step={1}
            className="flex-1"
          />
          <Volume2 className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground w-12">
            {volume[0]}%
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Background audio volume level
        </p>
      </div>

      {/* Background Options */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-muted rounded w-20"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {backgrounds.map((background, index) => (
            <motion.div
              key={background.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card
                className={cn(
                  "cursor-pointer transition-all duration-200 hover:shadow-md group",
                  selectedBackground === background.id
                    ? "border-primary bg-primary/5 shadow-md"
                    : "hover:border-primary/50"
                )}
                onClick={() => handleBackgroundSelect(background.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">
                        {getBackgroundIcon(background.type)}
                      </div>
                      <div>
                        <CardTitle className="text-base mb-1">
                          {background.name}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {background.description}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePreviewPlay(background.id);
                    }}
                    disabled={playingPreview === background.id}
                    className="focus-ring"
                  >
                    {playingPreview === background.id ? (
                      <>
                        <Pause className="mr-2 h-4 w-4" />
                        Playing...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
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

      {!selectedBackground && (
        <p className="text-sm text-destructive">
          Please select a background to continue
        </p>
      )}
    </motion.div>
  );
}