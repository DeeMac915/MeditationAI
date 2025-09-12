import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const durations = [5, 10, 15, 20, 30, 45, 60];

interface DurationSelectionProps {
  selectedDuration?: number;
  onDurationChange: (duration: number) => void;
}

export function DurationSelection({ selectedDuration, onDurationChange }: DurationSelectionProps) {
  const handleDurationSelect = (duration: number) => {
    console.log('Selected duration:', duration);
    onDurationChange(duration);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <p className="text-muted-foreground mb-6">
        Select the duration that feels right for your schedule today
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {durations.map((duration, index) => (
          <motion.button
            key={duration}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={() => handleDurationSelect(duration)}
            className={cn(
              "p-6 rounded-xl border-2 text-center transition-all duration-200 focus-ring hover:scale-105",
              selectedDuration === duration
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border hover:border-primary/50 hover:bg-muted/50"
            )}
          >
            <div className="text-2xl font-bold text-foreground mb-1">
              {duration}
            </div>
            <div className="text-sm text-muted-foreground">
              minute{duration !== 1 ? 's' : ''}
            </div>
          </motion.button>
        ))}
      </div>

      {!selectedDuration && (
        <p className="text-sm text-destructive mt-4">
          Please select a duration to continue
        </p>
      )}
    </motion.div>
  );
}