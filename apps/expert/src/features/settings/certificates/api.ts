import apiV2 from "@/api/apiV2";
import type { EnvelopeResult } from "@repo/safe-fetch";
import type { DocumentItem } from "@/types/profile";

export interface UploadedDocumentResponse {
  url?: string;
  fileUrl?: string;
  path?: string;
}

export function uploadCertificateFileApi(
  file: File,
): Promise<EnvelopeResult<UploadedDocumentResponse>> {
  const formData = new FormData();
  formData.append("file", file);
  return apiV2.post<UploadedDocumentResponse>(
    "/expert/account/upload",
    formData,
  );
}

export function updateCertificatesApi(
  certificates: string[],
): Promise<EnvelopeResult<Record<string, unknown>>> {
  return apiV2.patch<Record<string, unknown>>("/expert/account/certificates", {
    certificates,
  });
}

export function updateDocumentsApi(
  documents: DocumentItem[],
): Promise<EnvelopeResult<Record<string, unknown>>> {
  return apiV2.patch<Record<string, unknown>>("/expert/account/documents", {
    documents,
  });
}
