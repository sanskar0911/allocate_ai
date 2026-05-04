import { motion } from "framer-motion";
import { useSelection } from "@/context/SelectionContext";
import { useNotification } from "@/context/NotificationContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AppLayout from "@/components/AppLayout";
import { CheckCircle2, XCircle, Briefcase, Mail, Phone, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockInternships } from "@/data/internships";
import { getInternshipTitle } from "@/lib/utils";
import { API_BASE } from "@/lib/api";

const CompanyPOV = () => {
    const { applications, updateApplicationStatus } = useSelection();

    // Filter out pending and reviewed applications
    const pendingApps = applications.filter(app => app.status === "Waitlist");
    const reviewedApps = applications.filter(app => app.status === "Accepted" || app.status === "Rejected");

    // move logic to shared util
    // const getInternshipTitle = (id: string) => {
    //     const internship = mockInternships.find(i => i.id === id);
    //     return internship ? internship.title : "Internship Role";
    // };

    const { send } = useNotification();

    const handleStatusChange = async (internshipId: string, status: "Waitlist" | "Accepted" | "Rejected") => {
        updateApplicationStatus(internshipId, status);
        toast.success(`Application ${status}!`);

        // Read email from Notification Settings (saved preferences), name from profile
        const notifPrefs = localStorage.getItem("notificationPrefs");
        const prefs = notifPrefs ? JSON.parse(notifPrefs) : null;
        const studentEmail = prefs?.email;
        const freshProfile = localStorage.getItem("userProfileData");
        const studentName = freshProfile ? JSON.parse(freshProfile)?.name : undefined;

        // Send a real email if status is Accepted or Rejected
        if ((status === "Accepted" || status === "Rejected") && studentEmail) {
            const title = getInternshipTitle(internshipId);
            const isAccepted = status === "Accepted";
            const subject = `AllocateAI: Your application for ${title} has been ${status}`;
            const body = [
                `Dear ${studentName || "Applicant"},`,
                ``,
                `We are writing to inform you about the status of your internship application on AllocateAI.`,
                ``,
                `Internship: ${title}`,
                `Status: ${status.toUpperCase()}`,
                ``,
                isAccepted
                    ? `Congratulations! Your application has been ACCEPTED. The company will be in touch with you shortly regarding next steps.`
                    : `We regret to inform you that your application has been REJECTED at this time. Don't be discouraged — keep applying to other opportunities on AllocateAI!`,
                ``,
                `Best regards,`,
                `The AllocateAI Team`,
            ].join("\n");

            try {
                const res = await fetch(`${API_BASE}/api/send-email`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ to: studentEmail, subject, body }),
                });
                const data = await res.json();
                if (data.success) {
                    toast.success(`Email sent to ${studentEmail}`);
                } else {
                    toast.error(`Email failed: ${data.error}`);
                }
            } catch (err) {
                toast.error("Could not reach email server.");
            }
        } else if ((status === "Accepted" || status === "Rejected") && !studentEmail) {
            toast.warning("No email configured — please enable Email notifications and set your email in Notification Settings.");
        }
    };


    const EmptyStateItem = ({ message }: { message: string }) => (
        <div className="text-center py-16 bg-card border border-dashed border-border rounded-xl">
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                <Briefcase className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-base font-display font-bold text-foreground mb-1">Inbox cleared!</h3>
            <p className="text-sm text-muted-foreground">{message}</p>
        </div>
    );

    return (
        <AppLayout>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="flex items-center justify-between mb-1">
                        <h1 className="text-2xl font-display font-bold text-foreground">Employer Portal</h1>
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                            Admin View
                        </Badge>
                    </div>
                    <p className="text-muted-foreground mb-8">Review and manage incoming student applications dynamically.</p>
                </motion.div>

                <Tabs defaultValue="pending">
                    <TabsList className="bg-card border border-border mb-8 w-full max-w-md grid grid-cols-2">
                        <TabsTrigger value="pending" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                            Needs Review ({pendingApps.length})
                        </TabsTrigger>
                        <TabsTrigger value="reviewed" className="font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                            Reviewed ({reviewedApps.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="pending" className="space-y-4">
                        {pendingApps.length > 0 ? (
                            pendingApps.map((app, i) => (
                                <motion.div
                                    key={app.internshipId}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-card rounded-xl border border-warning/30 p-6 flex flex-col md:flex-row md:items-start justify-between gap-6 shadow-sm ring-1 ring-warning/10"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h2 className="text-lg font-display font-bold text-foreground">{app.student.name || "Anonymous Applicant"}</h2>
                                            <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">Pending Review</Badge>
                                        </div>

                                        <p className="text-sm text-muted-foreground mb-4">
                                            Applied for: <span className="font-semibold text-foreground">{getInternshipTitle(app.internshipId)}</span>
                                        </p>

                                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-5">
                                            {app.student.email && (
                                                <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-md">
                                                    <Mail className="h-4 w-4" /> {app.student.email}
                                                </div>
                                            )}
                                            {app.student.phone && (
                                                <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-md">
                                                    <Phone className="h-4 w-4" /> {app.student.phone}
                                                </div>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Applicant Skills</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {app.student.skills && app.student.skills.length > 0 ? (
                                                    app.student.skills.map((skill: string) => (
                                                        <Badge key={skill} variant="secondary" className="bg-secondary text-secondary-foreground">
                                                            {skill}
                                                        </Badge>
                                                    ))
                                                ) : (
                                                    <span className="text-sm italic text-muted-foreground">No explicit skills listed.</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-full md:w-auto flex flex-col gap-3 shrink-0">
                                        <Button
                                            className="w-full md:w-40 gap-2 bg-success text-success-foreground hover:bg-success/90"
                                            onClick={() => handleStatusChange(app.internshipId, "Accepted")}
                                        >
                                            <CheckCircle2 className="h-4 w-4" /> Accept Applicant
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="w-full md:w-40 gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                                            onClick={() => handleStatusChange(app.internshipId, "Rejected")}
                                        >
                                            <XCircle className="h-4 w-4" /> Reject
                                        </Button>
                                        <Button variant="ghost" className="w-full md:w-40 gap-2 text-muted-foreground">
                                            <ExternalLink className="h-4 w-4" /> View Full Profile
                                        </Button>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <EmptyStateItem message="There are no pending applications that require your review." />
                        )}
                    </TabsContent>

                    <TabsContent value="reviewed" className="space-y-4">
                        {reviewedApps.length > 0 ? (
                            reviewedApps.map((app, i) => (
                                <motion.div
                                    key={app.internshipId}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`bg-card rounded-xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 opacity-75 hover:opacity-100 transition-opacity ${app.status === "Accepted" ? "border-success/30" : "border-destructive/30"
                                        }`}
                                >
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h2 className="text-base font-display font-medium text-foreground">{app.student.name || "Anonymous Applicant"}</h2>
                                            <Badge variant="outline" className={app.status === "Accepted" ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}>
                                                {app.status}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            <span className="font-semibold">{getInternshipTitle(app.internshipId)}</span>
                                        </p>
                                    </div>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleStatusChange(app.internshipId, "Waitlist")}
                                    >
                                        Move back to Pending
                                    </Button>
                                </motion.div>
                            ))
                        ) : (
                            <EmptyStateItem message="You haven't reviewed any applications yet." />
                        )}
                    </TabsContent>

                </Tabs>
            </div>
        </AppLayout>
    );
};

export default CompanyPOV;
