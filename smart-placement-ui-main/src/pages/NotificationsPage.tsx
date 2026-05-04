import { useNotification } from "@/context/NotificationContext";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

const NotificationsPage = () => {
  const { history, clearHistory } = useNotification();

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-display font-bold">Notification History</h1>
          <Button variant="destructive" size="sm" onClick={clearHistory}>
            Clear
          </Button>
        </div>
        {history.length === 0 ? (
          <p className="text-muted-foreground">No notifications yet.</p>
        ) : (
          <ul className="space-y-4">
            {history.map((n) => (
              <li key={n.id} className="bg-card p-4 rounded-xl border border-border">
                <div className="flex justify-between">
                  <span className="font-medium capitalize">{n.type}</span>
                  <span className="text-xs text-muted-foreground">
                    {format(n.timestamp, "PPpp")}
                  </span>
                </div>
                <div className="mt-1 text-sm">To: {n.to}</div>
                <div className="mt-1 text-xs text-muted-foreground">{n.message}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppLayout>
  );
};

export default NotificationsPage;
