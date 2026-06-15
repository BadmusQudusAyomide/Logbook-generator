"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { UserProfile } from "@/lib/types";
import { saveUserProfile } from "@/lib/firestore";
import { useAuthContext } from "@/components/AuthProvider";
import { useProfile } from "@/hooks/useProfile";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

type ProfileFormState = Pick<
  UserProfile,
  "displayName" | "school" | "department" | "itPlace" | "supervisor"
>;

const initialFormState: ProfileFormState = {
  displayName: "",
  school: "",
  department: "",
  itPlace: "",
  supervisor: "",
};

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuthContext();
  const { profile, loading: profileLoading } = useProfile();
  const [form, setForm] = useState<ProfileFormState>(initialFormState);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/");
    }
  }, [authLoading, router, user]);

  useEffect(() => {
    setForm({
      displayName: profile?.displayName || user?.displayName || "",
      school: profile?.school || "",
      department: profile?.department || "",
      itPlace: profile?.itPlace || "",
      supervisor: profile?.supervisor || "",
    });
  }, [profile, user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;

    setSaving(true);
    try {
      await saveUserProfile(user.uid, {
        uid: user.uid,
        displayName: form.displayName.trim() || user.displayName || "",
        email: user.email || "",
        photoURL: user.photoURL || "",
        school: form.school.trim(),
        department: form.department.trim(),
        itPlace: form.itPlace.trim(),
        supervisor: form.supervisor.trim(),
      });
      router.replace("/dashboard");
    } finally {
      setSaving(false);
    }
  }

  if (authLoading || profileLoading || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-6 text-zinc-100">
        <p className="text-sm text-zinc-400">Loading profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 py-12 text-zinc-100">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-3xl items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Profile Setup</CardTitle>
            <CardDescription>
              Tell us a little about your SIWES placement so we can personalize
              your logbook.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="displayName">Full Name</Label>
                <Input
                  id="displayName"
                  value={form.displayName}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      displayName: event.target.value,
                    }))
                  }
                  placeholder="Full Name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="school">School</Label>
                <Input
                  id="school"
                  value={form.school}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      school: event.target.value,
                    }))
                  }
                  placeholder="e.g. Osun State University"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  value={form.department}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      department: event.target.value,
                    }))
                  }
                  placeholder="e.g. Software Engineering"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="itPlace">IT Place / Company Name</Label>
                <Input
                  id="itPlace"
                  value={form.itPlace}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      itPlace: event.target.value,
                    }))
                  }
                  placeholder="Company / organization name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supervisor">Supervisor Name</Label>
                <Input
                  id="supervisor"
                  value={form.supervisor}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      supervisor: event.target.value,
                    }))
                  }
                  placeholder="Supervisor name"
                />
              </div>

              <div className="pt-2">
                <Button type="submit" size="lg" className="w-full" disabled={saving}>
                  {saving ? "Saving..." : "Save and Continue"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
