import { Home, Plus, Circle, Moon, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navigationItems = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'create', label: 'Create', icon: Plus, path: '/create' },
  { id: 'breathe', label: 'Breathe', icon: Circle, path: '/breathe' },
  { id: 'sleep', label: 'Sleep', icon: Moon, path: '/library?filter=sleep' },
  { id: 'profile', label: 'Profile', icon: User, path: '/profile' }
];

export function BottomNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const getActiveItem = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path.startsWith('/create')) return 'create';
    if (path === '/breathe') return 'breathe';
    if (path === '/library' && location.search.includes('sleep')) return 'sleep';
    if (path === '/profile') return 'profile';
    return '';
  };

  const activeItem = getActiveItem();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border/50">
      <div className="flex items-center justify-around h-16 px-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 focus-ring min-w-[60px]",
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
              aria-label={item.label}
            >
              <Icon className={cn("h-5 w-5 mb-1", isActive && "scale-110")} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}