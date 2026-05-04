import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ChevronRight, ArrowRight, Sparkles, TrendingUp, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AppLayout from "@/components/AppLayout";
import InternshipCard from "@/components/InternshipCard";
import { mockInternships } from "@/data/internships";
import { useSelection } from "@/context/SelectionContext";
import { getInternshipTitle } from "@/lib/utils";

const Home = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { applications } = useSelection();

  // recommendation list will be built after we know user skills
  const appliedCount = applications.length;
  const lastAppliedTitle = appliedCount > 0 ? getInternshipTitle(applications[appliedCount - 1].internshipId) : null;

  // Retrieve user profile data for personalized greeting
  const savedData = localStorage.getItem("userProfileData");
  const userData = savedData ? JSON.parse(savedData) : null;
  const firstName = userData?.name ? userData.name.split(" ")[0] : "Alex";

  // compute match percentage based on profile skills
  const userSkills: string[] = userData?.skills || [];
  const calculateMatch = (jobSkills: string[]) => {
    if (userSkills.length === 0) return 0;
    const intersect = jobSkills.filter((s) => userSkills.includes(s));
    return Math.round((intersect.length / jobSkills.length) * 100);
  };

  const matchingCount = userSkills.length
    ? mockInternships.filter((job) => calculateMatch(job.skills) > 0).length
    : 0;

  // pick top 6 internships sorted by computed match percentage
  const recommended = userSkills.length
    ? [...mockInternships]
        .map((job) => ({
          ...job,
          computedMatch: calculateMatch(job.skills),
        }))
        .sort((a, b) => b.computedMatch - a.computedMatch)
        .slice(0, 6)
    : mockInternships.slice(0, 6);

  const avgMatchPercent = userSkills.length
    ? Math.round(
        recommended.reduce((sum, job) => sum + calculateMatch(job.skills), 0) /
          recommended.length
      )
    : 0;

  return (
    <AppLayout>
      {/* Hero / Greeting */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-3">
              Good morning, {firstName} 👋
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mb-8">
              Your profile is looking great! We've found <span className="text-primary font-semibold">{matchingCount} new internships</span> that match your skills. Let's find the perfect one.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 bg-card rounded-xl border border-border px-4 py-3 shadow-card">
                <TrendingUp className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-semibold text-foreground">{avgMatchPercent}%</div>
                  <div className="text-xs text-muted-foreground">Avg. Match</div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-card rounded-xl border border-border px-4 py-3 shadow-card">
                <Target className="h-5 w-5 text-accent" />
                <div>
                  <div className="text-sm font-semibold text-foreground">{appliedCount}</div>
                  {lastAppliedTitle ? (
                    <div className="text-xs text-muted-foreground">Applied to {lastAppliedTitle}</div>
                  ) : (
                    <div className="text-xs text-muted-foreground">Applied</div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Recommended */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-display font-bold text-foreground">Recommended for You</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Based on your skills and preferences</p>
          </div>
          <Link to="/search">
            <Button variant="ghost" size="sm" className="text-primary font-semibold gap-1">
              View All <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {recommended.map((internship, i) => (
            <div key={internship.id} className="snap-start shrink-0 w-[300px]">
              <InternshipCard internship={internship} index={i} compact />
            </div>
          ))}
        </div>
      </section>

      {/* Browse / Search Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-display font-bold text-foreground">Browse Internships</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Explore all available PM opportunities</p>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search by role, company, or skill..."
            className="pl-12 h-12 bg-card border-border text-base rounded-xl"
          />
        </div>

        <div className="mt-8 text-center">
          <Link to="/search">
            <Button className="gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 transition-opacity gap-2">
              View More Internships <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </AppLayout>
  );
};

export default Home;
