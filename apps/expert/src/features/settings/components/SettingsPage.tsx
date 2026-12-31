"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Stack, Tabs, Title } from "@mantine/core";
import {
  Award,
  Briefcase,
  CreditCard,
  Image as ImageIcon,
  ListTodo,
  Shield,
  User,
} from "@repo/design/lucide";
import { notifications } from "@repo/design/mantine";
import { getErrorMessage } from "@repo/lib";
import { Loading } from "@repo/ui";
import { PersonalInfoForm } from "@/features/settings/personal-info";
import ExpertiseAvailability from "@/components/profile-management/ExpertiseAvailability";
import PortfolioGallery from "@/components/profile-management/PortfolioGallery";
import PayoutInfo from "@/components/profile-management/PayoutInfo";
import VerificationAndDocuments from "@/components/profile-management/VerificationAndDocuments";
import TodoList from "@/components/profile-management/TodoList";
import { ProfileSkeleton } from "@/components/dashboard/DashboardSkeletons";
import { useProfile, constructProfilePayload } from "@/hooks/useProfile";
import { uploadDocument, uploadVideo } from "@/lib/profile";
import type { DocumentItem, Profile } from "@/types/profile";
import classes from "./settings.module.css";

const SETTINGS_TABS = [
  { id: "about-expert", label: "About Expert", icon: User },
  { id: "expertise-pricing", label: "Expertise & Pricing", icon: Briefcase },
  { id: "portfolio-media", label: "Portfolio & Media", icon: ImageIcon },
  { id: "payout-bank", label: "Payout & Bank Info", icon: CreditCard },
  // { id: "kyc-documents", label: "KYC & Documents", icon: Shield },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "todo-list", label: "My Todo List", icon: ListTodo },
] as const;

type SettingsTabId = (typeof SETTINGS_TABS)[number]["id"];

function isValidTab(value: string | null): value is SettingsTabId {
  return SETTINGS_TABS.some((t) => t.id === value);
}

function SettingsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const {
    profile: fetchedProfile,
    isLoading,
    hasProfile,
    todos,
    updateSection,
    todoActions,
  } = useProfile();

  const tabFromUrl = searchParams.get("tab");
  const activeTab: SettingsTabId = isValidTab(tabFromUrl)
    ? tabFromUrl
    : "about-expert";

  const [editMode, setEditMode] = useState<string | null>(null);
  const [tempProfile, setTempProfile] = useState<Profile | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (fetchedProfile && !tempProfile) {
      setTempProfile(fetchedProfile);
    }
  }, [fetchedProfile, tempProfile]);

  const handleTabChange = (nextTab: string | null) => {
    if (!isValidTab(nextTab)) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", nextTab);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleEditClick = (section: string) => {
    setEditMode(section);
    setTempProfile(fetchedProfile || null);
  };

  const handleCancel = () => {
    setEditMode(null);
    if (tempProfile?.profilePic?.startsWith("blob:")) {
      URL.revokeObjectURL(tempProfile.profilePic);
    }
    setTempProfile(fetchedProfile || null);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    setTempProfile((prev) =>
      prev
        ? {
            ...prev,
            [name]: type === "number" ? Number(value) : value,
          }
        : null,
    );
  };

  const handleSave = async (
    section: string,
    updatedData?: Partial<Profile>,
  ) => {
    if (!tempProfile) return;
    setIsSaving(true);

    try {
      const dataToSave = updatedData
        ? { ...tempProfile, ...updatedData }
        : tempProfile;
      const payload = constructProfilePayload({
        ...dataToSave,
        profilePic: dataToSave.profilePic || "",
      });

      if (payload.name === fetchedProfile?.name) {
        delete (payload as Record<string, unknown>).name;
      }

      await updateSection({
        section,
        data: payload,
        isNew: !hasProfile,
      });

      setEditMode(null);
    } catch (error) {
      notifications.show({ message: getErrorMessage(error) || "Failed to save profile", color: "red" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadDoc = async (
    file: File,
    category?: "aadhar" | "pan" | "other",
    side?: "front" | "back",
  ) => {
    setIsSaving(true);
    const [data, error] = await uploadDocument(file);
    if (error) {
      notifications.show({ message: getErrorMessage(error) || "Upload failed", color: "red" });
      setIsSaving(false);
      return;
    }

    const newDoc: DocumentItem = {
      id: Date.now().toString(),
      name: file.name,
      type: file.type,
      url: data.fileUrl || data.url || data.path,
      category,
      side,
    };
    const updatedDocs = [...(fetchedProfile?.documents || []), newDoc];
    handleSave("documents", { documents: updatedDocs });
  };

  const handleProfilePicUpdate = async (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    setTempProfile((prev) =>
      prev ? { ...prev, profilePic: previewUrl } : null,
    );
  };

  if (isLoading || !fetchedProfile || !tempProfile) {
    return <ProfileSkeleton />;
  }

  return (
    <Stack gap="md">
      <Stack gap={4} hiddenFrom="md" className={classes.header}>
        <Title order={2} fz="xl" fw={700}>
          Settings
        </Title>
      </Stack>

      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        keepMounted={false}
        variant="unstyled"
        classNames={{
          list: classes.tabsList,
          tab: classes.tab,
          panel: classes.panel,
        }}
      >
        <Tabs.List aria-label="Settings sections">
          {SETTINGS_TABS.map((item) => {
            const Icon = item.icon;
            return (
              <Tabs.Tab
                key={item.id}
                value={item.id}
                leftSection={<Icon size={16} strokeWidth={1.9} />}
              >
                {item.label}
              </Tabs.Tab>
            );
          })}
        </Tabs.List>

        <Tabs.Panel value="about-expert">
          <PersonalInfoForm
            profile={fetchedProfile}
            onSaved={(values) => {
              setTempProfile((prev) =>
                prev
                  ? {
                      ...prev,
                      name: [values.first_name, values.last_name]
                        .filter(Boolean)
                        .join(" "),
                      gender: values.gender as Profile["gender"],
                      date_of_birth: values.date_of_birth || undefined,
                      phoneNumber: values.phoneNumber || "",
                      languages: (values.languages || "")
                        .split(",")
                        .map((l) => l.trim())
                        .filter(Boolean),
                      experience_in_years: Number(values.experience_in_years) || 0,
                      specialization: values.specialization || "",
                      about: values.about || "",
                      bio: values.bio || "",
                      houseNo: values.houseNo || "",
                      district: values.district || "",
                      state: values.state || "",
                      country: values.country || "",
                      pincode: values.pincode || "",
                    }
                  : prev,
              );
            }}
          />
        </Tabs.Panel>

        <Tabs.Panel value="expertise-pricing">
          <ExpertiseAvailability
            profile={fetchedProfile}
            tempProfile={tempProfile}
            isEditing={editMode === "pricing"}
            onEdit={() => handleEditClick("pricing")}
            onSave={() => handleSave("pricing")}
            onCancel={handleCancel}
            onChange={handleChange}
            onLanguageChange={(langs) =>
              setTempProfile((p) => (p ? { ...p, languages: langs } : null))
            }
            isActive
          />
        </Tabs.Panel>

        <Tabs.Panel value="portfolio-media">
          <PortfolioGallery
            images={fetchedProfile.gallery}
            videos={fetchedProfile.videos}
            introVideo={fetchedProfile.video || ""}
            tempIntroVideo={tempProfile.video || ""}
            isEditingIntro={editMode === "video"}
            onEditIntro={() => handleEditClick("video")}
            onSaveIntro={() => handleSave("portfolio")}
            onCancelIntro={handleCancel}
            onIntroVideoChange={handleChange}
            onUploadIntroVideo={async (f) => {
              setIsSaving(true);
              const [d, e] = await uploadVideo(f);
              if (!e)
                await handleSave("portfolio", { video: d.fileUrl || d.url });
              else {
                notifications.show({ message: getErrorMessage(e) || "Video upload failed", color: "red" });
                setIsSaving(false);
              }
            }}
            onRemoveIntro={() => handleSave("portfolio", { video: "" })}
            onAddImage={async (f) => {
              setIsSaving(true);
              const [d, e] = await uploadDocument(f);
              if (!e)
                await handleSave("portfolio", {
                  gallery: [...fetchedProfile.gallery, d.fileUrl || d.url],
                });
              else {
                notifications.show({ message: getErrorMessage(e) || "Image upload failed", color: "red" });
                setIsSaving(false);
              }
            }}
            onRemoveImage={(idx) =>
              handleSave("portfolio", {
                gallery: fetchedProfile.gallery.filter((_, i) => i !== idx),
              })
            }
            onAddVideo={(url) =>
              handleSave("portfolio", {
                videos: [...fetchedProfile.videos, url],
              })
            }
            onRemoveVideo={(idx) =>
              handleSave("portfolio", {
                videos: fetchedProfile.videos.filter((_, i) => i !== idx),
              })
            }
            onUploadVideoFile={async (f) => {
              setIsSaving(true);
              const [d, e] = await uploadVideo(f);
              if (!e)
                await handleSave("portfolio", {
                  videos: [...fetchedProfile.videos, d.fileUrl || d.url],
                });
              else {
                notifications.show({ message: getErrorMessage(e) || "Video upload failed", color: "red" });
                setIsSaving(false);
              }
            }}
            isActive
          />
        </Tabs.Panel>

        <Tabs.Panel value="payout-bank">
          <PayoutInfo isActive />
        </Tabs.Panel>

        <Tabs.Panel value="kyc-documents">
          <VerificationAndDocuments
            kycCompleted={fetchedProfile.kycCompleted}
            onStartKYC={() => notifications.show({ message: "KYC verification process initiated.", color: "blue" })}
            documents={fetchedProfile.documents || []}
            onUploadDocument={handleUploadDoc}
            onDeleteDocument={(id) =>
              handleSave("documents", {
                documents: fetchedProfile.documents?.filter((d) => d.id !== id),
              })
            }
            certificates={fetchedProfile.certificates || []}
            onUploadCertificate={async (f) => {
              setIsSaving(true);
              const [d, e] = await uploadDocument(f);
              if (!e)
                await handleSave("certificates", {
                  certificates: [
                    ...(fetchedProfile.certificates || []),
                    d.fileUrl || d.url,
                  ],
                });
              else {
                notifications.show({ message: getErrorMessage(e) || "Certificate upload failed", color: "red" });
                setIsSaving(false);
              }
            }}
            activeSection="kyc-documents"
          />
        </Tabs.Panel>

        <Tabs.Panel value="certificates">
          <VerificationAndDocuments
            kycCompleted={fetchedProfile.kycCompleted}
            onStartKYC={() => notifications.show({ message: "KYC verification process initiated.", color: "blue" })}
            documents={fetchedProfile.documents || []}
            onUploadDocument={handleUploadDoc}
            onDeleteDocument={(id) =>
              handleSave("documents", {
                documents: fetchedProfile.documents?.filter((d) => d.id !== id),
              })
            }
            certificates={fetchedProfile.certificates || []}
            onUploadCertificate={async (f) => {
              setIsSaving(true);
              const [d, e] = await uploadDocument(f);
              if (!e)
                await handleSave("certificates", {
                  certificates: [
                    ...(fetchedProfile.certificates || []),
                    d.fileUrl || d.url,
                  ],
                });
              else {
                notifications.show({ message: getErrorMessage(e) || "Certificate upload failed", color: "red" });
                setIsSaving(false);
              }
            }}
            activeSection="certificates"
          />
        </Tabs.Panel>

        <Tabs.Panel value="todo-list">
          <TodoList
            todos={todos}
            onAdd={(t: string) => {
              todoActions.add(t);
            }}
            onToggle={(id: string) => {
              const todo = todos.find((t) => t.id === id);
              if (todo) todoActions.toggle({ id, completed: !todo.completed });
            }}
            onDelete={(id: string) => {
              todoActions.remove(id);
            }}
            isActive
          />
        </Tabs.Panel>
      </Tabs>

      {isSaving && <Loading fullScreen />}
    </Stack>
  );
}

export function SettingsPage() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <SettingsContent />
    </Suspense>
  );
}
