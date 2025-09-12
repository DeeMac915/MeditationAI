import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/useToast';
import { useAuth } from '@/contexts/AuthContext';
import { GoalSelection } from '@/components/create/GoalSelection';
import { DurationSelection } from '@/components/create/DurationSelection';
import { VoiceSelection } from '@/components/create/VoiceSelection';
import { BackgroundSelection } from '@/components/create/BackgroundSelection';
import { SummaryPanel } from '@/components/create/SummaryPanel';
import { ScriptEditor } from '@/components/create/ScriptEditor';
import { createMeditationDraft, updateMeditationDraft, generateMeditation, generateMeditationScript, renderMeditationAudio } from '@/api/meditations';

const steps = [
  { id: 1, title: 'Goals', description: 'What would you like to focus on today?' },
  { id: 2, title: 'Duration', description: 'How long would you like to meditate?' },
  { id: 3, title: 'Voice & Tone', description: 'Choose your guide\'s voice and tone' },
  { id: 4, title: 'Background', description: 'Select your background atmosphere' }
];

export interface MeditationData {
  goals: string[];
  duration?: number;
  voiceType?: 'male' | 'female';
  tone?: 'soothing' | 'compassionate' | 'confident' | 'uplifting';
  background?: string;
}

export function Create() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [draftId, setDraftId] = useState<string | null>(searchParams.get('draft'));
  const [meditationData, setMeditationData] = useState<MeditationData>({
    goals: []
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [showScriptEditor, setShowScriptEditor] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      console.log('User not authenticated, redirecting to login');
      toast({
        title: "Authentication Required",
        description: "Please sign in to create your personalised meditation",
        variant: "destructive"
      });
      navigate('/login');
    }
  }, [user, navigate, toast]);

  const updateData = async (newData: Partial<MeditationData>) => {
    const updatedData = { ...meditationData, ...newData };
    setMeditationData(updatedData);

    try {
      if (!draftId && updatedData.goals.length > 0) {
        // Create new draft
        console.log('Creating new meditation draft');
        const response = await createMeditationDraft({ goals: updatedData.goals });
        setDraftId(response.draft._id);
      } else if (draftId) {
        // Update existing draft
        console.log('Updating meditation draft:', draftId);
        await updateMeditationDraft(draftId, newData);
      }
    } catch (error: any) {
      console.error('Error saving draft:', error);
      toast({
        title: "Error",
        description: "Failed to save your progress",
        variant: "destructive"
      });
    }
  };

  const canProceed = (step: number): boolean => {
    switch (step) {
      case 1:
        return meditationData.goals.length > 0;
      case 2:
        return !!meditationData.duration;
      case 3:
        return !!(meditationData.voiceType && meditationData.tone);
      case 4:
        return !!meditationData.background;
      default:
        return false;
    }
  };

  const isStepComplete = (step: number): boolean => {
    return canProceed(step);
  };

  const canGenerate = (): boolean => {
    return meditationData.goals.length > 0 &&
           !!meditationData.duration &&
           !!meditationData.voiceType &&
           !!meditationData.tone &&
           !!meditationData.background;
  };

  const handleNext = () => {
    if (canProceed(currentStep) && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (step: number) => {
    if (step <= currentStep || isStepComplete(step - 1)) {
      setCurrentStep(step);
    }
  };

  const handleGenerateScript = async () => {
    if (!canGenerate() || !draftId) return;

    setIsGeneratingScript(true);
    try {
      console.log('Generating meditation script for draft:', draftId);
      const response = await generateMeditationScript(draftId);
      setGeneratedScript(response.script);
      setShowScriptEditor(true);
      toast({
        title: "Script Generated",
        description: "Your personalised meditation script is ready for review",
      });
    } catch (error: any) {
      console.error('Error generating script:', error);
      toast({
        title: "Script Generation Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleGenerateAudio = async () => {
    if (!canGenerate() || !draftId) return;

    setIsGeneratingAudio(true);
    try {
      console.log('Generating audio for draft:', draftId);
      const response = await renderMeditationAudio(draftId);
      toast({
        title: "Audio Generated",
        description: "Your meditation audio is ready to play and download",
      });
    } catch (error: any) {
      console.error('Error generating audio:', error);
      toast({
        title: "Audio Generation Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleGenerate = async () => {
    if (!canGenerate() || !draftId) return;

    setIsGenerating(true);
    try {
      console.log('Generating meditation for draft:', draftId);
      const response = await generateMeditation(draftId);
      toast({
        title: "Generation Started",
        description: response.message,
      });
      navigate('/library');
    } catch (error: any) {
      console.error('Error generating meditation:', error);
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveScript = async (script: string) => {
    setGeneratedScript(script);
    // In a real app, this would save the script to the backend
    console.log('Saving updated script');
  };

  const handleBackFromScript = () => {
    setShowScriptEditor(false);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <GoalSelection
            selectedGoals={meditationData.goals}
            onGoalsChange={(goals) => updateData({ goals })}
          />
        );
      case 2:
        return (
          <DurationSelection
            selectedDuration={meditationData.duration}
            onDurationChange={(duration) => updateData({ duration })}
          />
        );
      case 3:
        return (
          <VoiceSelection
            selectedVoice={meditationData.voiceType}
            selectedTone={meditationData.tone}
            onVoiceChange={(voiceType) => updateData({ voiceType })}
            onToneChange={(tone) => updateData({ tone })}
          />
        );
      case 4:
        return (
          <BackgroundSelection
            selectedBackground={meditationData.background}
            onBackgroundChange={(background) => updateData({ background })}
          />
        );
      default:
        return null;
    }
  };

  if (!user) {
    return null; // Will redirect to login
  }

  if (showScriptEditor && generatedScript && draftId) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <ScriptEditor
          script={generatedScript}
          meditationId={draftId}
          meditationData={meditationData}
          onSave={handleSaveScript}
          onBack={handleBackFromScript}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Progress Header */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-foreground">
                Create Your Meditation
              </h1>
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of {steps.length}
              </span>
            </div>
            <Progress value={(currentStep / steps.length) * 100} className="mb-6" />

            {/* Step Indicators */}
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <button
                    onClick={() => handleStepClick(step.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all focus-ring ${
                      currentStep === step.id
                        ? 'bg-primary text-primary-foreground'
                        : isStepComplete(step.id)
                        ? 'bg-green-500 text-white'
                        : 'bg-muted text-muted-foreground'
                    } ${
                      step.id <= currentStep || isStepComplete(step.id - 1)
                        ? 'cursor-pointer hover:scale-105'
                        : 'cursor-not-allowed opacity-50'
                    }`}
                    disabled={step.id > currentStep && !isStepComplete(step.id - 1)}
                  >
                    {isStepComplete(step.id) ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step.id
                    )}
                  </button>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-0.5 mx-2 ${
                      isStepComplete(step.id) ? 'bg-green-500' : 'bg-muted'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Step Content */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            key={currentStep}
          >
            <Card className="meditation-card">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    {steps[currentStep - 1].title}
                  </h2>
                  <p className="text-muted-foreground">
                    {steps[currentStep - 1].description}
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {renderStepContent()}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="focus-ring"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed(currentStep)}
                className="bg-primary hover:bg-primary/90 focus-ring"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  onClick={handleGenerateScript}
                  disabled={!canGenerate() || isGeneratingScript}
                  variant="outline"
                  className="focus-ring"
                >
                  {isGeneratingScript ? 'Generating Script...' : 'Generate Script'}
                </Button>
                <Button
                  onClick={handleGenerate}
                  disabled={!canGenerate() || isGenerating}
                  className="bg-primary hover:bg-primary/90 focus-ring"
                >
                  {isGenerating ? 'Generating...' : 'Generate Your Meditation'}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Summary Panel */}
        <div className="lg:col-span-1">
          <SummaryPanel
            meditationData={meditationData}
            currentStep={currentStep}
            canGenerate={canGenerate()}
            isGenerating={isGenerating}
            onGenerate={handleGenerate}
            onGenerateScript={handleGenerateScript}
            onGenerateAudio={handleGenerateAudio}
            isGeneratingScript={isGeneratingScript}
            isGeneratingAudio={isGeneratingAudio}
          />
        </div>
      </div>
    </div>
  );
}