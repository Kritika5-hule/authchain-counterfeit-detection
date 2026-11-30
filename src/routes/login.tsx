import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Sparkles, Mail, Lock, User, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in · AuthChain Beauty" },
      { name: "description", content: "Sign in to your AuthChain Beauty account or create one in seconds." },
      { property: "og:title", content: "Sign in · AuthChain Beauty" },
      { property: "og:description", content: "Enter your verified beauty passport." },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  // Form State Inputs
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Feedback State
  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!email || !password || (mode === "signup" && !fullName)) {
      setStatus({ type: "error", msg: "Please fill in all required fields." });
      return;
    }

    try {
      if (mode === "signup") {
        // --- MONGODB BACKEND SIGNUP CALL ---
        const response = await fetch("http://localhost:5000/api/auth/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: fullName,
            email: email,
            password: password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setStatus({ type: "error", msg: data.error || "Signup failed on database." });
          return;
        }

        // Save session locally as backup
        localStorage.setItem("authchain_user", JSON.stringify(data.user));
        localStorage.setItem("authchain_is_logged_in", "true");

        setStatus({ type: "success", msg: "Account created & stored in MongoDB! Redirecting..." });

        setTimeout(() => {
          navigate({ to: "/" });
        }, 1200);

      } else {
        // --- MONGODB BACKEND SIGNIN CALL ---
        const response = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setStatus({ type: "error", msg: data.error || "Invalid credentials." });
          return;
        }

        // Save session locally
        localStorage.setItem("authchain_user", JSON.stringify(data.user));
        localStorage.setItem("authchain_is_logged_in", "true");

        setStatus({ type: "success", msg: "Welcome back! Verified via MongoDB." });

        setTimeout(() => {
          navigate({ to: "/" });
        }, 1000);
      }
    } catch (err) {
      console.error("Backend Connection Error:", err);
      setStatus({ 
        type: "error", 
        msg: "Cannot connect to Node.js server. Please ensure backend is running on port 5000." 
      });
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-140px)] max-w-6xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
      {/* Left panel */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-warm p-10 text-primary-foreground shadow-elegant hidden md:block">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.22em]">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> AuthChain Beauty
          </div>
          <h2 className="mt-6 font-display text-5xl leading-tight">A vanity built on trust.</h2>
          <p className="mt-4 text-primary-foreground/85">
            Sign in to track every verified product, unlock rewards, and shape the future of honest beauty.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {["Chain-sealed authenticity", "Personal scan history", "Rewards & trust score"].map((l) => (
              <li key={l} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {l}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Form Card */}
      <div className="rounded-[2rem] bg-card p-10 shadow-soft ring-1 ring-border">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl text-primary">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <div className="flex rounded-full bg-accent p-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setStatus(null);
              }}
              className={`px-3 py-1.5 rounded-full transition ${
                mode === "signin" ? "bg-card shadow-soft text-primary font-medium" : "text-muted-foreground"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setStatus(null);
              }}
              className={`px-3 py-1.5 rounded-full transition ${
                mode === "signup" ? "bg-card shadow-soft text-primary font-medium" : "text-muted-foreground"
              }`}
            >
              Sign up
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        {status && (
          <div
            className={`mt-6 flex items-center gap-2.5 rounded-xl p-3.5 text-xs ${
              status.type === "success"
                ? "bg-green-500/10 text-green-700 dark:text-green-400 border border-green-500/20"
                : "bg-destructive/10 text-destructive border border-destructive/20"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{status.msg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <Field
              icon={User}
              label="Full name"
              placeholder="Élodie Martin"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          )}
          <Field
            icon={Mail}
            label="Email"
            placeholder="you@maison.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Field
            icon={Lock}
            label="Password"
            placeholder="••••••••"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {mode === "signin" && (
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                <input type="checkbox" className="rounded border-input" /> Remember me
              </label>
              <a href="#" className="text-primary hover:text-gold">
                Forgot password?
              </a>
            </div>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-primary py-3.5 text-sm font-medium text-primary-foreground shadow-elegant hover:opacity-90 transition"
          >
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> or continue with <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              localStorage.setItem("authchain_user", JSON.stringify({ name: "Google User", email: "user@gmail.com" }));
              localStorage.setItem("authchain_is_logged_in", "true");
              navigate({ to: "/" });
            }}
            className="rounded-full border border-input bg-background py-2.5 text-sm text-primary hover:bg-accent transition"
          >
            Google
          </button>
          <button
            type="button"
            onClick={() => {
              localStorage.setItem("authchain_user", JSON.stringify({ name: "Apple User", email: "user@apple.com" }));
              localStorage.setItem("authchain_is_logged_in", "true");
              navigate({ to: "/" });
            }}
            className="rounded-full border border-input bg-background py-2.5 text-sm text-primary hover:bg-accent transition"
          >
            Apple
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          By continuing you agree to our{" "}
          <Link to="/about" className="underline hover:text-primary">
            terms
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  placeholder,
  type,
  value,
  onChange,
}: {
  icon: React.ElementType;
  label: string;
  placeholder: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1.5 relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
    </label>
  );
}