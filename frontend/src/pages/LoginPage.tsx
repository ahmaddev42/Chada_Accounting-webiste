import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { FaEnvelope, FaLock } from "react-icons/fa";

const LoginPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(form.email, form.password);
    if (success) {
      toast({ title: "Login Successful", description: "Welcome to your dashboard." });
      navigate("/dashboard");
    } else {
      toast({ title: "Login Failed", description: "Invalid credentials.", variant: "destructive" });
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md mx-4">
        <div className="rounded-xl border border-border bg-white p-8 shadow-sm">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Welcome Back</h1>
            <p className="text-sm text-muted-foreground mt-2">Sign in to your Chada account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-input bg-white outline-none transition-colors focus:ring-2 focus:ring-accent/30 focus:border-accent"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-input bg-white outline-none transition-colors focus:ring-2 focus:ring-accent/30 focus:border-accent"
                />
              </div>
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
