"use client";

import { useCallback, useEffect, useState } from "react";
import type { UserProfile } from "@/lib/types";
import { getUserProfile } from "@/lib/firestore";
import { useAuthContext } from "@/components/AuthProvider";

export function useProfile() {
  const { user, loading: authLoading } = useAuthContext();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return null;
    }

    setLoading(true);
    try {
      const currentProfile = await getUserProfile(user.uid);
      setProfile(currentProfile);
      return currentProfile;
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    void refetch();
  }, [authLoading, refetch]);

  return { profile, loading: authLoading || loading, refetch };
}
