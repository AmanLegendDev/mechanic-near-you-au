"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
Lock,
Mail,
ShieldCheck,
ArrowRight,
} from "lucide-react";

export default function AdminLogin() {
const router = useRouter();

const [email, setEmail] = useState("");
const [password, setPassword] =
useState("");
const [error, setError] = useState("");
const [loading, setLoading] =
useState(false);

const handleLogin = async (e) => {
e.preventDefault();


setLoading(true);
setError("");

try {
  const res = await fetch(
    "/api/admin/login",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    setError(
      data.error ||
        "Invalid credentials"
    );
    setLoading(false);
    return;
  }

  router.push("/admin/dashboard");
} catch (error) {
  console.log(error);

  setError(
    "Something went wrong"
  );
  setLoading(false);
}


};

return ( <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4">


  {/* Background Glow */}
  <div className="absolute left-[-150px] top-[-150px] h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />

  <div className="absolute bottom-[-150px] right-[-150px] h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />

  {/* Login Card */}
  <div
    className="
      relative z-10
      w-full
      max-w-md
      rounded-3xl
      border
      border-white/10
      bg-white/5
      p-8
      backdrop-blur-xl
      shadow-[0_0_60px_rgba(37,99,235,0.15)]
    "
  >
    {/* Badge */}
    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-300">
      <ShieldCheck size={14} />
      SECURE ADMIN ACCESS
    </div>

    {/* Heading */}
    <h1 className="mt-6 text-4xl font-bold text-white">
      Mechanic Near You
    </h1>

    <p className="mt-2 text-zinc-400">
      Login to manage bookings,
      services and customer
      requests.
    </p>

    {/* Form */}
    <form
      onSubmit={handleLogin}
      className="mt-8 space-y-5"
    >
      <div className="relative">
        <Mail
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
        />

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-black/30
            py-4
            pl-12
            pr-4
            text-white
            outline-none
            transition
            focus:border-blue-500
          "
        />
      </div>

      <div className="relative">
        <Lock
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          required
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-black/30
            py-4
            pl-12
            pr-4
            text-white
            outline-none
            transition
            focus:border-blue-500
          "
        />
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="
          flex
          w-full
          items-center
          justify-center
          gap-2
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
          disabled:opacity-50
        "
      >
        {loading
          ? "Signing In..."
          : "Access Dashboard"}

        {!loading && (
          <ArrowRight size={18} />
        )}
      </button>
    </form>

    {/* Footer */}
    <div className="mt-8 border-t border-white/10 pt-5 text-center">
      <p className="text-xs text-zinc-400">
        Protected Admin Portal
      </p>
    </div>
  </div>
</section>


);
}
