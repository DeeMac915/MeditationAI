import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Play, Pause, Download, Save, Wand2, Music } from 'lucide-react';
import { useToast } from '@/hooks/useToast';
import { generateMeditationScript, saveMeditationScript, generateMeditationAudio } from '@/api/meditations';

interface ScriptEditorProps {
  draftId: string;
  initialScript?: string;
  onScriptSaved?: (script: string) => void;
  onAudioGenerated?: (audioUrl: string) => void;
}

export function ScriptEditor({ draftId, initialScript = '', onScriptSaved, onAudioGenerated }: ScriptEditorProps) {
  const [script, setScript] = useState(initialScript);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const words = script.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  }, [script]);

  const handleGenerateScript = async () => {
    try {
      setIsGenerating(true);
      const response = await generateMeditationScript(draftId);
      setScript(response.script);
      toast({
        title: "Script generated",
        description: "Your meditation script has been created",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.message || "Failed to generate script",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveScript = async () => {
    try {
      setIsSaving(true);
      await saveMeditationScript(draftId, script);
      onScriptSaved?.(script);
      toast({
        title: "Script saved",
        description: "Your meditation script has been saved",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.message || "Failed to save script",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenerateAudio = async () => {
    try {
      setIsGeneratingAudio(true);
      const response = await generateMeditationAudio(draftId);
      setAudioUrl(response.audioUrl);
      onAudioGenerated?.(response.audioUrl);
      toast({
        title: "Audio generated",
        description: "Your meditation audio is ready",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.message || "Failed to generate audio",
      });
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, this would control audio playback
  };

  const handleDownload = () => {
    if (audioUrl) {
      const link = document.createElement('a');
      link.href = audioUrl;
      link.download = 'meditation-audio.mp3';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-amber-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-amber-900">Meditation Script</CardTitle>
              <CardDescription className="text-amber-700">
                Generate and edit your personalized meditation script
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-amber-100 text-amber-800">
              {wordCount} words
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button
              onClick={handleGenerateScript}
              disabled={isGenerating}
              className="bg-amber-600 hover:bg-amber-700"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate Script
                </>
              )}
            </Button>
            <Button
              onClick={handleSaveScript}
              disabled={isSaving || !script.trim()}
              variant="outline"
              className="border-amber-300 text-amber-700 hover:bg-amber-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Script
                </>
              )}
            </Button>
          </div>

          <div className="bg-stone-50 p-3 rounded-lg border border-stone-200">
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="Your meditation script will appear here, or you can write your own..."
              className="w-full min-h-[200px] font-serif leading-relaxed text-stone-800 resize-y focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-md"
            />
          </div>
        </CardContent>
      </Card>

      {script.trim() && (
        <Card className="border-amber-200">
          <CardHeader>
            <CardTitle className="text-amber-900">Generate Audio</CardTitle>
            <CardDescription className="text-amber-700">
              Convert your script to audio with your selected voice and background
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleGenerateAudio}
              disabled={isGeneratingAudio}
              className="bg-amber-600 hover:bg-amber-700"
            >
              {isGeneratingAudio ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating Audio...
                </>
              ) : (
                <>
                  <Music className="h-4 w-4 mr-2" />
                  Generate Audio
                </>
              )}
            </Button>

            {audioUrl && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={togglePlayback}
                    variant="outline"
                    className="border-amber-300 text-amber-700 hover:bg-amber-50"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleDownload}
                    variant="outline"
                    className="border-amber-300 text-amber-700 hover:bg-amber-50"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
                <audio controls className="w-full">
                  <source src={audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}