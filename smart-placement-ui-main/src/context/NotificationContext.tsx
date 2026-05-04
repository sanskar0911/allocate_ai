import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { API_BASE } from "@/lib/api";

export type NotificationType = "email" | "sms";

export interface NotificationEntry {
  id: string;
  type: NotificationType;
  to: string;
  message: string;
  timestamp: number;
}

export interface NotificationPrefs {
  email: string;
  phone: string;
  enableEmail: boolean;
  enableSMS: boolean;
}

interface NotificationContextType {
  prefs: NotificationPrefs;
  updatePrefs: (prefs: Partial<NotificationPrefs>) => void;
  history: NotificationEntry[];
  send: (type: NotificationType, message: string) => void;
  clearHistory: () => void;
}

const defaultPrefs: NotificationPrefs = {
  email: "",
  phone: "",
  enableEmail: false,
  enableSMS: false,
};

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [prefs, setPrefs] = useState<NotificationPrefs>(() => {
    const stored = localStorage.getItem("notificationPrefs");
    return stored ? JSON.parse(stored) : defaultPrefs;
  });

  const [history, setHistory] = useState<NotificationEntry[]>(() => {
    const stored = localStorage.getItem("notificationHistory");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("notificationPrefs", JSON.stringify(prefs));
  }, [prefs]);

  useEffect(() => {
    localStorage.setItem("notificationHistory", JSON.stringify(history));
  }, [history]);

  const updatePrefs = (partial: Partial<NotificationPrefs>) => {
    setPrefs((p) => ({ ...p, ...partial }));
  };

  const addEntry = (entry: NotificationEntry) => {
    setHistory((h) => [entry, ...h]);
  };

  const send = (type: NotificationType, message: string) => {
    const to = type === "email" ? prefs.email : prefs.phone;
    if (!to) return;

    const id = Date.now().toString();
    const timestamp = Date.now();
    addEntry({ id, type, to, message, timestamp });

    // optionally call backend
    fetch(`${API_BASE}/api/notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, to, message }),
    }).catch((e) => console.warn("notify failed", e));
  };

  const clearHistory = () => setHistory([]);

  return (
    <NotificationContext.Provider value={{ prefs, updatePrefs, history, send, clearHistory }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotification must be used within NotificationProvider");
  return ctx;
};
