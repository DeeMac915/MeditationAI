import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Target, Loader2, Music, Download } from "lucide-react";
import { getSessionDetails } from "@/api/sessions";
import { useToast } from "@/hooks/useToast";
import PrimaryButton from "@/components/ui/PrimaryButton";

export function Session() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [genBusy, setGenBusy] = useState(false);
  const [genErr, setGenErr] = useState<string | null>(null);
  const [showFull, setShowFull] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchSession = async () => {
      if (!id) return;

      try {
        const data = await getSessionDetails(id);
        setSession(data.session);
      } catch (error) {
        console.error('Failed to fetch session:', error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load meditation session",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [id, toast]);

  async function handleGenerate() {
    // Prevent duplicate clicks
    if (genBusy) return;

    try {
      setGenErr(null);
      setGenBusy(true);
      const res = await fetch('/api/render-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ meditationId: id }),
      });
      if (!res.ok) throw new Error('Render failed');
      const data = await res.json(); // expect { audioUrl }
      // Update local state with new audio_url
      setSession((m) => m ? { ...m, audio_url: data.audioUrl } : m);
      toast({
        title: "Audio generated",
        description: "Your meditation audio is ready to play",
      });
    } catch (e: any) {
      setGenErr(e?.message || 'Something went wrong');
    } finally {
      setGenBusy(false);
    }
  }

  // Script preview logic
  const getScriptPreview = (script: string) => {
    const lines = script.split('\n');
    const nonEmptyLines = lines.filter(line => line.trim() !== '');
    const previewLines = nonEmptyLines.slice(0, 5);
    const hasMoreLines = nonEmptyLines.length > 5;
    
    return {
      preview: previewLines.join('\n'),
      hasMore: hasMoreLines
    };
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-amber-200 rounded w-1/2 mb-4"></div>
          <div className="h-64 bg-amber-100 rounded-xl"></div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="border-amber-200">
          <CardContent className="pt-6">
            <p className="text-stone-700 leading-relaxed">Session not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="border-amber-200 shadow-lg">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="font-semibold text-stone-800 text-2xl mb-2">
                {session.title}
              </CardTitle>
              <CardDescription className="text-stone-700 leading-relaxed">
                {session.description}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                <Clock className="h-3 w-3 mr-1" />
                {session.duration}min
              </Badge>
              {session.goal && (
                <Badge variant="outline" className="border-amber-300 text-amber-700">
                  <Target className="h-3 w-3 mr-1" />
                  {session.goal}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Audio Player and Download */}
          {session.audio_url ? (
            <div>
              <audio controls preload="none" className="w-full rounded-lg border border-stone-200">
                <source src={session.audio_url} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
              <p className="text-stone-500 text-sm mt-2">Loop or download for offline listening.</p>
              <a href={session.audio_url} download className="inline-flex items-center mt-2 text-sm underline">
                <Download className="h-4 w-4 mr-1" />
                Download
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              <PrimaryButton
                type="button"
                disabled={genBusy}
                onClick={handleGenerate}
                aria-busy={genBusy}
                className="mt-3"
              >
                {genBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <Music className="h-4 w-4 mr-2" />
                    Generate Audio
                  </>
                )}
              </PrimaryButton>

              {genErr && (
                <div className="space-y-2" aria-live="polite">
                  <p className="text-sm text-red-600">{genErr}</p>
                  <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={genBusy}
                    className="inline-flex items-center rounded-md bg-red-50 px-3 py-1.5 text-sm font-medium
                               text-red-700 hover:bg-red-100 focus:outline-none focus-visible:ring-2
                               focus-visible:ring-red-400 transition disabled:opacity-60"
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Session Script */}
          {session.script && (
            <div className="bg-amber-50 rounded-lg p-6">
              <h3 className="font-semibold text-stone-800 text-lg mb-3">
                Meditation Script
              </h3>
              <div className="prose prose-amber max-w-none">
                <p className="text-stone-700 leading-relaxed whitespace-pre-wrap">
                  {showFull ? session.script : getScriptPreview(session.script).preview}
                </p>
              </div>
              {getScriptPreview(session.script).hasMore && (
                <Button
                  variant="outline"
                  className="mt-4 border-amber-300 text-amber-700 hover:bg-amber-50"
                  onClick={() => setShowFull(!showFull)}
                  aria-expanded={showFull}
                >
                  {showFull ? 'Show less' : 'Show full script'}
                </Button>
              )}
            </div>
          )}

          {/* Session Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {session.voice && (
              <div className="bg-white border border-amber-200 rounded-lg p-4">
                <h4 className="font-semibold text-stone-800 mb-1">Voice</h4>
                <p className="text-stone-700 leading-relaxed capitalize">{session.voice}</p>
              </div>
            )}
            {session.tone && (
              <div className="bg-white border border-amber-200 rounded-lg p-4">
                <h4 className="font-semibold text-stone-800 mb-1">Tone</h4>
                <p className="text-stone-700 leading-relaxed capitalize">{session.tone}</p>
              </div>
            )}
            {session.background && (
              <div className="bg-white border border-amber-200 rounded-lg p-4">
                <h4 className="font-semibold text-stone-800 mb-1">Background</h4>
                <p className="text-stone-700 leading-relaxed">{session.background}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}