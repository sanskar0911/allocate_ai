import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, ArrowRight, ArrowLeft, CheckCircle2, Sparkles, Phone, Globe, MapPin, Linkedin, Github, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { API_BASE } from "@/lib/api";

const PREDEFINED_SKILLS = [
  "Python", "Java", "JavaScript", "React", "Node.js",
  "Machine Learning", "AWS", "Figma", "MongoDB", "SQL",
  "Product Management", "Data Analysis", "UI/UX", "Backend"
];

const ProfileSetup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"choice" | "form">("choice");
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    city: "",
    country: "",
    skills: [] as string[],
    experience: "",
    education: "",
  });

  const [customSkillInput, setCustomSkillInput] = useState("");


  const handleResumeUpload = async (file: File) => {
    setIsUploading(true);

    const payload = new FormData();
    payload.append("resume", file);

    try {
      const response = await fetch(`${API_BASE}/api/upload`, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log("Parsed Resume Data:", data);

      // Map extracted data to form
      setFormData(prev => ({
        ...prev,
        name: data.name || prev.name,
        email: data.email || prev.email,
        phone: data.phone || prev.phone,
        education: data.education ? data.education.join("\n") : prev.education,
        skills: Array.isArray(data.skills) && data.skills.length > 0
          ? [...new Set([...prev.skills, ...data.skills])]
          : prev.skills,
      }));

      toast.success("Resume parsed successfully!");
      setResumeUploaded(true);

      setTimeout(() => {
        setStep("form");
        setIsUploading(false);
      }, 1500);

    } catch (error) {
      console.error("Error parsing resume:", error);
      toast.error("Failed to parse resume. Please ensure the backend server is running.");
      setIsUploading(false);
    }
  };
  const handleFinish = () => {
    // Save structured Profile JSON
    localStorage.setItem("userProfileData", JSON.stringify(formData));
    console.log("Saved Profile JSON Data:", formData);
    navigate("/home");
  };

  const update = (key: string, value: string | string[]) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const toggleSkill = (skill: string) => {
    const isSelected = formData.skills.includes(skill);
    if (isSelected) {
      update("skills", formData.skills.filter(s => s !== skill));
    } else {
      update("skills", [...formData.skills, skill]);
    }
  };

  const handleAddCustomSkill = () => {
    const skill = customSkillInput.trim();
    if (skill && !formData.skills.includes(skill)) {
      update("skills", [...formData.skills, skill]);
      setCustomSkillInput("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="border-b border-border bg-card">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">AllocateAI</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className={`h-2 w-8 rounded-full ${step === "choice" && !resumeUploaded ? "gradient-primary" : "bg-primary"}`} />
            <div className={`h-2 w-8 rounded-full ${step === "form" ? "gradient-primary" : "bg-muted"}`} />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {step === "choice" && !resumeUploaded && (
            <motion.div
              key="choice"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl font-display font-bold text-foreground mb-2">Set up your profile</h1>
              <p className="text-muted-foreground mb-10 text-lg">
                Choose how you'd like to get started. You can upload your resume for quick setup or fill in details manually.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <label className="group relative p-8 rounded-2xl border-2 border-dashed border-border hover:border-primary bg-card transition-all duration-300 text-left hover:shadow-card cursor-pointer">

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleResumeUpload(e.target.files[0]);
                      }
                    }}
                  />

                  <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center mb-5">
                    <Upload className="h-6 w-6 text-primary-foreground" />
                  </div>

                  <h3 className="text-lg font-display font-bold text-foreground mb-2">
                    Upload Resume
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We'll extract your information automatically.
                  </p>

                </label>

                <button
                  onClick={() => setStep("form")}
                  className="group relative p-8 rounded-2xl border-2 border-border hover:border-primary bg-card transition-all duration-300 text-left hover:shadow-card"
                >
                  <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center mb-5">
                    <FileText className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2">Fill Manually</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Enter your career information, skills, and preferences step by step.
                  </p>
                  <div className="mt-4 text-primary text-sm font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Start form <ArrowRight className="h-3 w-3" />
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {step === "choice" && (resumeUploaded || isUploading) && (
            <motion.div
              key="uploading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 animate-pulse">
                {isUploading ? (
                  <Upload className="h-8 w-8 text-primary-foreground animate-bounce" />
                ) : (
                  <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
                )}
              </div>
              <h2 className="text-xl font-display font-bold text-foreground mb-2">
                {isUploading ? "Scanning Resume..." : "Resume scanned successfully!"}
              </h2>
              <p className="text-muted-foreground">
                {isUploading ? "Extracting career details automatically via AI..." : "Redirecting to review your details..."}
              </p>
            </motion.div>
          )}

          {step === "form" && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <button onClick={() => { setStep("choice"); setResumeUploaded(false); }}>
                  <ArrowLeft className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
                </button>
                <h1 className="text-3xl font-display font-bold text-foreground">
                  {resumeUploaded ? "Review your details" : "Your Information"}
                </h1>
              </div>
              {resumeUploaded && (
                <p className="text-muted-foreground mb-8 ml-8">
                  We've pre-filled some fields from your resume. Please review and complete any missing information.
                </p>
              )}
              {!resumeUploaded && (
                <p className="text-muted-foreground mb-8 ml-8">
                  Fill in your career information below.
                </p>
              )}

              <div className="space-y-6 ml-8">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">Full Name *</Label>
                    <div className="relative">
                      <Input
                        value={formData.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Your full name"
                        className="h-11 bg-card"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">Contact Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        value={formData.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 12345 67890"
                        className="pl-10 h-11 bg-card"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">City</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        value={formData.city}
                        onChange={(e) => update("city", e.target.value)}
                        placeholder="New Delhi"
                        className="pl-10 h-11 bg-card"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">Country (Optional)</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        value={formData.country}
                        onChange={(e) => update("country", e.target.value)}
                        placeholder="India"
                        className="pl-10 h-11 bg-card"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">LinkedIn</Label>
                    <div className="relative">
                      <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        value={formData.linkedin}
                        onChange={(e) => update("linkedin", e.target.value)}
                        placeholder="linkedin.com/in/you"
                        className="pl-10 h-11 bg-card"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground font-medium">GitHub (Optional)</Label>
                  <div className="relative">
                    <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      value={formData.github}
                      onChange={(e) => update("github", e.target.value)}
                      placeholder="github.com/you"
                      className="pl-10 h-11 bg-card"
                    />
                  </div>
                </div>

                <div className="space-y-4 border rounded-xl p-5 bg-card/50">
                  <div>
                    <Label className="text-foreground font-medium mb-3 block">Skills *</Label>

                    {/* Predefined skill chips */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {PREDEFINED_SKILLS.map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-all ${formData.skills.includes(skill)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-card text-muted-foreground border-border hover:border-primary/50"
                            }`}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>

                    {/* Custom Skill Input */}
                    <div className="flex gap-2 items-center mb-4">
                      <Input
                        value={customSkillInput}
                        onChange={(e) => setCustomSkillInput(e.target.value)}
                        placeholder="Add custom skill..."
                        className="h-9 text-sm max-w-[250px] bg-card"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddCustomSkill();
                          }
                        }}
                      />
                      <Button type="button" size="sm" variant="outline" onClick={handleAddCustomSkill}>
                        <Plus className="h-4 w-4 mr-1" /> Add
                      </Button>
                    </div>

                    {/* Selected Skills Badges List */}
                    {formData.skills.length > 0 && (
                      <div className="pt-3 border-t">
                        <Label className="text-xs text-muted-foreground mb-2 block">Selected ({formData.skills.length})</Label>
                        <div className="flex flex-wrap gap-2">
                          {formData.skills.map(skill => (
                            <Badge key={skill} variant="secondary" className="gap-1 pr-1 bg-secondary text-secondary-foreground">
                              {skill}
                              <button type="button" onClick={() => toggleSkill(skill)} className="text-muted-foreground hover:text-foreground">
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground font-medium">Education *</Label>
                  <Textarea
                    value={formData.education}
                    onChange={(e) => update("education", e.target.value)}
                    placeholder="e.g. B.Tech Computer Science, IIT Delhi (2023-2027)"
                    className="bg-card min-h-[80px]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground font-medium">Experience (Optional)</Label>
                  <Textarea
                    value={formData.experience}
                    onChange={(e) => update("experience", e.target.value)}
                    placeholder="Describe any relevant experience..."
                    className="bg-card min-h-[80px]"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    onClick={handleFinish}
                    className="h-12 px-8 gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 transition-opacity"
                  >
                    Complete Profile
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProfileSetup;
