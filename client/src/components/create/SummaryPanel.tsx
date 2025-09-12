import { motion } from 'framer-motion';
import { Sparkles, Clock, Mic, Music, FileText, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MeditationData } from '@/pages/Create';

interface SummaryPanelProps {
  meditationData: MeditationData;
  currentStep: number;
  canGenerate: boolean;
  isGenerating: boolean;
  onGenerate: () => void;
  onGenerateScript?: () => void;
  onGenerateAudio?: () => void;
  isGeneratingScript?: boolean;
  isGeneratingAudio?: boolean;
}

export function SummaryPanel({
  meditationData,
  currentStep,
  canGenerate,
  isGenerating,
  onGenerate,
  onGenerateScript,
  onGenerateAudio,
  isGeneratingScript,
  isGeneratingAudio
}: SummaryPanelProps) {
  const getGoalDisplayName = (goalId: string) => {
    const goalNames: Record<string, string> = {
      'anxiety': 'Anxiety Relief',
      'focus': 'Focus & Concentration',
      'healing': 'Healing',
      'sleep': 'Better Sleep',
      'self-worth': 'Self-Worth'
    };
    return goalNames[goalId] || goalId;
  };

  const getBackgroundDisplayName = (backgroundId: string) => {
    const backgroundNames: Record<string, string> = {
      'healing-432hz': 'Healing 432Hz',
      'focus-binaural-40hz': 'Focus Binaural 40Hz',
      'energising-10hz': 'Energising 10Hz',
      'nature-rain': 'Nature Rain',
      'nature-ocean': 'Nature Ocean'
    };
    return backgroundNames[backgroundId] || backgroundId;
  };

  if (currentStep === 1) {
    return null; // Don't show summary on first step
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-24"
    >
      <Card className="meditation-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Your Meditation Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Goals */}
          {meditationData.goals.length > 0 && (
            <div>
              <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                Goals
              </h4>
              <div className="flex flex-wrap gap-1">
                {meditationData.goals.map((goal) => (
                  <span
                    key={goal}
                    className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                  >
                    {getGoalDisplayName(goal)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Duration */}
          {meditationData.duration && (
            <>
              <Separator />
              <div>
                <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  Duration
                </h4>
                <p className="text-sm text-muted-foreground">
                  {meditationData.duration} minutes
                </p>
              </div>
            </>
          )}

          {/* Voice & Tone */}
          {(meditationData.voiceType || meditationData.tone) && (
            <>
              <Separator />
              <div>
                <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                  <Mic className="w-4 h-4 text-primary" />
                  Voice & Tone
                </h4>
                <div className="space-y-1">
                  {meditationData.voiceType && (
                    <p className="text-sm text-muted-foreground capitalize">
                      {meditationData.voiceType} voice
                    </p>
                  )}
                  {meditationData.tone && (
                    <p className="text-sm text-muted-foreground capitalize">
                      {meditationData.tone} tone
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Background */}
          {meditationData.background && (
            <>
              <Separator />
              <div>
                <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                  <Music className="w-4 h-4 text-primary" />
                  Background
                </h4>
                <p className="text-sm text-muted-foreground">
                  {getBackgroundDisplayName(meditationData.background)}
                </p>
              </div>
            </>
          )}

          {/* Generate Buttons */}
          <div className="pt-4 space-y-2">
            {onGenerateScript && (
              <Button
                onClick={onGenerateScript}
                disabled={!canGenerate || isGeneratingScript}
                className="w-full bg-secondary hover:bg-secondary/90 focus-ring"
                size="lg"
              >
                {isGeneratingScript ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating Script...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Script
                  </>
                )}
              </Button>
            )}

            {onGenerateAudio && (
              <Button
                onClick={onGenerateAudio}
                disabled={!canGenerate || isGeneratingAudio}
                className="w-full bg-green-600 hover:bg-green-700 focus-ring"
                size="lg"
              >
                {isGeneratingAudio ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating Audio...
                  </>
                ) : (
                  <>
                    <Volume2 className="mr-2 h-4 w-4" />
                    Generate Audio
                  </>
                )}
              </Button>
            )}

            <Button
              onClick={onGenerate}
              disabled={!canGenerate || isGenerating}
              className="w-full bg-primary hover:bg-primary/90 focus-ring"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : canGenerate ? (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Your Meditation
                </>
              ) : (
                'Complete all steps to generate'
              )}
            </Button>
          </div>

          {canGenerate && (
            <p className="text-xs text-muted-foreground text-center">
              Your personalised meditation will be ready in a few minutes
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}