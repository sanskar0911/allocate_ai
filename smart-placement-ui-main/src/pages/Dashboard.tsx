import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { CheckCircle2, Clock, XCircle, Award, Shield, Brain, FileText, Zap, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import AppLayout from "@/components/AppLayout";
import { useSelection } from "@/context/SelectionContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// removed hardcoded data - now computed dynamically from profile

const Dashboard = () => {
  const [tab, setTab] = useState("overview");
  const { selectedInternships, applications, applyForInternship } = useSelection();

  // Load profile data
  const profileData = useMemo(() => {
    const stored = localStorage.getItem("userProfileData");
    return stored ? JSON.parse(stored) : null;
  }, []);

  // Compute dynamic metrics based on profile
  const computeMetrics = () => {
    const base = [
      { label: "Profile Completion", value: 0, icon: FileText, color: "text-primary" },
      { label: "Skills Mastery", value: 0, icon: Brain, color: "text-primary" },
      { label: "Experience Level", value: 0, icon: Award, color: "text-accent" },
      { label: "Education Score", value: 0, icon: Shield, color: "text-accent" },
      { label: "Overall Readiness", value: 0, icon: Zap, color: "text-success" },
      { label: "Average Match", value: 0, icon: TrendingUp, color: "text-info" },
    ];

    if (!profileData) return base;

    // Profile completion: check how many fields are filled
    const fields = [profileData.name, profileData.email, profileData.phone, profileData.city, profileData.skills?.length];
    const completion = Math.round((fields.filter(Boolean).length / fields.length) * 100);

    // Skills mastery: based on number of skills (max 100%)
    const skillsCount = profileData.skills?.length || 0;
    const skillsMastery = Math.min(skillsCount * 15, 100);

    // Experience: based on experience field
    const expLevel = profileData.experience ? Math.min(profileData.experience.split("\n").length * 20, 90) : 20;

    // Education: based on education field
    const eduScore = profileData.education ? Math.min(profileData.education.split("\n").length * 25, 85) : 30;

    // Overall readiness
    const readiness = Math.round((completion + skillsMastery + expLevel + eduScore) / 4);

    // Average match based on top internships
    const avgMatch = selectedInternships.length > 0
      ? Math.round(selectedInternships.reduce((sum, i) => sum + i.matchPercent, 0) / selectedInternships.length)
      : 0;

    return [
      { label: "Profile Completion", value: completion, icon: FileText, color: "text-primary" },
      { label: "Skills Mastery", value: skillsMastery, icon: Brain, color: "text-primary" },
      { label: "Experience Level", value: expLevel, icon: Award, color: "text-accent" },
      { label: "Education Score", value: eduScore, icon: Shield, color: "text-accent" },
      { label: "Overall Readiness", value: readiness, icon: Zap, color: "text-success" },
      { label: "Average Match", value: avgMatch, icon: TrendingUp, color: "text-info" },
    ];
  };

  const metrics = useMemo(computeMetrics, [profileData, selectedInternships]);

  // Generate radar data from actual skills
  const radarData = useMemo(() => {
    if (!profileData?.skills || profileData.skills.length === 0) {
      return [
        { skill: "No Skills Yet", score: 0 },
      ];
    }
    // Score each skill based on presence (assume 70-90 range)
    return profileData.skills.slice(0, 6).map((skill: string) => ({
      skill: skill.length > 12 ? skill.substring(0, 12) + "..." : skill,
      score: 70 + Math.random() * 20,
    }));
  }, [profileData]);

  // Compute top internships from selected ones
  const topInternships = useMemo(() => {
    if (selectedInternships.length === 0) {
      return [
        { name: "No selections", percent: 0 },
      ];
    }
    return [...selectedInternships]
      .sort((a, b) => b.matchPercent - a.matchPercent)
      .slice(0, 5)
      .map((i) => ({ name: i.company, percent: i.matchPercent }));
  }, [selectedInternships]);

  // Sort them descending by matchPercent
  const sortedSelections = [...selectedInternships].sort(
    (a, b) => b.matchPercent - a.matchPercent
  );

  const getAppStatus = (internshipId: string) => {
    const app = applications.find(a => a.internshipId === internshipId);
    return app ? app.status : null;
  };

  const StatusBadge = ({ status }: { status: string }) => {
    switch (status) {
      case "Waitlist":
        return <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">Waitlist</Badge>;
      case "Accepted":
        return <Badge variant="outline" className="bg-success/10 text-success border-success/20">Accepted</Badge>;
      case "Rejected":
        return <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">Rejected</Badge>;
      default:
        return null;
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-foreground mb-1">Dashboard</h1>
          <p className="text-muted-foreground mb-6">Your internship allocation overview and analytics</p>
          {profileData && (
            <div className="bg-card rounded-xl border border-border p-4 mb-6">
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{profileData.name}</span> • {profileData.skills?.length || 0} skills • Education: {profileData.education?.split("\n").length || 0} entries
              </div>
            </div>
          )}
        </motion.div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="bg-card border border-border mb-8">
            <TabsTrigger value="overview" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Overview</TabsTrigger>
            <TabsTrigger value="allocation" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Allocation</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            {/* Metric cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-xl border border-border p-4 text-center"
                >
                  <m.icon className={`h-5 w-5 mx-auto mb-2 ${m.color}`} />
                  <div className="text-2xl font-display font-bold text-foreground">
                    {m.label === "Dropout Risk" ? `${m.value}%` : `${m.value}%`}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{m.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Bar chart */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <h3 className="text-base font-display font-bold text-foreground mb-4">Top Internship Matches</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={topInternships} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} width={100} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(0 0% 100%)",
                        border: "1px solid hsl(220 20% 90%)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="percent" fill="hsl(221 83% 53%)" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Radar */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <h3 className="text-base font-display font-bold text-foreground mb-4">Skill Radar</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="hsl(220 20% 90%)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: "hsl(220 10% 46%)" }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Radar name="Score" dataKey="score" stroke="hsl(172 66% 50%)" fill="hsl(172 66% 50%)" fillOpacity={0.2} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="allocation">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-display font-bold text-foreground">Internship Preferences & Allocation</h2>
                {selectedInternships.length === 0 && (
                  <Link to="/search" className="text-sm font-semibold text-primary hover:underline">
                    Find Internships →
                  </Link>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-6">Your targeted internships ranked by match percentage.</p>

              {selectedInternships.length > 0 ? (
                <div className="space-y-3">
                  {sortedSelections.map((a, i) => {
                    const status = getAppStatus(a.id);
                    return (
                      <motion.div
                        key={a.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className={`flex items-center justify-between p-4 rounded-xl border bg-card ${status === "Accepted" ? "border-success/30 ring-1 ring-success/20" : status === "Rejected" ? "border-destructive/30" : "border-border"}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="text-sm font-mono text-muted-foreground w-6">#{i + 1}</div>
                          <div>
                            <h3 className="text-sm font-display font-bold text-foreground">{a.title}</h3>
                            <p className="text-xs text-muted-foreground">{a.company} · {a.matchPercent}% match</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          {status ? (
                            <StatusBadge status={status} />
                          ) : (
                            <Button size="sm" onClick={() => applyForInternship(a.id)}>Apply</Button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-card border border-dashed border-border rounded-xl">
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-base font-display font-bold text-foreground mb-1">No Internships Selected</h3>
                  <p className="text-sm text-muted-foreground mb-4">You haven't selected any internship preferences yet.</p>
                </div>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
