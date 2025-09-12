import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getAffirmationsByCategory } from "@/api/presets";
import { useToast } from "@/hooks/useToast";
import { Play, Pause, SkipForward, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Affirmation = {
  _id: string;
  text: string;
  category: string;
};

const categories = [
  { value: 'sleep', label: 'Sleep & Rest' },
  { value: 'anxiety', label: 'Anxiety Relief' },
  { value: 'self-worth', label: 'Self-Worth' },
  { value: 'healing', label: 'Healing' },
  { value: 'focus', label: 'Focus & Clarity' }
];

export function Affirmations() {
  const [affirmations, setAffirmations] = useState<Affirmation[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('sleep');
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const { toast } = useToast();

  console.log('Affirmations: Component rendered, category:', selectedCategory, 'playing:', isPlaying);

  // Load affirmations when category changes
  useEffect(() => {
    const loadAffirmations = async () => {
      console.log('Affirmations: Loading affirmations for category:', selectedCategory);
      setLoading(true);
      try {
        const response = await getAffirmationsByCategory(selectedCategory);
        console.log('Affirmations: Loaded', response.affirmations.length, 'affirmations');
        setAffirmations(response.affirmations);
        setCurrentIndex(0);
      } catch (error) {
        console.error('Affirmations: Error loading affirmations:', error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load affirmations",
        });
      } finally {
        setLoading(false);
      }
    };

    loadAffirmations();
  }, [selectedCategory, toast]);

  // Auto-advance affirmations when playing
  useEffect(() => {
    if (!isPlaying || affirmations.length === 0) return;

    console.log('Affirmations: Setting up auto-advance timer');
    const interval = setInterval(() => {
      setCurrentIndex(prev => {
        const nextIndex = (prev + 1) % affirmations.length;
        console.log('Affirmations: Auto-advancing to index:', nextIndex);
        return nextIndex;
      });
    }, 8000); // Change every 8 seconds

    return () => {
      console.log('Affirmations: Clearing auto-advance timer');
      clearInterval(interval);
    };
  }, [isPlaying, affirmations.length]);

  const handlePlay = () => {
    console.log('Affirmations: Starting playback');
    setIsPlaying(true);
  };

  const handlePause = () => {
    console.log('Affirmations: Pausing playback');
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (affirmations.length === 0) return;
    const nextIndex = (currentIndex + 1) % affirmations.length;
    console.log('Affirmations: Manual advance to index:', nextIndex);
    setCurrentIndex(nextIndex);
  };

  const handleCategoryChange = (category: string) => {
    console.log('Affirmations: Changing category to:', category);
    setSelectedCategory(category);
    setIsPlaying(false);
  };

  const toggleAudio = () => {
    console.log('Affirmations: Toggling audio:', !audioEnabled);
    setAudioEnabled(!audioEnabled);
    if (!audioEnabled) {
      toast({
        title: "Background Audio",
        description: "Background audio is now enabled (placeholder)",
      });
    }
  };

  const currentAffirmation = affirmations[currentIndex];
  const categoryLabel = categories.find(cat => cat.value === selectedCategory)?.label || selectedCategory;

  console.log('Affirmations: Current affirmation index:', currentIndex, 'total:', affirmations.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 pt-20 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-purple-900 mb-4">
            Daily Affirmations
          </h1>
          <p className="text-xl text-purple-700 max-w-2xl mx-auto">
            Nurture your mind with positive affirmations designed to uplift and inspire
          </p>
        </div>

        {/* Controls */}
        <Card className="bg-white/70 border-purple-200 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1">
                <label className="block text-sm font-medium text-purple-800 mb-2">
                  Category
                </label>
                <Select
                  value={selectedCategory}
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger className="border-purple-200 focus:border-purple-400">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={toggleAudio}
                  variant="outline"
                  size="lg"
                  className="border-purple-300 text-purple-700 hover:bg-purple-50 focus-ring"
                >
                  {audioEnabled ? (
                    <>
                      <Volume2 className="h-5 w-5 mr-2" />
                      Audio On
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-5 w-5 mr-2" />
                      Audio Off
                    </>
                  )}
                </Button>

                <Button
                  onClick={handleNext}
                  variant="outline"
                  size="lg"
                  disabled={loading || affirmations.length === 0}
                  className="border-purple-300 text-purple-700 hover:bg-purple-50 focus-ring"
                >
                  <SkipForward className="h-5 w-5" />
                </Button>

                <Button
                  onClick={isPlaying ? handlePause : handlePlay}
                  size="lg"
                  disabled={loading || affirmations.length === 0}
                  className="bg-purple-600 hover:bg-purple-700 focus-ring"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-5 w-5 mr-2" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-5 w-5 mr-2" />
                      Play
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Affirmation Display */}
        <div className="relative min-h-[400px] flex items-center justify-center">
          {loading ? (
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
              <p className="text-purple-600">Loading affirmations...</p>
            </div>
          ) : affirmations.length === 0 ? (
            <div className="text-center">
              <p className="text-purple-600 text-lg">No affirmations available for {categoryLabel}</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${currentIndex}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ 
                  duration: 0.6,
                  ease: "easeInOut"
                }}
                className="text-center max-w-3xl mx-auto"
              >
                <Card className="bg-white/80 border-purple-200 shadow-xl">
                  <CardContent className="p-12">
                    <motion.p
                      className="text-2xl md:text-3xl lg:text-4xl font-light text-purple-900 leading-relaxed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                    >
                      {currentAffirmation?.text}
                    </motion.p>
                  </CardContent>
                </Card>

                <div className="mt-6 text-purple-600">
                  <p className="text-sm">
                    {currentIndex + 1} of {affirmations.length} • {categoryLabel}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Progress Indicator */}
        {affirmations.length > 0 && (
          <div className="mt-8">
            <div className="flex justify-center space-x-2">
              {affirmations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    console.log('Affirmations: Manual selection of index:', index);
                    setCurrentIndex(index);
                  }}
                  className={`w-3 h-3 rounded-full transition-all focus-ring ${
                    index === currentIndex
                      ? 'bg-purple-600 scale-125'
                      : 'bg-purple-300 hover:bg-purple-400'
                  }`}
                  aria-label={`Go to affirmation ${index + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}