import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Trash2, Play, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getUserMeditations, MeditationDraft } from '@/api/meditations';
import { useToast } from '@/hooks/useToast';

export function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userMeditations, setUserMeditations] = useState<MeditationDraft[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchUserData = async () => {
      try {
        console.log('Loading user profile data');
        const response = await getUserMeditations();
        setUserMeditations(response.meditations);
      } catch (error: any) {
        console.error('Error fetching user data:', error);
        toast({
          title: "Error",
          description: "Failed to load your meditation data",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user, navigate, toast]);

  const handleSignOut = () => {
    console.log('User signing out from profile');
    logout();
    navigate('/login');
  };

  const handleDeleteDraft = (draftId: string) => {
    console.log('Deleting draft:', draftId);
    setUserMeditations(prev => prev.filter(m => m._id !== draftId));
    toast({
      title: "Draft Deleted",
      description: "Your meditation draft has been removed",
    });
  };

  const handleContinueDraft = (draftId: string) => {
    console.log('Continuing draft from profile:', draftId);
    navigate(`/create?draft=${draftId}`);
  };

  const handlePlayMeditation = (meditationId: string) => {
    console.log('Playing meditation from profile:', meditationId);
    navigate(`/session/${meditationId}`);
  };

  const completedMeditations = userMeditations.filter(m => m.status === 'completed');
  const draftMeditations = userMeditations.filter(m => m.status === 'draft');
  const processingMeditations = userMeditations.filter(m => m.status === 'processing');

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Your Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your account and meditation library
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-1">
          <Card className="meditation-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Member since {new Date().toLocaleDateString()}
                </span>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Completed Meditations</span>
                  <span className="font-medium">{completedMeditations.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Draft Meditations</span>
                  <span className="font-medium">{draftMeditations.length}</span>
                </div>
              </div>

              <Separator />

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="w-full focus-ring">
                    Sign Out
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-card">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Sign Out</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to sign out of your account?
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSignOut}>
                      Sign Out
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>

        {/* Meditation Library */}
        <div className="lg:col-span-2 space-y-6">
          {/* Completed Meditations */}
          <Card className="meditation-card">
            <CardHeader>
              <CardTitle>Your Completed Meditations</CardTitle>
              <CardDescription>
                Meditations ready to play and download
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : completedMeditations.length > 0 ? (
                <div className="space-y-4">
                  {completedMeditations.map((meditation) => (
                    <div
                      key={meditation._id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-foreground">
                          Custom Meditation
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {meditation.goals.join(', ')} • {meditation.duration} min
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Created {new Date(meditation.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handlePlayMeditation(meditation._id)}
                        className="bg-primary hover:bg-primary/90 focus-ring"
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">
                    No completed meditations yet
                  </p>
                  <Button
                    onClick={() => navigate('/create')}
                    className="bg-primary hover:bg-primary/90 focus-ring"
                  >
                    Create Your First Meditation
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Processing Meditations */}
          {processingMeditations.length > 0 && (
            <Card className="meditation-card">
              <CardHeader>
                <CardTitle>Processing Meditations</CardTitle>
                <CardDescription>
                  Your meditations are being generated
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {processingMeditations.map((meditation) => (
                    <div
                      key={meditation._id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-foreground">
                          Custom Meditation
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {meditation.goals.join(', ')} • {meditation.duration} min
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary"></div>
                          <span className="text-xs text-primary">Processing...</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Draft Meditations */}
          <Card className="meditation-card">
            <CardHeader>
              <CardTitle>Draft Meditations</CardTitle>
              <CardDescription>
                Incomplete meditations you can continue working on
              </CardDescription>
            </CardHeader>
            <CardContent>
              {draftMeditations.length > 0 ? (
                <div className="space-y-4">
                  {draftMeditations.map((meditation) => (
                    <div
                      key={meditation._id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-foreground">
                          Draft Meditation
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {meditation.goals.join(', ')}
                          {meditation.duration && ` • ${meditation.duration} min`}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Last updated {new Date(meditation.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleContinueDraft(meditation._id)}
                          className="focus-ring"
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Continue
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-destructive hover:text-destructive focus-ring"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-card">
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Draft</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this draft meditation? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteDraft(meditation._id)}
                                className="bg-destructive hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    No draft meditations
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}