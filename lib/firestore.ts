import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  type DocumentData,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { UserProfile } from "@/lib/types";

function mapUserProfileSnapshot(
  uid: string,
  data: DocumentData | undefined
): UserProfile | null {
  if (!data) {
    return null;
  }

  return {
    uid,
    displayName: data.displayName ?? "",
    email: data.email ?? "",
    photoURL: data.photoURL ?? "",
    school: data.school ?? "",
    department: data.department ?? "",
    itPlace: data.itPlace ?? "",
    supervisor: data.supervisor ?? "",
    createdAt: data.createdAt,
  };
}

export async function getUserProfile(uid: string) {
  const ref = doc(db, "users", uid);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return null;
  }

  return mapUserProfileSnapshot(uid, snapshot.data());
}

export async function saveUserProfile(
  uid: string,
  data: Partial<UserProfile>
) {
  const ref = doc(db, "users", uid);
  const existing = await getDoc(ref);
  const existingCreatedAt = existing.exists() ? existing.data().createdAt : null;

  await setDoc(
    ref,
    {
      ...data,
      uid,
      createdAt: data.createdAt ?? existingCreatedAt ?? serverTimestamp(),
    },
    { merge: true }
  );
}
