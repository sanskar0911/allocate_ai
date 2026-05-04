import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Internship } from "@/data/internships";
import { useNotification } from "./NotificationContext";

export type ApplicationStatus = "Waitlist" | "Accepted" | "Rejected";

export interface Application {
    internshipId: string;
    status: ApplicationStatus;
    student: any; // Profile Form JSON Data
}

interface SelectionContextType {
    selectedInternships: Internship[];
    toggleSelection: (internship: Internship) => void;
    clearSelection: () => void;
    applications: Application[];
    applyForInternship: (internshipId: string) => void;
    updateApplicationStatus: (internshipId: string, status: ApplicationStatus) => void;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

export const SelectionProvider = ({ children }: { children: ReactNode }) => {
    const [selectedInternships, setSelectedInternships] = useState<Internship[]>([]);
    const [applications, setApplications] = useState<Application[]>(() => {
        const savedApps = localStorage.getItem("smartPlacementApplications");
        return savedApps ? JSON.parse(savedApps) : [];
    });

    useEffect(() => {
        localStorage.setItem("smartPlacementApplications", JSON.stringify(applications));
    }, [applications]);

    // Listen for changes from other tabs horizontally
    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "smartPlacementApplications" && e.newValue) {
                setApplications(JSON.parse(e.newValue));
            }
        };

        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const toggleSelection = (internship: Internship) => {
        setSelectedInternships((prev) => {
            const isSelected = prev.some((i) => i.id === internship.id);
            if (isSelected) {
                return prev.filter((i) => i.id !== internship.id);
            }
            if (prev.length >= 5) {
                return prev;
            }
            return [...prev, internship];
        });
    };

    const clearSelection = () => {
        setSelectedInternships([]);
    };

    const { send } = useNotification();

    const applyForInternship = (internshipId: string) => {
        if (applications.some(app => app.internshipId === internshipId)) return;

        const savedData = localStorage.getItem("userProfileData");
        const student = savedData ? JSON.parse(savedData) : { name: "Test Student", skills: ["Python"] };

        setApplications(prev => [
            ...prev,
            { internshipId, status: "Waitlist", student }
        ]);

        // notify user that application is submitted
        send("email", `You applied for internship ID ${internshipId}`);
        send("sms", `You applied for internship ID ${internshipId}`);
    };

    const updateApplicationStatus = (internshipId: string, status: ApplicationStatus) => {
        setApplications(prev => {
            const newApps = prev.map(app =>
                app.internshipId === internshipId ? { ...app, status } : app
            );
            return [...newApps];
        });
    };

    return (
        <SelectionContext.Provider value={{
            selectedInternships,
            toggleSelection,
            clearSelection,
            applications,
            applyForInternship,
            updateApplicationStatus
        }}>
            {children}
        </SelectionContext.Provider>
    );
};

export const useSelection = () => {
    const context = useContext(SelectionContext);
    if (context === undefined) {
        throw new Error("useSelection must be used within a SelectionProvider");
    }
    return context;
};
