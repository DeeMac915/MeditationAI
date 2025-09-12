import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Play, Plus } from "lucide-react";
import { getPresets } from "@/api/presets";
import { listGuestMeditations, type MeditationListItem } from "@/api/meditations";
import { categoryColors } from "@/components/ui/categoryColors";
import Chip from "@/components/ui/chip";
import PrimaryButton from "@/components/ui/PrimaryButton";

export function Library() {
  const [presets, setPresets] = useState([]);
  const [creations, setCreations] = useState<MeditationListItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [creationsLoading, setCreationsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const presetsData = await getPresets();
        console.debug('[lib presets data]', presetsData);
        setPresets(presetsData.presets || []);
      } catch (error) {
        console.error('Failed to fetch presets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const rows = await listGuestMeditations(6);
      if (!cancelled) {
        setCreations(rows);
        setCreationsLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const filteredPresets = presets.filter(preset => {
    const matchesSearch = preset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         preset.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || preset.category === categoryFilter
    const matchesDuration = durationFilter === "all" || preset.duration === parseInt(durationFilter)

    return matchesSearch && matchesCategory && matchesDuration
  });

  const categories = ["all", "stress-relief", "sleep", "focus", "anxiety", "confidence", "mindfulness"];
  const durations = ["all", "5", "10", "15", "20", "30"];

  // Helper function to get category classes
  const getCategoryClasses = (categoryName) => {
    const formattedName = categoryName.split("-").map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
    console.debug('[lib category formatted]', categoryName, '->', formattedName);
    console.debug('[lib categoryColors available]', Object.keys(categoryColors));
    console.debug('[lib categoryColors lookup result]', categoryColors[formattedName]);
    return categoryColors[formattedName] || "bg-stone-200";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-semibold text-stone-800 text-3xl mb-2">Meditation Library</h1>
        <p className="text-stone-700 leading-relaxed">Discover guided meditations for every moment</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-500 h-4 w-4" />
          <Input
            placeholder="Search meditations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-amber-200 focus:border-amber-400 focus:ring-amber-400"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48 border-amber-200">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category === "all" ? "All Categories" : category.split("-").map(word =>
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(" ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={durationFilter} onValueChange={setDurationFilter}>
            <SelectTrigger className="w-48 border-amber-200">
              <SelectValue placeholder="Duration" />
            </SelectTrigger>
            <SelectContent>
              {durations.map(duration => (
                <SelectItem key={duration} value={duration}>
                  {duration === "all" ? "All Durations" : `${duration} minutes`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Create New Meditation CTA */}
      <div className="mt-6">
        <Link to="/create">
          <PrimaryButton>
            <Plus className="h-4 w-4 mr-2" />
            Create Custom Meditation
          </PrimaryButton>
        </Link>
      </div>

      {/* Your Creations Section */}
      {creationsLoading ? (
        <section className="mb-8">
          <h2 className="font-semibold text-stone-800 text-base mb-3">Your Creations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse rounded-lg bg-stone-100 border border-stone-200 h-24 sm:h-28" />
            ))}
          </div>
        </section>
      ) : (
        creations !== null && creations.length > 0 ? (
          <section className="mb-8">
            <h2 className="font-semibold text-stone-800 text-base mb-3">Your Creations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {creations.map(item => (
                <Link
                  key={item.id}
                  to={`/session/${item.id}`}
                  className="rounded-lg border border-stone-200 bg-white p-3 transition shadow-sm hover:shadow-md hover:border-stone-300 block"
                >
                  <div className="flex items-center gap-2 min-h-[1.5rem] mb-1">
                    <h3 className="font-semibold text-stone-800 text-sm truncate max-w-[75%]">
                      {item.title || 'Untitled meditation'}
                    </h3>
                    {!item.audio_url ? <Chip label="Premium" tone="warning" className="shrink-0" /> : null}
                  </div>
                  <p className="text-stone-500 text-sm mt-1">
                    {item.updated_at ? new Date(item.updated_at).toLocaleString() : 'Recently created'}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          creations !== null && (
            <section className="mb-8">
              <h2 className="font-semibold text-stone-800 text-base mb-3">Your Creations</h2>
              <div className="text-center mt-4">
                <p className="text-stone-500 text-sm">No custom meditations yet.</p>
                <PrimaryButton onClick={() => navigate('/create')} className="mt-3">
                  <Plus className="h-4 w-4 mr-2" />
                  Create your first one
                </PrimaryButton>
              </div>
            </section>
          )
        )
      )}

      {/* Meditation Presets Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse rounded-lg bg-stone-100 border border-stone-200 h-24 sm:h-28" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPresets.map((preset) => {
              console.debug('[lib category]', preset.title || preset.name);
              console.debug('[lib category raw]', preset.category);
              const accent = getCategoryClasses(preset.category);
              const accentBackground = accent.replace('border-', '').replace('text-', '');

              return (
                <div key={preset.id} className="rounded-lg border border-stone-200 bg-white p-0 shadow-sm hover:shadow-md transition">
                  {/* Accent strip at top */}
                  <div className={`h-1 w-full rounded-t-lg ${accentBackground}`}></div>

                  {/* Card content */}
                  <div className="p-3">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-stone-800 text-lg mb-2">{preset.title}</h3>
                        <p className="text-stone-700 leading-relaxed text-sm">
                          {preset.description}
                        </p>
                      </div>
                      <Badge variant="secondary" className="ml-2 bg-amber-100 text-amber-800">
                        {preset.duration}min
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className="border-amber-300 text-amber-700"
                        >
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
                  </div>
                </div>
              );
            })}
          </div>

          {filteredPresets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-stone-700 leading-relaxed">No meditations found matching your criteria.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setCategoryFilter("all")
                  setDurationFilter("all")
                }}
                className="mt-4 border-amber-300 text-amber-700 hover:bg-amber-50"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}