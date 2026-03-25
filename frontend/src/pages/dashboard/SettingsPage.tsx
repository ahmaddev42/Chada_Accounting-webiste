import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FaBell, FaLock, FaShieldAlt, FaEnvelope } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

const SettingsPage = () => {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState({
    email: true,
    documents: true,
    reports: false,
    updates: true,
  });
  const [passwords, setPasswords] = useState({ current: "", newPass: "", confirm: "" });

  const handleNotifSave = () => {
    toast({ title: "Settings Saved", description: "Notification preferences updated." });
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.newPass !== passwords.confirm) {
      toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
      return;
    }
    toast({ title: "Password Updated", description: "Your password has been changed." });
    setPasswords({ current: "", newPass: "", confirm: "" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Settings</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage your account preferences</p>
      </div>

      {/* Notifications */}
      <div className="rounded-xl border border-border bg-white p-6">
        <div className="flex items-center gap-2 mb-5">
          <FaBell className="h-4 w-4 text-accent" />
          <h3 className="font-semibold text-foreground">Notification Preferences</h3>
        </div>
        <div className="space-y-4">
          {[
            { key: "email", label: "Email Notifications", desc: "Receive updates via email" },
            { key: "documents", label: "Document Alerts", desc: "Notify when new documents are ready" },
            { key: "reports", label: "Report Notifications", desc: "Notify when reports are generated" },
            { key: "updates", label: "Service Updates", desc: "Notify on service status changes" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <button
                onClick={() => setNotifications((prev) => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors
                  ${notifications[item.key as keyof typeof notifications] ? "bg-accent" : "bg-slate-200"}`}
              >
                <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform
                  ${notifications[item.key as keyof typeof notifications] ? "translate-x-4" : "translate-x-1"}`} />
              </button>
            </div>
          ))}
        </div>
        <Button variant="hero" size="sm" className="mt-4" onClick={handleNotifSave}>Save Preferences</Button>
      </div>

      {/* Change Password */}
      <div className="rounded-xl border border-border bg-white p-6">
        <div className="flex items-center gap-2 mb-5">
          <FaLock className="h-4 w-4 text-accent" />
          <h3 className="font-semibold text-foreground">Change Password</h3>
        </div>
        <form onSubmit={handlePasswordSave} className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Current Password</label>
            <input type="password" value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
            <input type="password" value={passwords.newPass}
              onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Confirm New Password</label>
            <input type="password" value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="••••••••" />
          </div>
          <Button type="submit" variant="hero" size="sm">Update Password</Button>
        </form>
      </div>

      {/* Security */}
      <div className="rounded-xl border border-border bg-white p-6">
        <div className="flex items-center gap-2 mb-5">
          <FaShieldAlt className="h-4 w-4 text-accent" />
          <h3 className="font-semibold text-foreground">Security</h3>
        </div>
        <div className="space-y-3">
          {[
            { icon: FaEnvelope, label: "Email verified", status: "Verified", color: "text-green-600 bg-green-50" },
            { icon: FaShieldAlt, label: "Two-factor authentication", status: "Not enabled", color: "text-orange-500 bg-orange-50" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">{item.label}</span>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${item.color}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
