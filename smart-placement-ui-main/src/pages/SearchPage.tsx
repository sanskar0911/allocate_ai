import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search as SearchIcon, SlidersHorizontal, Plus, X, MousePointerClick, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import AppLayout from "@/components/AppLayout";
import InternshipCard from "@/components/InternshipCard";
import { mockInternships } from "@/data/internships";
import { useSelection } from "@/context/SelectionContext";

const areas = ["Web Development", "Machine Learning", "Android", "Frontend", "Backend", "Data Science", "Cloud Computing", "UI/UX", "Cybersecurity", "Blockchain"];
const skillsList = ["Python", "Java", "JavaScript", "React", "Node.js", "Machine Learning", "AWS", "Figma", "MongoDB", "SQL"];

const SearchPage = () => {
  const navigate = useNavigate();
  const { selectedInternships } = useSelection();
  const [query, setQuery] = useState("");
  const [isSelecting, setIsSelecting] = useState(false);
  const [stipendRange, setStipendRange] = useState([0, 30000]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [customFilters, setCustomFilters] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState("");

  const toggleFilter = (list: string[], item: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const addCustomFilter = () => {
    if (customInput.trim() && !customFilters.includes(customInput.trim())) {
      setCustomFilters([...customFilters, customInput.trim()]);
      setCustomInput("");
    }
  };

  const extractStipend = (stipendStr: string) => {
    if (stipendStr.toLowerCase() === "unpaid") return 0;
    const match = stipendStr.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  };

  const filtered = mockInternships.filter((i) => {
    // 1. Text Query
    if (query) {
      const q = query.toLowerCase();
      const inTitle = i.title.toLowerCase().includes(q);
      const inCompany = i.company.toLowerCase().includes(q);
      const inSkills = i.skills.some(s => s.toLowerCase().includes(q));
      if (!inTitle && !inCompany && !inSkills) return false;
    }

    // 2. Roles/Areas
    if (selectedAreas.length > 0) {
      const matchArea = selectedAreas.some(area => i.title.toLowerCase().includes(area.toLowerCase()));
      if (!matchArea) return false;
    }

    // 3. Skills
    if (selectedSkills.length > 0) {
      const matchSkills = selectedSkills.some(skill => i.skills.includes(skill));
      if (!matchSkills) return false;
    }

    // 4. Stipend
    const stipendVal = extractStipend(i.stipend);
    if (stipendVal < stipendRange[0] || stipendVal > stipendRange[1]) {
      return false;
    }

    // 5. Custom Filters
    if (customFilters.length > 0) {
      const matchCustom = customFilters.some(filter =>
        i.title.toLowerCase().includes(filter.toLowerCase()) ||
        i.company.toLowerCase().includes(filter.toLowerCase())
      );
      if (!matchCustom) return false;
    }

    return true;
  });

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Area of Interest */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-display font-bold text-foreground">Area of Interest</h3>
          <button onClick={() => addCustomFilter()} className="text-primary">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-2">
          {areas.map((area) => (
            <label key={area} className="flex items-center gap-2 cursor-pointer group">
              <Checkbox
                checked={selectedAreas.includes(area)}
                onCheckedChange={() => toggleFilter(selectedAreas, area, setSelectedAreas)}
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{area}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-display font-bold text-foreground">Skills</h3>
          <button className="text-primary"><Plus className="h-4 w-4" /></button>
        </div>
        <div className="flex flex-wrap gap-2">
          {skillsList.map((skill) => (
            <button
              key={skill}
              onClick={() => toggleFilter(selectedSkills, skill, setSelectedSkills)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${selectedSkills.includes(skill)
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50"
                }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Stipend */}
      <div>
        <h3 className="text-sm font-display font-bold text-foreground mb-3">Stipend Range</h3>
        <Slider
          value={stipendRange}
          onValueChange={setStipendRange}
          max={30000}
          step={1000}
          className="mb-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>₹{stipendRange[0].toLocaleString()}</span>
          <span>₹{stipendRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Custom Filters */}
      {customFilters.length > 0 && (
        <div>
          <h3 className="text-sm font-display font-bold text-foreground mb-3">Custom Filters</h3>
          <div className="flex flex-wrap gap-2">
            {customFilters.map((f) => (
              <Badge key={f} variant="secondary" className="gap-1 pr-1">
                {f}
                <button onClick={() => setCustomFilters(customFilters.filter((c) => c !== f))}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Add custom */}
      <div>
        <h3 className="text-sm font-display font-bold text-foreground mb-2">Add Custom Filter</h3>
        <div className="flex gap-2">
          <Input
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="e.g. Fintech"
            className="h-9 text-sm bg-card"
            onKeyDown={(e) => e.key === "Enter" && addCustomFilter()}
          />
          <Button size="sm" variant="outline" onClick={addCustomFilter}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header + Search */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl font-display font-bold text-foreground mb-4">Search Internships</h1>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by role, company, or skill..."
                className="pl-12 h-12 bg-card border-border text-base rounded-xl"
              />
            </div>
            <Button
              variant="outline"
              className="h-12 lg:hidden gap-2"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </Button>
          </div>

          {/* Selection Actions */}
          <div className="flex gap-3 mt-4">
            <Button
              variant={isSelecting ? "secondary" : "outline"}
              onClick={() => setIsSelecting(!isSelecting)}
              className="gap-2 font-semibold"
            >
              <MousePointerClick className="h-4 w-4" />
              {isSelecting ? "Cancel Selection" : "Start Selecting"}
            </Button>

            {isSelecting && (
              <Button
                onClick={() => {
                  if (selectedInternships.length > 0) {
                    setIsSelecting(false);
                    navigate("/dashboard");
                  }
                }}
                className={`gap-2 font-semibold transition-all ${selectedInternships.length > 0
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground hover:bg-muted"
                  }`}
              >
                <Check className="h-4 w-4" />
                Done ({selectedInternships.length}/5)
              </Button>
            )}
          </div>
        </motion.div>

        {/* Mobile filters */}
        {showMobileFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="lg:hidden mb-8 bg-card rounded-xl border border-border p-5"
          >
            <FilterPanel />
          </motion.div>
        )}

        <div className="flex gap-8">
          {/* Desktop sidebar filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20 bg-card rounded-xl border border-border p-5">
              <h2 className="text-base font-display font-bold text-foreground mb-5 flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </h2>
              <FilterPanel />
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-4">{filtered.length} internships found</p>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((internship, i) => (
                <InternshipCard
                  key={internship.id}
                  internship={internship}
                  index={i}
                  isSelecting={isSelecting}
                  hideMatchPercent={true}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default SearchPage;
