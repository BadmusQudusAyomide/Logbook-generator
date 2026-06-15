"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/components/AuthProvider";
import { setAuthCookie } from "@/lib/auth-cookie";
import { auth } from "@/lib/firebase";

export default function Home() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuthContext();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      router.replace("/dashboard");
    }
  }, [router, user]);

  async function handleGoogleSignIn() {
    setSigningIn(true);
    setError(null);

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();
      setAuthCookie(token);
      router.replace("/dashboard");
    } catch {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setSigningIn(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.06),transparent_30%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <section className="relative mx-auto flex min-h-screen max-w-5xl items-center px-6 py-16">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
              SIWES Log Generator
            </div>

            <div className="space-y-4">
              <h1 className="max-w-xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                SIWES Log Generator
              </h1>
              <p className="max-w-lg text-lg leading-8 text-zinc-400">
                Stop staring at blank logbook pages.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                onClick={handleGoogleSignIn}
                disabled={signingIn || authLoading}
                className="w-full sm:w-auto"
                size="lg"
              >
                {signingIn || authLoading
                  ? "Signing in..."
                  : "Continue with Google"}
              </Button>
            </div>

            {error ? (
              <p className="text-sm text-red-400" role="alert">
                {error}
              </p>
            ) : null}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="space-y-4">
              <div className="h-2 w-24 rounded-full bg-white/20" />
              <div className="space-y-3">
                <div className="h-4 w-3/4 rounded-full bg-white/10" />
                <div className="h-4 w-5/6 rounded-full bg-white/10" />
                <div className="h-4 w-2/3 rounded-full bg-white/10" />
              </div>
              <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-5">
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/10" />
                  <div className="space-y-2">
                    <div className="h-3 w-28 rounded-full bg-white/10" />
                    <div className="h-3 w-20 rounded-full bg-white/10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full rounded-full bg-white/10" />
                  <div className="h-3 w-5/6 rounded-full bg-white/10" />
                  <div className="h-3 w-2/3 rounded-full bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
