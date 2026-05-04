import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// helper to lookup internship title by id
import { mockInternships } from "@/data/internships";

export function getInternshipTitle(id: string) {
  const internship = mockInternships.find(i => i.id === id);
  return internship ? internship.title : "Unknown Internship";
}
