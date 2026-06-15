import type { Timestamp } from "firebase/firestore";

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  school: string;
  department: string;
  itPlace: string;
  supervisor: string;
  createdAt: Timestamp;
}

export type tsUserProfile = UserProfile;

export interface LogEntry {
  id: string;
  week: string;
  day: string;
  rawDescription: string;
  generatedText: string;
  createdAt: Timestamp;
}
