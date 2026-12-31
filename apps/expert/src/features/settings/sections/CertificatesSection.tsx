"use client";

import { useState, useTransition } from "react";
import { notify } from "@/lib/notify";
import { ActionIcon, Box, Button, FileButton } from "@mantine/core";
import {
  Award,
  ExternalLink,
  FileText,
  Trash2,
  Upload,
} from "@repo/design/lucide";
import { getErrorMessage } from "@repo/lib";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import type { DocumentItem } from "@/types/profile";
import {
  updateCertificatesApi,
  updateDocumentsApi,
  uploadCertificateFileApi,
} from "../certificates/api";
import classes from "./settings-sections.module.css";

function getLabelFromUrl(url: string, fallback: string): string {
  try {
    const pathname = new URL(url).pathname;
    const part = pathname.split("/").pop();
    return part ? decodeURIComponent(part) : fallback;
  } catch {
    return fallback;
  }
}

export interface CertificatesSectionProps {
  initialAccount: ExpertAccount;
}

/**
 * Certificates & Supporting Documents hydrated from server-fetched ExpertAccount
 * (no KYC / Aadhaar / PAN).
 */
export function CertificatesSection({
  initialAccount,
}: CertificatesSectionProps) {
  const raw = initialAccount as ExpertAccount & {
    certificates?: string[] | null;
    documents?: DocumentItem[] | null;
  };

  const [certificates, setCertificates] = useState<string[]>(() =>
    Array.isArray(raw.certificates) ? raw.certificates.filter(Boolean) : [],
  );
  const [documents, setDocuments] = useState<DocumentItem[]>(() =>
    Array.isArray(raw.documents) ? raw.documents : [],
  );
  const [isCertPending, startCertTransition] = useTransition();
  const [isDocPending, startDocTransition] = useTransition();

  const handleUploadCertificate = (file: File | null) => {
    if (!file) return;
    startCertTransition(async () => {
      const uploadRes = await uploadCertificateFileApi(file);
      if (!uploadRes.ok || !uploadRes.data) {
        notify.error(getErrorMessage(uploadRes.error) || "Certificate upload failed");
        return;
      }
      const url = uploadRes.data.fileUrl || uploadRes.data.url || "";
      if (!url) return;
      const next = [...certificates, url];
      const saveRes = await updateCertificatesApi(next);
      if (!saveRes.ok) {
        notify.error(getErrorMessage(saveRes.error) || "Failed to save certificate");
      } else {
        setCertificates(next);
        notify.success("Certificate uploaded");
      }
    });
  };

  const handleUploadSupportingDoc = (file: File | null) => {
    if (!file) return;
    startDocTransition(async () => {
      const uploadRes = await uploadCertificateFileApi(file);
      if (!uploadRes.ok || !uploadRes.data) {
        notify.error(getErrorMessage(uploadRes.error) || "Document upload failed");
        return;
      }
      const newDoc: DocumentItem = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type,
        url: uploadRes.data.fileUrl || uploadRes.data.url || uploadRes.data.path || "",
        category: "other",
      };
      const next = [...documents, newDoc];
      const saveRes = await updateDocumentsApi(next);
      if (!saveRes.ok) {
        notify.error(getErrorMessage(saveRes.error) || "Failed to save document");
      } else {
        setDocuments(next);
        notify.success("Document uploaded");
      }
    });
  };

  return (
    <Box className={classes.dualGrid}>
      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Box className={classes.sectionHeading}>
            <h2 className={classes.sectionTitle}>Certificates &amp; Credentials</h2>
            <p className={classes.sectionDesc}>
              Upload diplomas, certifications, or accreditation letters (PDF, PNG, JPG, or WebP).
            </p>
          </Box>
          <FileButton
            onChange={handleUploadCertificate}
            accept="application/pdf,image/png,image/jpeg,image/webp"
          >
            {(props) => (
              <Button
                {...props}
                color="orange"
                size="xs"
                radius="md"
                loading={isCertPending}
                leftSection={<Upload size={14} />}
              >
                Upload certificate
              </Button>
            )}
          </FileButton>
        </Box>

        {certificates.length === 0 ? (
          <Box className={classes.emptyState}>
            No certificates uploaded yet.
          </Box>
        ) : (
          <Box className={classes.rowList}>
            {certificates.map((url, idx) => (
              <Box key={`${url}-${idx}`} className={classes.listRow}>
                <Box className={classes.listRowMain}>
                  <Box className={classes.rowIconTile} aria-hidden>
                    <Award size={16} strokeWidth={1.85} />
                  </Box>
                  <Box className={classes.rowText}>
                    <p className={classes.rowTitle}>
                      {getLabelFromUrl(url, `Certificate ${idx + 1}`)}
                    </p>
                    <p className={classes.rowSub}>Certificate</p>
                  </Box>
                </Box>
                <Box className={classes.rowActions}>
                  <ActionIcon
                    component="a"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    variant="subtle"
                    color="stone"
                    radius="md"
                    aria-label={`View certificate ${idx + 1}`}
                  >
                    <ExternalLink size={16} />
                  </ActionIcon>
                  <ActionIcon
                    variant="subtle"
                    color="danger"
                    radius="md"
                    aria-label={`Remove certificate ${idx + 1}`}
                    onClick={() => {
                      startCertTransition(async () => {
                        const next = certificates.filter((_, i) => i !== idx);
                        const saveRes = await updateCertificatesApi(next);
                        if (!saveRes.ok) {
                          notify.error(getErrorMessage(saveRes.error) ||
                              "Failed to remove certificate");
                        } else {
                          setCertificates(next);
                          notify.success("Certificate removed");
                        }
                      });
                    }}
                  >
                    <Trash2 size={16} />
                  </ActionIcon>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Box className={classes.sectionHeading}>
            <h2 className={classes.sectionTitle}>Supporting Documents</h2>
            <p className={classes.sectionDesc}>
              Optional letters of recommendation, publications, or training records.
            </p>
          </Box>
          <FileButton
            onChange={handleUploadSupportingDoc}
            accept="application/pdf,image/png,image/jpeg,image/webp"
          >
            {(props) => (
              <Button
                {...props}
                variant="default"
                size="xs"
                radius="md"
                loading={isDocPending}
                leftSection={<Upload size={14} />}
              >
                Upload document
              </Button>
            )}
          </FileButton>
        </Box>

        {documents.length === 0 ? (
          <Box className={classes.emptyState}>
            No supporting documents uploaded yet.
          </Box>
        ) : (
          <Box className={classes.rowList}>
            {documents.map((doc) => (
              <Box key={doc.id} className={classes.listRow}>
                <Box className={classes.listRowMain}>
                  <Box className={classes.rowIconTile} aria-hidden>
                    <FileText size={16} strokeWidth={1.85} />
                  </Box>
                  <Box className={classes.rowText}>
                    <p className={classes.rowTitle}>
                      {doc.name || getLabelFromUrl(doc.url, "Document")}
                    </p>
                    <p className={classes.rowSub}>Supporting document</p>
                  </Box>
                </Box>
                <Box className={classes.rowActions}>
                  <ActionIcon
                    component="a"
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer"
                    variant="subtle"
                    color="stone"
                    radius="md"
                    aria-label={`View ${doc.name || "document"}`}
                  >
                    <ExternalLink size={16} />
                  </ActionIcon>
                  <ActionIcon
                    variant="subtle"
                    color="danger"
                    radius="md"
                    aria-label={`Remove ${doc.name || "document"}`}
                    onClick={() => {
                      startDocTransition(async () => {
                        const next = documents.filter((d) => d.id !== doc.id);
                        const saveRes = await updateDocumentsApi(next);
                        if (!saveRes.ok) {
                          notify.error(getErrorMessage(saveRes.error) ||
                              "Failed to remove document");
                        } else {
                          setDocuments(next);
                          notify.success("Document removed");
                        }
                      });
                    }}
                  >
                    <Trash2 size={16} />
                  </ActionIcon>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
