"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ShieldCheck } from "lucide-react";

export default function AdminLogin() {
const router = useRouter();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

const handleLogin = (e) => {
e.preventDefault();


const ADMIN_ID = "admin@mechanicnearyou.com";
const ADMIN_PASSWORD = "Admin@2025";

if (
  email === ADMIN_ID &&
  password === ADMIN_PASSWORD
) {
  localStorage.setItem("admin", "true");
  router.push("/admin/dashboard");
} else {
  setError("Invalid Email or Password");
}


};

return ( <section className="relative min-h-screen overflow-hidden flex items-center justify-center px-4">


  {/* Background */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('/hero-bg.jpg')",
    }}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/80" />

  {/* Blue Glow */}
  <div className="absolute left-[-150px] top-[-150px] h-[350px] w-[350px] rounded-full bg-blue-600/10 blur-[120px]" />

  <div className="relative z-10 w-full max-w-md">
    
    {/* Card */}
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-[0_0_60px_rgba(37,99,235,0.15)]">

      {/* Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-[0.25em] text-blue-300">
        <ShieldCheck size={14} />
        ADMIN ACCESS
      </div>

      {/* Heading */}
      <h1 className="mt-5 text-4xl font-bold text-white">
        Mechanic Near You
      </h1>

      <p className="mt-2 text-zinc-400">
        Secure dashboard access for managing services and orders.
      </p>

      {/* Demo Credentials */}
      <div className="mt-5 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4">
        <p className="text-xs uppercase tracking-widest text-blue-300">
          Demo Credentials
        </p>

        <p className="mt-2 text-sm text-zinc-300">
          admin@mechanicnearyou.com
        </p>

        <p className="text-sm text-zinc-300">
          Admin@2025
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleLogin}
        className="mt-6 space-y-4"
      >
        <div className="relative">
          <Mail
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-white/5
              py-4
              pl-12
              pr-4
              text-white
              outline-none
              placeholder:text-zinc-500
              focus:border-blue-500
            "
          />
        </div>

        <div className="relative">
          <Lock
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-white/5
              py-4
              pl-12
              pr-4
              text-white
              outline-none
              placeholder:text-zinc-500
              focus:border-blue-500
            "
          />
        </div>

        {error && (
          <p className="text-sm text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="
            w-full
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-blue-500
            py-4
            font-semibold
            text-white
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-[0_0_40px_rgba(37,99,235,0.45)]
          "
        >
          Access Dashboard
        </button>
      </form>
    </div>
  </div>
</section>


);
}
