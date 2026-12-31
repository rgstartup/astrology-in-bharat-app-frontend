"use client";

import { useEffect, useState } from "react";
import { useFormatter } from "next-intl";
import {
  ActionIcon,
  Button,
  Collapse,
  Combobox,
  Group,
  Paper,
  Pill,
  Stack,
  Tabs,
  Text,
  TextInput,
  Title,
  UnstyledButton,
  useCombobox,
} from "@mantine/core";
import { useDisclosure, useListState } from "@mantine/hooks";
import { Plus, Trash2 } from "@repo/design/lucide";
import { notifications } from "@repo/design/mantine";
import {
  createTaxonomyTag,
  listTaxonomyTags,
  saveConsultationNotes,
  type ConsultationNoteEntry,
  type QuickQuestionItem,
  type TaxonomyTag,
} from "../../api/session-workspace.api";
import styles from "./session-workspace.module.css";

type NoteSaveState = "idle" | "saving" | "saved" | "error";

interface SessionAstrologerToolsProps {
  consultationId: number | null;
  initialNote: string;
  initialEntries: ConsultationNoteEntry[];
  initialTags: string[];
  quickQuestions: QuickQuestionItem[];
  onInsertQuickQuestion: (questionText: string) => void;
  onAddQuickQuestion: (questionText: string) => Promise<boolean>;
  onRemoveQuickQuestion: (id: number) => Promise<void>;
}

function NoteSaveStatusBadge({
  state,
  onRetry,
}: {
  state: NoteSaveState;
  onRetry: () => void;
}) {
  const pillBase = {
    fontSize: 12,
    fontWeight: 600,
    padding: "4px 10px",
    height: "auto",
    lineHeight: 1.2,
  };

  if (state === "saving") {
    return (
      <div aria-live="polite">
        <Pill
          styles={{
            root: {
              ...pillBase,
              backgroundColor: "var(--session-brown-100)",
              border: "1px solid var(--session-brown-200)",
              color: "var(--session-brown-600)",
            },
          }}
        >
          Saving...
        </Pill>
      </div>
    );
  }
  if (state === "saved") {
    return (
      <div aria-live="polite">
        <Pill
          styles={{
            root: {
              ...pillBase,
              backgroundColor: "#E6F4EA",
              border: "1px solid #A7F3D0",
              color: "#17612E",
            },
          }}
        >
          Saved just now
        </Pill>
      </div>
    );
  }
  if (state === "error") {
    return (
      <div aria-live="polite">
        <UnstyledButton type="button" onClick={onRetry} aria-label="Retry saving notes">
          <Pill
            styles={{
              root: {
                ...pillBase,
                backgroundColor: "#FDE8E8",
                border: "1px solid #FCA5A5",
                color: "#B42318",
                cursor: "pointer",
              },
            }}
          >
            Save failed (Retry)
          </Pill>
        </UnstyledButton>
      </div>
    );
  }
  return (
    <div aria-live="polite">
      <Pill
        styles={{
          root: {
            ...pillBase,
            backgroundColor: "var(--session-brown-100)",
            border: "1px solid var(--session-brown-200)",
            color: "var(--session-brown-600)",
          },
        }}
      >
        Auto-save
      </Pill>
    </div>
  );
}

function TagBadgesList({
  tags,
  onRemove,
}: {
  tags: string[];
  onRemove: (tagName: string) => void;
}) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <>
      {tags.map((tag) => (
        <Pill
          key={tag}
          size="sm"
          withRemoveButton
          onRemove={() => onRemove(tag)}
          removeButtonProps={{ "aria-label": `Remove ${tag}` }}
          styles={{
            root: {
              backgroundColor: "var(--session-surface)",
              color: "var(--session-brown-900)",
              border: "1px solid var(--session-brown-200)",
              fontSize: 13,
              fontWeight: 600,
            },
            remove: {
              color: "var(--session-brown-600)",
              cursor: "pointer",
            },
          }}
        >
          {tag}
        </Pill>
      ))}
    </>
  );
}

