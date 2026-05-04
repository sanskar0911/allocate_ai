import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight, Sparkles, Circle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Internship } from "@/data/internships";
import { useSelection } from "@/context/SelectionContext";
import { toast } from "sonner";

interface InternshipCardProps {
  internship: Internship;
  index?: number;
  compact?: boolean;
  isSelecting?: boolean;
  hideMatchPercent?: boolean;
}

const InternshipCard = ({ internship, index = 0, compact = false, isSelecting = false, hideMatchPercent = false }: InternshipCardProps) => {
  const { selectedInternships, toggleSelection } = useSelection();

  const isSelected = selectedInternships.some(i => i.id === internship.id);
  const selectionIndex = selectedInternships.findIndex(i => i.id === internship.id);

  const handleCardClick = () => {
    if (isSelecting) {
      if (!isSelected && selectedInternships.length >= 5) {
        toast.error("Maximum 5 internships can be selected!");
        return;
      }
      toggleSelection(internship);
    }
  };

  const typeColor = internship.type === "Remote"
    ? "bg-success/10 text-success"
    : internship.type === "Hybrid"
      ? "bg-info/10 text-info"
      : "bg-warning/10 text-warning";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onClick={handleCardClick}
      className={`group bg-card rounded-xl border border-border p-5 hover:shadow-card-hover transition-all duration-300 ${isSelecting ? "cursor-pointer" : ""
        } ${isSelected ? "ring-2 ring-primary border-transparent" : "hover:border-primary/30"
        } ${compact ? "min-w-[300px]" : ""}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-foreground text-sm truncate group-hover:text-primary transition-colors">
            {internship.title}
          </h3>
          <p className="text-muted-foreground text-sm mt-0.5">{internship.company}</p>
        </div>
        {/* Normal Match Percent Badge OR Selection Indicator */}
        {isSelecting ? (
          <div className="ml-2 shrink-0">
            {isSelected ? (
              <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs shadow-glow">
                {selectionIndex + 1}
              </div>
            ) : (
              <div className="h-6 w-6 rounded-full border-2 border-muted-foreground/30 group-hover:border-primary/50 transition-colors" />
            )}
          </div>
        ) : !hideMatchPercent && (
          <>
            {internship.matchPercent >= 85 && (
              <div className="flex items-center gap-1 gradient-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full shrink-0 ml-2">
                <Sparkles className="h-3 w-3" />
                {internship.matchPercent}%
              </div>
            )}
            {internship.matchPercent < 85 && (
              <div className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-1 rounded-full shrink-0 ml-2">
                {internship.matchPercent}%
              </div>
            )}
          </>
        )}
      </div>

      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3" /> {internship.location}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" /> {internship.duration}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {internship.skills.slice(0, 3).map((skill) => (
          <Badge key={skill} variant="secondary" className="text-xs font-normal bg-secondary text-secondary-foreground">
            {skill}
          </Badge>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">{internship.stipend}</span>
        <div className="flex items-center gap-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColor}`}>
            {internship.type}
          </span>
          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>
    </motion.div>
  );
};

export default InternshipCard;
