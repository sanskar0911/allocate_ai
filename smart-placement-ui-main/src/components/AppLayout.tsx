import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Search, LayoutDashboard, User, LogOut, Sparkles, Menu, X, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home", to: "/home", icon: Home },
  { label: "Search", to: "/search", icon: Search },
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Notifications", to: "/notifications", icon: Bell },
];

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link to="/home" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground text-lg hidden sm:inline">AllocateAI</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link key={item.to} to={item.to}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`gap-2 font-medium ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/profile-setup">
              <Button variant="ghost" size="sm" className="text-muted-foreground gap-2 hidden sm:flex">
                <User className="h-4 w-4" /> Profile
              </Button>
            </Link>
            <Link to="/notification-settings">
              <Button variant="ghost" size="sm" className="text-muted-foreground gap-2 hidden sm:flex">
                <Bell className="h-4 w-4" /> Notifications
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-muted-foreground gap-2 hidden sm:flex">
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </Link>
            <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card p-4 space-y-1">
            {navItems.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
                  <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${active ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}>
                    <item.icon className="h-4 w-4" /> {item.label}
                  </div>
                </Link>
              );
            })}
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground">
                <LogOut className="h-4 w-4" /> Logout
              </div>
            </Link>
          </div>
        )}
      </header>

      <main>{children}</main>
    </div>
  );
};

export default AppLayout;
