"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/components/AuthProvider";
import { useProfile } from "@/hooks/useProfile";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuthContext();
  const { profile, loading: profileLoading } = useProfile();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/");
    }
  }, [authLoading, router, user]);

  const isLoading = authLoading || profileLoading || !user;
  const isComplete = Boolean(profile?.school);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-6 text-zinc-100">
        <p className="text-sm text-zinc-400">Loading dashboard...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-12 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        {!isComplete ? (
          <Card className="border-amber-500/20 bg-amber-500/10">
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-amber-100">
                Complete your profile to get started
              </p>
              <Link
                href="/profile"
                className="inline-flex items-center rounded-full border border-amber-300/30 px-4 py-2 text-sm font-medium text-amber-50 transition-colors hover:bg-amber-400/10"
              >
                Go to profile
              </Link>
            </CardContent>
          </Card>
        ) : null}

        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome, {profile?.displayName || user.displayName || "there"}
          </h1>
          <p className="max-w-2xl text-zinc-400">
            {isComplete
              ? "Your profile is set. We'll build the full dashboard next."
              : "Let's finish setting up your profile so everything is ready."}
          </p>
        </div>
      </div>
    </main>
  );
}
