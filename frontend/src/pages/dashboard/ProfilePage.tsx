import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

interface ProfileFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

const ProfilePage = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ProfileFormData>({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 000-0000",
    address: "Toronto, Ontario, Canada",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // TODO: await fetch("/api/profile", { method: "PUT", body: JSON.stringify(form) });
      await new Promise((r) => setTimeout(r, 600));
      toast({ title: "Profile Updated", description: "Your profile has been saved successfully." });
    } catch {
      toast({ title: "Error", description: "Could not save profile.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">Profile</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage your personal information</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Avatar card */}
        <div className="rounded-xl border border-border bg-white p-6 flex flex-col items-center text-center">
          <div className="h-20 w-20 rounded-full bg-accent/10 flex items-center justify-center mb-4">
            <FaUser className="h-8 w-8 text-accent" />
          </div>
          <h3 className="font-semibold text-foreground">{form.name}</h3>
          <p className="text-sm text-muted-foreground mt-1">{form.email}</p>
          <span className="mt-3 text-xs bg-green-50 text-green-600 font-medium px-3 py-1 rounded-full">Active Client</span>

          <div className="w-full mt-6 space-y-3 text-left">
            {[
              { icon: FaEnvelope, value: form.email },
              { icon: FaPhone, value: form.phone },
              { icon: FaMapMarkerAlt, value: form.address },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                <span className="text-sm text-muted-foreground truncate">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Edit form */}
        <div className="md:col-span-2 rounded-xl border border-border bg-white p-6">
          <div className="flex items-center gap-2 mb-6">
            <FaEdit className="h-4 w-4 text-accent" />
            <h3 className="font-semibold text-foreground">Edit Information</h3>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { id: "name", label: "Full Name", type: "text", icon: FaUser, placeholder: "Your full name" },
              { id: "email", label: "Email Address", type: "email", icon: FaEnvelope, placeholder: "your@email.com" },
              { id: "phone", label: "Phone Number", type: "tel", icon: FaPhone, placeholder: "+1 (555) 000-0000" },
              { id: "address", label: "Address", type: "text", icon: FaMapMarkerAlt, placeholder: "City, Province, Country" },
            ].map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                <div className="relative">
                  <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    value={form[field.id as keyof ProfileFormData]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-input bg-white outline-none transition-colors focus:ring-2 focus:ring-accent/30 focus:border-accent"
                  />
                </div>
              </div>
            ))}
            <Button type="submit" variant="hero" size="sm" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
