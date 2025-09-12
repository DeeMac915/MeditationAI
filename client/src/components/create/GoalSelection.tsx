import { motion } from 'framer-motion';
import { Waves, Target, Heart, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

const goals = [
  {
    id: 'anxiety',
    name: 'Anxiety',
    description: 'Calm your mind and reduce anxious thoughts',
    icon: Waves,
    color: 'from-blue-100 to-blue-200'
  },
  {
    id: 'focus',
    name: 'Focus',
    description: 'Enhance concentration and mental clarity',
    icon: Target,
    color: 'from-green-100 to-green-200'
  },
  {
    id: 'healing',
    name: 'Healing',
    description: 'Support emotional and physical healing',
    icon: Heart,
    color: 'from-pink-100 to-pink-200'
  },
  {
    id: 'sleep',
    name: 'Sleep',
    description: 'Prepare your mind and body for restful sleep',
    icon: Moon,
    color: 'from-indigo-100 to-indigo-200'
  },
  {
    id: 'self-worth',
    name: 'Self-Worth',
    description: 'Build confidence and self-compassion',
    icon: Sun,
    color: 'from-yellow-100 to-yellow-200'
  }
];

interface GoalSelectionProps {
  selectedGoals: string[];
  onGoalsChange: (goals: string[]) => void;
}

export function GoalSelection({ selectedGoals, onGoalsChange }: GoalSelectionProps) {
  const handleGoalToggle = (goalId: string) => {
    console.log('Toggling goal:', goalId);
    const newGoals = selectedGoals.includes(goalId)
      ? selectedGoals.filter(id => id !== goalId)
      : [...selectedGoals, goalId];
    onGoalsChange(newGoals);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <p className="text-muted-foreground mb-6">
        Choose one or more areas you'd like to explore in your meditation
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {goals.map((goal, index) => {
          const Icon = goal.icon;
          const isSelected = selectedGoals.includes(goal.id);

          return (
            <motion.button
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onClick={() => handleGoalToggle(goal.id)}
              className={cn(
                "p-4 rounded-xl border-2 text-left transition-all duration-200 focus-ring group",
                isSelected
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-full bg-gradient-to-br flex items-center justify-center transition-transform duration-200",
                  goal.color,
                  isSelected ? "scale-110" : "group-hover:scale-105"
                )}>
                  <Icon className="h-6 w-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">
                    {goal.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {goal.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {selectedGoals.length === 0 && (
        <p className="text-sm text-destructive mt-4">
          Please select at least one goal to continue
        </p>
      )}
    </motion.div>
  );
}