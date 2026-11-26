"use client";

import apiV2 from "@/api/apiV2";

export interface DossierFavTopic {
  id: number;
  title: string;
  slug: string;
}

export interface ConsultationNoteEntry {
  id: string;
  text: string;
  createdAt: string;
}

export interface ExpertSessionDossier {
  consultationId: number;
  client: {
    id: number;
    name: string;
    avatar: string | null;
    gender: string;
    dateOfBirth: string | null;
    timeOfBirth: string | null;
    placeOfBirth: string | null;
    rashi: string | null;
    nakshatra: string | null;
    lagna: string | null;
    favTopics: DossierFavTopic[];
  };
  notes: {
    note: string;
    entries: ConsultationNoteEntry[];
    tags: string[];
    updatedAt: string | null;
  };
}

export interface TaxonomyTag {
  id: number;
  name: string;
}

export interface QuickQuestionItem {
  id: number;
  question: string;
  sortOrder: number;
}

/**
 * Fetches client Vedic dossier, favorite topics, and saved notes for a consultation.
 */
export async function getSessionDossier(consultationId: number) {
  return apiV2.get<ExpertSessionDossier>(
    `/expert/consultations/${consultationId}/dossier`,
  );
}

/**
 * Upserts astrologer consultation notes and/or lowercased tag strings.
 */
export async function saveConsultationNotes(
  consultationId: number,
  payload: {
    note?: string;
    entries?: ConsultationNoteEntry[];
    tags?: string[];
  },
) {
  return apiV2.put<{
    note: string;
    entries: ConsultationNoteEntry[];
    tags: string[];
    updatedAt: string;
  }>(`/expert/consultations/${consultationId}/notes`, payload);
}

/**
 * Lists canonical lowercased tags from `taxonomy.tags`.
 */
export async function listTaxonomyTags(query?: string) {
  return apiV2.get<TaxonomyTag[]>("/expert/tags", {
    params: query ? { q: query } : undefined,
  });
}

/**
 * Creates or returns a canonical lowercased tag in `taxonomy.tags`.
 */
export async function createTaxonomyTag(name: string) {
  return apiV2.post<TaxonomyTag>("/expert/tags", { name });
}

/**
 * Lists quick questions linked to the authenticated expert.
 */
export async function listQuickQuestions() {
  return apiV2.get<QuickQuestionItem[]>("/expert/quick-questions");
}

/**
 * Adds a quick question to `taxonomy.quick_questions` and links it to the expert.
 */
export async function addQuickQuestion(question: string) {
  return apiV2.post<QuickQuestionItem>("/expert/quick-questions", { question });
}

/**
 * Unlinks a quick question from the authenticated expert.
 */
export async function removeQuickQuestion(id: number) {
  return apiV2.delete<boolean>(`/expert/quick-questions/${id}`);
}