function AddTagCombobox({
  availableTags,
  selectedTags,
  disabled,
  onSelectTag,
}: {
  availableTags: TaxonomyTag[];
  selectedTags: string[];
  disabled: boolean;
  onSelectTag: (tagName: string) => void;
}) {
  const [search, setSearch] = useState("");
  const combobox = useCombobox({
    onDropdownClose: () => {
      combobox.resetSelectedOption();
      setSearch("");
    },
  });

  const normalizedQuery = search.trim().toLowerCase();
  const filteredOptions = availableTags
    .map((t) => t.name)
    .filter(
      (name) =>
        !selectedTags.includes(name) &&
        (!normalizedQuery || name.includes(normalizedQuery)),
    );

  const exactMatch =
    availableTags.some((t) => t.name === normalizedQuery) ||
    selectedTags.includes(normalizedQuery);
  const canCreate = Boolean(normalizedQuery) && !exactMatch;

  return (
    <Combobox
      store={combobox}
      width={240}
      position="bottom-start"
      withinPortal
      zIndex={400}
      onOptionSubmit={(val) => {
        const nextName = val === "__create__" ? normalizedQuery : val;
        if (nextName) {
          onSelectTag(nextName);
        }
        combobox.closeDropdown();
      }}
    >
      <Combobox.Target>
        <button
          type="button"
          disabled={disabled}
          className={styles.addTagGhostButton}
          onClick={() => combobox.toggleDropdown()}
        >
          <Plus size={14} aria-hidden />
          <span>Add tag</span>
        </button>
      </Combobox.Target>

      <Combobox.Dropdown
        styles={{
          dropdown: {
            backgroundColor: "#FFFEFB",
            border: "1px solid #C5C0B1",
            boxShadow: "0 4px 12px rgba(32, 21, 21, 0.10)",
            borderRadius: 12,
            padding: 8,
          },
        }}
      >
        <Combobox.Search
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && canCreate && filteredOptions.length === 0) {
              e.preventDefault();
              onSelectTag(normalizedQuery);
              combobox.closeDropdown();
            }
          }}
          placeholder="Search or create tag..."
          styles={{
            input: {
              width: "100%",
              height: 40,
              borderRadius: 6,
              border: "1px solid #C5C0B1",
              backgroundColor: "#FFFEFB",
              color: "#201515",
              fontSize: 14,
              marginBottom: 6,
              outline: "none",
              "--input-bd-focus": "#201515",
            } as React.CSSProperties,
          }}
        />
        <Combobox.Options mah={180} style={{ overflowY: "auto" }}>
          {filteredOptions.map((name) => (
            <Combobox.Option key={name} value={name} fz={14} c="#201515">
              {name}
            </Combobox.Option>
          ))}
          {canCreate && (
            <Combobox.Option value="__create__" fz={14} c="#FF4F00" fw={600}>
              Create &ldquo;{normalizedQuery}&rdquo;
            </Combobox.Option>
          )}
          {filteredOptions.length === 0 && !canCreate && (
            <Combobox.Empty fz={14} c="#605D52">
              No tags yet. Type to create one.
            </Combobox.Empty>
          )}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
}

function QuickQuestionsList({
  questions,
  onSelect,
  onRemove,
}: {
  questions: QuickQuestionItem[];
  onSelect: (text: string) => void;
  onRemove: (id: number) => void;
}) {
  if (questions.length === 0) {
    return (
      <Text fz={14} c="var(--session-brown-600)">
        No quick questions yet. Add one to reuse across sessions.
      </Text>
    );
  }

  return (
    <Stack gap="xs">
      {questions.map((item) => (
        <Group key={item.id} gap={6} wrap="nowrap" align="center">
          <button
            type="button"
            className={styles.quickQuestionButton}
            onClick={() => onSelect(item.question)}
          >
            <Text fz={14} c="var(--session-brown-900)">
              {item.question}
            </Text>
          </button>
          <ActionIcon
            variant="subtle"
            color="brown"
            size={44}
            radius="md"
            aria-label="Remove quick question"
            onClick={() => onRemove(item.id)}
          >
            <Trash2 size={16} />
          </ActionIcon>
        </Group>
      ))}
    </Stack>
  );
}

/**
 * Right column of `/session/[id]` workspace:
 * Editorial "Session notes" header + pill Tabs (`Notes` | `Quick Qs`),
 * flexible-height notes textarea, outline Tag Pills + popover Tag Picker,
 * and reusable quick questions.
 */
