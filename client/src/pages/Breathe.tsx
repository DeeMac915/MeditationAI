import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Pause, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const breathingModes = [
  {
    id: 'anxiety',
    name: 'Anxiety Relief',
    description: '4-4-6 breathing for calm',
    inhale: 4,
    hold: 4,
    exhale: 6
  },
  {
    id: 'sleep',
    name: 'Sleep Preparation',
    description: '4-2-8 breathing for rest',
    inhale: 4,
    hold: 2,
    exhale: 8
  },
  {
    id: 'focus',
    name: 'Focus Enhancement',
    description: '6-2-4 breathing for clarity',
    inhale: 6,
    hold: 2,
    exhale: 4
  }
];

type BreathPhase = 'inhale' | 'hold' | 'exhale';

export function Breathe() {
  const [selectedMode, setSelectedMode] = useState(breathingModes[0]);
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<BreathPhase>('inhale');
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);
  const [targetDuration, setTargetDuration] = useState(5); // minutes
  const [cycleCount, setCycleCount] = useState(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const phaseIntervalRef = useRef<NodeJS.Timeout | null>(null);

  console.log('Breathe: Component rendered, isActive:', isActive, 'phase:', currentPhase);

  const getPhaseText = () => {
    switch (currentPhase) {
      case 'inhale':
        return 'Breathe in...';
      case 'hold':
        return 'Hold...';
      case 'exhale':
        return 'Breathe out...';
    }
  };

  const getPhaseDuration = () => {
    switch (currentPhase) {
      case 'inhale':
        return selectedMode.inhale;
      case 'hold':
        return selectedMode.hold;
      case 'exhale':
        return selectedMode.exhale;
    }
  };

  const getNextPhase = (): BreathPhase => {
    switch (currentPhase) {
      case 'inhale':
        return 'hold';
      case 'hold':
        return 'exhale';
      case 'exhale':
        return 'inhale';
    }
  };

  const startBreathing = () => {
    console.log('Breathe: Starting breathing session');
    setIsActive(true);
    setPhaseProgress(0);
    
    // Start session timer
    intervalRef.current = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);

    // Start phase timer
    startPhaseTimer();
  };

  const startPhaseTimer = () => {
    const phaseDuration = getPhaseDuration() * 1000; // Convert to milliseconds
    const progressInterval = 50; // Update every 50ms for smooth animation
    let progress = 0;

    console.log('Breathe: Starting phase timer for', currentPhase, 'duration:', phaseDuration);

    phaseIntervalRef.current = setInterval(() => {
      progress += progressInterval;
      const progressPercent = Math.min((progress / phaseDuration) * 100, 100);
      setPhaseProgress(progressPercent);

      if (progress >= phaseDuration) {
        // Move to next phase
        setCurrentPhase(prev => {
          const nextPhase = getNextPhase();
          if (nextPhase === 'inhale') {
            setCycleCount(count => count + 1);
          }
          console.log('Breathe: Phase completed, moving to:', nextPhase);
          return nextPhase;
        });
        setPhaseProgress(0);
        
        // Clear current interval and start new one for next phase
        if (phaseIntervalRef.current) {
          clearInterval(phaseIntervalRef.current);
        }
        
        // Small delay before starting next phase
        setTimeout(() => {
          if (isActive) {
            startPhaseTimer();
          }
        }, 100);
      }
    }, progressInterval);
  };

  const pauseBreathing = () => {
    console.log('Breathe: Pausing breathing session');
    setIsActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (phaseIntervalRef.current) {
      clearInterval(phaseIntervalRef.current);
    }
  };

  const resetBreathing = () => {
    console.log('Breathe: Resetting breathing session');
    setIsActive(false);
    setCurrentPhase('inhale');
    setPhaseProgress(0);
    setSessionTime(0);
    setCycleCount(0);
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (phaseIntervalRef.current) {
      clearInterval(phaseIntervalRef.current);
    }
  };

  // Auto-stop when target duration is reached
  useEffect(() => {
    if (sessionTime >= targetDuration * 60) {
      console.log('Breathe: Target duration reached, stopping session');
      pauseBreathing();
    }
  }, [sessionTime, targetDuration]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (phaseIntervalRef.current) {
        clearInterval(phaseIntervalRef.current);
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDotScale = () => {
    if (!isActive) return 1;
    
    switch (currentPhase) {
      case 'inhale':
        return 1 + (phaseProgress / 100) * 0.5; // Scale from 1 to 1.5
      case 'hold':
        return 1.5; // Stay at maximum
      case 'exhale':
        return 1.5 - (phaseProgress / 100) * 0.5; // Scale from 1.5 to 1
    }
  };

  console.log('Breathe: Rendering with session time:', formatTime(sessionTime), 'cycles:', cycleCount);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-20 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-indigo-900 mb-4">
            Guided Breathing
          </h1>
          <p className="text-xl text-indigo-700 max-w-2xl mx-auto">
            Find your rhythm with guided breathing exercises designed to calm your mind and center your focus
          </p>
        </div>

        {/* Controls */}
        <Card className="bg-white/70 border-indigo-200 mb-8">
          <CardHeader>
            <CardTitle className="text-indigo-900 text-center">Session Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-indigo-800 mb-2">
                  Breathing Mode
                </label>
                <Select
                  value={selectedMode.id}
                  onValueChange={(value) => {
                    const mode = breathingModes.find(m => m.id === value);
                    if (mode) {
                      console.log('Breathe: Changing mode to:', mode.name);
                      setSelectedMode(mode);
                      resetBreathing();
                    }
                  }}
                  disabled={isActive}
                >
                  <SelectTrigger className="border-indigo-200 focus:border-indigo-400">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {breathingModes.map((mode) => (
                      <SelectItem key={mode.id} value={mode.id}>
                        <div>
                          <div className="font-medium">{mode.name}</div>
                          <div className="text-sm text-muted-foreground">{mode.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-indigo-800 mb-2">
                  Duration (minutes)
                </label>
                <Select
                  value={targetDuration.toString()}
                  onValueChange={(value) => {
                    console.log('Breathe: Setting duration to:', value, 'minutes');
                    setTargetDuration(parseInt(value));
                  }}
                  disabled={isActive}
                >
                  <SelectTrigger className="border-indigo-200 focus:border-indigo-400">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 5, 10, 15, 20, 30, 45, 60].map((duration) => (
                      <SelectItem key={duration} value={duration.toString()}>
                        {duration} minute{duration !== 1 ? 's' : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col justify-end">
                <div className="flex gap-2">
                  <Button
                    onClick={isActive ? pauseBreathing : startBreathing}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 focus-ring"
                    size="lg"
                  >
                    {isActive ? (
                      <>
                        <Pause className="mr-2 h-5 w-5" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-5 w-5" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={resetBreathing}
                    variant="outline"
                    className="border-indigo-300 text-indigo-700 hover:bg-indigo-50 focus-ring"
                    size="lg"
                  >
                    <RotateCcw className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Breathing Animation */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <motion.div
              className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 shadow-2xl"
              animate={{
                scale: getDotScale(),
              }}
              transition={{
                duration: 0.1,
                ease: "easeInOut"
              }}
              style={{
                filter: 'blur(0px)',
              }}
            />
            
            {/* Phase text overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhase}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-white font-semibold text-xl md:text-2xl"
                  role="status"
                  aria-live="polite"
                >
                  {isActive ? getPhaseText() : 'Ready to begin'}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Breathing pattern info */}
          <div className="mt-6 text-indigo-700">
            <p className="text-lg font-medium mb-2">{selectedMode.name}</p>
            <p className="text-sm">
              Inhale {selectedMode.inhale}s • Hold {selectedMode.hold}s • Exhale {selectedMode.exhale}s
            </p>
          </div>
        </div>

        {/* Session Stats */}
        <Card className="bg-white/70 border-indigo-200">
          <CardContent className="p-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-indigo-900">{formatTime(sessionTime)}</div>
                <div className="text-sm text-indigo-600">Session Time</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-900">{cycleCount}</div>
                <div className="text-sm text-indigo-600">Breath Cycles</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-900">{targetDuration}:00</div>
                <div className="text-sm text-indigo-600">Target Duration</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}