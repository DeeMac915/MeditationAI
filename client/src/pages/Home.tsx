import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Target, Heart, Moon, Sun, Flower, Waves } from "lucide-react";
import { getPresets } from "@/api/presets";
import PrimaryButton from "@/components/ui/PrimaryButton";

export function Home() {
  const [presets, setPresets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const presetsData = await getPresets();
        setPresets(presetsData.presets || []);
      } catch (error) {
        console.error('Failed to fetch presets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categories = [
    { id: "stress-relief", name: "Stress Relief", icon: Waves, description: "Find calm in the storm" },
    { id: "sleep", name: "Better Sleep", icon: Moon, description: "Drift into peaceful rest" },
    { id: "focus", name: "Focus & Concentration", icon: Target, description: "Sharpen your mind" },
    { id: "anxiety", name: "Anxiety Management", icon: Heart, description: "Soothe worried thoughts" },
    { id: "confidence", name: "Self-Confidence", icon: Sun, description: "Embrace your inner strength" },
    { id: "mindfulness", name: "Mindfulness Practice", icon: Flower, description: "Be present in the moment" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="font-semibold text-stone-800 text-4xl mb-4">
          Welcome to MeditateAI
        </h1>
        <p className="text-stone-700 leading-relaxed text-lg mb-8 max-w-2xl mx-auto">
          Create personalised guided meditation sessions tailored to your needs.
          Choose your goals, duration, voice, and background sounds for the perfect meditation experience.
        </p>
        <Link to="/create">
          <PrimaryButton>
            Create Your Customised Meditation
          </PrimaryButton>
        </Link>
      </div>

      {/* Categories Section */}
      <div className="mb-12">
        <h2 className="font-semibold text-stone-800 text-2xl mb-2">
          Meditation Categories
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          Explore different types of meditation for every need
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.id} className="rounded-lg border border-stone-200 bg-white p-3 transition shadow-sm hover:shadow-md hover:border-stone-300 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <IconComponent className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <CardTitle className="font-semibold text-stone-800 text-lg">
                        {category.name}
                      </CardTitle>
                      <CardDescription className="text-stone-500 text-sm">
                        {category.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Sample Presets Section */}
      <div>
        <h2 className="font-semibold text-stone-800 text-2xl mb-2">
          Featured Meditations
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          Try these popular meditation sessions
        </p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={`skeleton-${i}`} className="animate-pulse rounded-lg bg-stone-100 border border-stone-200 h-24 sm:h-28" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {presets.slice(0, 6).map((preset) => (
              <Card key={preset.id || `preset-${preset.title}`} className="rounded-lg border border-stone-200 bg-white p-3 transition shadow-sm hover:shadow-md hover:border-stone-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="font-semibold text-stone-800 text-lg mb-2">
                        {preset.title}
                      </CardTitle>
                      <CardDescription className="text-stone-700 leading-relaxed text-sm">
                        {preset.description}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="ml-2 bg-amber-100 text-amber-800">
                      {preset.duration}min
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="border-amber-300 text-amber-700">
                        {preset.category.split("-").map(word =>
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(" ")}
                      </Badge>
                      <span className="text-stone-500 text-sm">Free</span>
                    </div>
                    <Link to={`/session/${preset.id}`}>
                      <Button size="sm" className="bg-amber-600 hover:bg-amber-700">
                        <Play className="h-4 w-4 mr-1" />
                        Play
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link to="/library">
            <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50">
              View All Meditations
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}