export function SessionAstrologerTools({
  consultationId,
  initialNote,
  initialEntries,
  initialTags,
  quickQuestions,
  onInsertQuickQuestion,
  onAddQuickQuestion,
  onRemoveQuickQuestion,
}: SessionAstrologerToolsProps) {
  const format = useFormatter();
  const [draftNote, setDraftNote] = useState("");
  const [entries, entriesHandlers] = useListState<ConsultationNoteEntry>(initialEntries);
  const [noteState, setNoteState] = useState<NoteSaveState>("idle");
  const [selectedTags, tagsHandlers] = useListState<string>(initialTags);
  const [availableTags, setAvailableTags] = useState<TaxonomyTag[]>([]);

  const [addFormOpened, { toggle: toggleAddForm, close: closeAddForm }] =
    useDisclosure(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [addingQuestion, setAddingQuestion] = useState(false);

  useEffect(() => {
    if (initialEntries.length > 0) {
      entriesHandlers.setState(initialEntries);
    } else if (initialNote.trim()) {
      entriesHandlers.setState([
        {
          id: "legacy-note",
          text: initialNote,
          createdAt: new Date().toISOString(),
        },
      ]);
    } else {
      entriesHandlers.setState([]);
    }
    setNoteState("idle");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialEntries, initialNote]);

  useEffect(() => {
    tagsHandlers.setState(initialTags);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTags]);

  useEffect(() => {
    let cancelled = false;
    void listTaxonomyTags().then((tagsRes) => {
      if (!cancelled && tagsRes.ok && tagsRes.data) {
        setAvailableTags(tagsRes.data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const persistEntries = async (nextEntries: ConsultationNoteEntry[]) => {
    if (consultationId == null) return false;
    setNoteState("saving");
    const res = await saveConsultationNotes(consultationId, {
      entries: nextEntries,
      note: nextEntries.map((e) => e.text).join("\n\n"),
    });
    setNoteState(res.ok ? "saved" : "error");
    return res.ok;
  };

  const handleAddNoteEntry = async () => {
    const trimmed = draftNote.trim();
    if (!trimmed || consultationId == null) return;
    const newEntry: ConsultationNoteEntry = {
      id:
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: trimmed,
      createdAt: new Date().toISOString(),
    };
    const nextEntries = [newEntry, ...entries];
    entriesHandlers.setState(nextEntries);
    setDraftNote("");
    await persistEntries(nextEntries);
  };

  const handleDeleteNoteEntry = async (entryId: string) => {
    const nextEntries = entries.filter((e) => e.id !== entryId);
    entriesHandlers.setState(nextEntries);
    await persistEntries(nextEntries);
  };

  const persistTags = async (nextTags: string[]) => {
    if (consultationId == null) return;
    const res = await saveConsultationNotes(consultationId, { tags: nextTags });
    if (!res.ok) {
      notifications.show({ message: "Failed to update tags", color: "red" });
    }
  };

  const handleAddTag = async (rawName: string) => {
    const normalized = rawName.trim().toLowerCase();
    if (!normalized || selectedTags.includes(normalized)) return;

    const nextTags = [...selectedTags, normalized];
    tagsHandlers.append(normalized);

    if (!availableTags.some((t) => t.name === normalized)) {
      const createdRes = await createTaxonomyTag(normalized);
      if (createdRes.ok && createdRes.data) {
        setAvailableTags((prev) => [...prev, createdRes.data!]);
      }
    }

    await persistTags(nextTags);
  };

  const handleRemoveTag = async (tagName: string) => {
    const nextTags = selectedTags.filter((t) => t !== tagName);
    tagsHandlers.filter((t) => t !== tagName);
    await persistTags(nextTags);
  };

  const handleCreateQuestion = async () => {
    const trimmed = newQuestion.trim();
    if (!trimmed) return;
    setAddingQuestion(true);
    const ok = await onAddQuickQuestion(trimmed);
    setAddingQuestion(false);
    if (ok) {
      setNewQuestion("");
      closeAddForm();
    }
  };

  return (
    <div className={styles.toolsContainer}>
      <Group justify="space-between" align="center">
        <Title order={2} size="h4" fw={600} className={styles.editorialHeading}>
          Session notes
        </Title>
        <NoteSaveStatusBadge
          state={noteState}
          onRetry={() => {
            void persistEntries(entries);
          }}
        />
      </Group>

      <Tabs
        defaultValue="notes"
        variant="pills"
        radius="xl"
        color="orange"
        className={styles.toolsTabs}
        classNames={{ list: styles.pillTabsList, tab: styles.pillTab }}
      >
        <Tabs.List grow mb="sm">
          <Tabs.Tab value="notes">Notes</Tabs.Tab>
          <Tabs.Tab value="questions">
            Quick Qs ({quickQuestions.length})
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="notes" className={styles.toolsNotesPanel}>
          {entries.length > 0 && (
            <Stack gap="xs" mah={240} style={{ overflowY: "auto" }}>
              {entries.map((entry) => {
                const parsedDate = new Date(entry.createdAt);
                const timeLabel = !isNaN(parsedDate.getTime())
                  ? format.dateTime(parsedDate, { timeStyle: "short" })
                  : "";
                return (
                  <Paper
                    key={entry.id}
                    p="sm"
                    style={{
                      backgroundColor: "var(--session-surface)",
                      border: "1px solid var(--session-brown-200)",
                      borderRadius: "var(--radius-button)",
                    }}
                  >
                    <Stack gap={6}>
                      <Text
                        fz={14}
                        c="var(--session-brown-900)"
                        style={{ whiteSpace: "pre-wrap" }}
                      >
                        {entry.text}
                      </Text>
                      <Group justify="space-between" align="center">
                        <Text fz={12} fw={500} c="var(--session-brown-600)">
                          {timeLabel}
                        </Text>
                        <ActionIcon
                          variant="subtle"
                          color="brown"
                          size="sm"
                          radius="md"
                          aria-label="Delete note"
                          onClick={() => {
                            void handleDeleteNoteEntry(entry.id);
                          }}
                        >
                          <Trash2 size={14} />
                        </ActionIcon>
                      </Group>
                    </Stack>
                  </Paper>
                );
              })}
            </Stack>
          )}

          <Stack gap="xs" style={{ flex: 1 }}>
            <textarea
              aria-label="Session notes"
              placeholder="Jot down an insight, transit note, or remedy..."
              value={draftNote}
              onChange={(e) => setDraftNote(e.currentTarget.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  void handleAddNoteEntry();
                }
              }}
              disabled={consultationId == null}
              className={styles.notesTextarea}
              style={{
                minHeight: entries.length > 0 ? 110 : 200,
              }}
            />
            <Group justify="flex-end">
              <Button
                type="button"
                size="sm"
                radius="md"
                disabled={consultationId == null || !draftNote.trim()}
                onClick={() => {
                  void handleAddNoteEntry();
                }}
                styles={{
                  root: {
                    backgroundColor:
                      consultationId != null && draftNote.trim()
                        ? "var(--session-orange-500)"
                        : "var(--session-brown-100)",
                    color:
                      consultationId != null && draftNote.trim()
                        ? "var(--session-surface)"
                        : "var(--session-muted)",
                    borderRadius: "var(--radius-button)",
                    height: 40,
                    paddingInline: 16,
                    fontWeight: 600,
                  },
                }}
              >
                Save note
              </Button>
            </Group>
          </Stack>

          <Paper p="md" className={styles.panelCard}>
            <Stack gap="xs">
              <Text
                fz={12}
                fw={700}
                tt="uppercase"
                lts="0.08em"
                c="var(--session-brown-600)"
              >
                TAGS
              </Text>
              <Group gap={6} wrap="wrap">
                <TagBadgesList
                  tags={selectedTags}
                  onRemove={(name) => {
                    void handleRemoveTag(name);
                  }}
                />
                <AddTagCombobox
                  availableTags={availableTags}
                  selectedTags={selectedTags}
                  disabled={consultationId == null}
                  onSelectTag={(name) => {
                    void handleAddTag(name);
                  }}
                />
              </Group>
            </Stack>
          </Paper>
        </Tabs.Panel>

        <Tabs.Panel value="questions">
          <Paper p="md" className={styles.panelCard}>
            <Stack gap="xs">
              <Group justify="space-between" align="center">
                <Text
                  fz={12}
                  fw={700}
                  tt="uppercase"
                  lts="0.08em"
                  c="var(--session-brown-600)"
                >
                  Reusable Prompts
                </Text>
                <Button
                  type="button"
                  variant="light"
                  color="orange"
                  radius="md"
                  size="sm"
                  leftSection={<Plus size={14} />}
                  onClick={toggleAddForm}
                  styles={{
                    root: {
                      backgroundColor: "var(--session-orange-50)",
                      color: "var(--session-orange-700)",
                      border: "1.5px solid var(--session-brown-200)",
                      borderRadius: "var(--radius-button)",
                      height: 36,
                      paddingInline: 12,
                      fontWeight: 600,
                      flexShrink: 0,
                    },
                    section: {
                      marginInlineEnd: 6,
                    },
                  }}
                >
                  Add
                </Button>
              </Group>

              <Collapse expanded={addFormOpened}>
                <Group gap="xs" wrap="nowrap" mb={4} align="center">
                  <TextInput
                    placeholder="Type reusable question..."
                    aria-label="New reusable question"
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.currentTarget.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void handleCreateQuestion();
                      }
                    }}
                    style={{ flex: 1 }}
                    styles={{
                      input: {
                        height: 40,
                        borderRadius: "var(--radius-input)",
                        border: "1px solid var(--session-brown-200)",
                        backgroundColor: "var(--session-surface)",
                        color: "var(--session-brown-900)",
                        fontSize: 14,
                        paddingInline: 12,
                        outline: "none",
                        "--input-bd-focus": "#201515",
                      } as React.CSSProperties,
                    }}
                  />
                  <Button
                    type="button"
                    size="sm"
                    radius="md"
                    loading={addingQuestion}
                    onClick={() => {
                      void handleCreateQuestion();
                    }}
                    styles={{
                      root: {
                        backgroundColor: "var(--session-orange-500)",
                        color: "var(--session-brown-900)",
                        borderRadius: "var(--radius-button)",
                        height: 40,
                        paddingInline: 16,
                        fontWeight: 600,
                        flexShrink: 0,
                      },
                    }}
                  >
                    Save
                  </Button>
                </Group>
              </Collapse>

              <QuickQuestionsList
                questions={quickQuestions}
                onSelect={onInsertQuickQuestion}
                onRemove={(id) => {
                  void onRemoveQuickQuestion(id);
                }}
              />
            </Stack>
          </Paper>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
