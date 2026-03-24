import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const LoginPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Login", description: "Login functionality will be available soon." });
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-surface-alt">
      <div className="w-full max-w-md mx-4">
        <div className="rounded-lg border border-border bg-surface p-8 shadow-sm">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Welcome Back</h1>
            <p className="text-sm text-muted-foreground mt-2">Sign in to your Chada account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required placeholder="••••••••" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">Sign In</Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <a href="#" className="text-accent hover:underline">Forgot password?</a>
            <span className="mx-2">·</span>
            <a href="#" className="text-accent hover:underline">Sign up</a>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          <Link to="/" className="hover:underline">← Back to home</Link>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
