import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import AppLayout from "@/components/AppLayout";
import { useNotification } from "@/context/NotificationContext";
import { toast } from "sonner";

const NotificationSettings = () => {
  const { prefs, updatePrefs } = useNotification();
  const [local, setLocal] = useState(prefs);

  const save = () => {
    updatePrefs(local);
    toast.success("Notification preferences saved");
  };

  const { send } = useNotification();
  const test = (type: "email" | "sms") => {
    const msg = `This is a test ${type} message`;
    send(type, msg);
    toast.success(`Test ${type} sent`);
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-display font-bold mb-4">Notification Settings</h1>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span>Email notifications</span>
            <Switch
              checked={local.enableEmail}
              onCheckedChange={(v) => setLocal((p) => ({ ...p, enableEmail: !!v }))}
            />
          </div>
          {local.enableEmail && (
            <div>
              <Input
                value={local.email}
                onChange={(e) => setLocal((p) => ({ ...p, email: e.target.value }))}
                placeholder="you@example.com"
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <span>SMS notifications</span>
            <Switch
              checked={local.enableSMS}
              onCheckedChange={(v) => setLocal((p) => ({ ...p, enableSMS: !!v }))}
            />
          </div>
          {local.enableSMS && (
            <div>
              <Input
                value={local.phone}
                onChange={(e) => setLocal((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+911234567890"
              />
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button onClick={save}>Save preferences</Button>
            {local.enableEmail && (
              <Button variant="outline" size="sm" onClick={() => test("email")}>Test Email</Button>
            )}
            {local.enableSMS && (
              <Button variant="outline" size="sm" onClick={() => test("sms")}>Test SMS</Button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default NotificationSettings;
