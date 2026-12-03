import type { Media } from "@repo/lib";

export interface User {
  id: string;
  public_id?: string;
  name: string;
  first_name?: string;
  last_name?: string | null;
  email: string;
  roles?: string[];
  /** @deprecated Soon to be deprecated. Use avatar_media instead */
  avatar?: string;
  avatar_media?: Media | null;
  phone?: string;
}

export interface ClientAccountMetadata {
  consultation_topics?: string[];
  specializations?: string[];
  professions?: string[];
  languages?: string[];
  communication_channel?: "chat" | "call" | "both";
  receive_daily_panchang?: boolean;
  [key: string]: unknown;
}

export interface ClientPreferences {
  languages?: string[];
  topics?: number[];
  specializations?: (string | number)[];
  professions?: number[];
  communication_channel?: "chat" | "call" | "both";
  receive_daily_panchang?: boolean;
  [key: string]: unknown;
}

export interface Client {
  id: string;
  public_id?: string;
  /** @deprecated uid has been renamed to public_id */
  uid?: string;
  name: string;
  first_name?: string;
  last_name?: string | null;
  email: string;
  /** @deprecated Soon to be deprecated. Use avatar_media instead */
  avatar?: string;
  avatar_media?: Media | null;
  phone?: string;
  preferences?: ClientPreferences | null;
  metadata?: ClientAccountMetadata | null;
}
