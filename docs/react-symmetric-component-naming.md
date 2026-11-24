# React Symmetric Component Naming

> **Trigger keyword:** `sym-naming` — saying this applies this doc to the current naming task.
> **Scope:** React / Next.js component architecture and design systems.
> **Objective:** Standardized naming schema for components that mirror or complement each other. Eliminate ambiguity and arbitrary variations when two components have equivalent or opposing roles.
> **Priority:** Semantic clarity and consistency over clever or overly descriptive names.

Symmetry examples: Left / Right, Top / Bottom, Start / End, Primary / Secondary, Source / Target, Inbound / Outbound, Sender / Receiver, Trigger / Action, Input / Output, Parent / Child, Before / After.

---

## 1. Naming Principles

Decide:

* When to use **physical directions** such as `Left` / `Right`
* When to use **logical directions** such as `Start` / `End`
* When to use **semantic roles** such as `Source` / `Target`
* When to use **functional relationships** such as `Input` / `Output`
* When a modifier should be a prefix versus a suffix
* When two components should share the same naming structure

Prioritize **semantic symmetry**. Example:

```text
ClientProfile
ExpertProfile
MerchantProfile
AgentProfile
```

is preferable to:

```text
ClientProfile
ExpertDetails
MerchantCard
AgentInfo
```

when all four represent equivalent concepts. Do not introduce synonyms merely to make names appear different.

---

## 2. Axis & Directional Taxonomy

| Category            | Preferred Terms        | Use When                              |
| ------------------- | ---------------------- | ------------------------------------- |
| Physical horizontal | `Left` / `Right`       | Position is physically significant    |
| Logical horizontal  | `Start` / `End`        | Layout should support RTL             |
| Physical vertical   | `Top` / `Bottom`       | Physical position matters             |
| Structural vertical | `Header` / `Footer`    | Component has structural regions      |
| Semantic flow       | `Source` / `Target`    | Data or relationships have direction  |
| Communication       | `Sender` / `Receiver`  | Communication roles differ            |
| Data flow           | `Input` / `Output`     | Data enters/leaves a component        |
| Network flow        | `Inbound` / `Outbound` | Traffic direction matters             |
| Lifecycle           | `Before` / `After`     | Temporal relationship matters         |
| Hierarchy           | `Parent` / `Child`     | Tree or ownership relationship exists |

Do not use multiple terms interchangeably for the same relationship. Do not arbitrarily mix `LeftPanel` / `StartPanel` / `LeadingPanel` if they represent the same conceptual role.

---

## 3. Component Naming Syntax

Prefer:

```text
[Domain][SemanticComponent][Role]
```

or:

```text
[Domain][Role][Component]
```

depending on the semantic relationship. Paired components must use equivalent names:

```text
InputPanel / OutputPanel
SourceNode / TargetNode
SenderAvatar / ReceiverAvatar
PrimaryAction / SecondaryAction
```

Avoid inconsistent pairs such as `InputPanel` / `ResultSection`, `SourceNode` / `DestinationBox`, `SenderAvatar` / `RecipientImage` when the concepts are equivalent pairs.

---

## 4. Internal Sub-Component Naming

Internal components preserve the parent naming relationship:

```text
SplitView
├── SplitView.Start
│   ├── SplitView.Start.Header
│   └── SplitView.Start.Content
└── SplitView.End
    ├── SplitView.End.Header
    └── SplitView.End.Content
```

Prefer:

```text
SourceNode
├── SourceNode.Header
├── SourceNode.Content
└── SourceNode.Footer

TargetNode
├── TargetNode.Header
├── TargetNode.Content
└── TargetNode.Footer
```

over mixing `SourceHeader` / `SourceBody` / `SourceFooter` with `TargetTop` / `TargetDetails` / `TargetActions` when internal structures are conceptually equivalent.

---

## 5. Physical vs Logical Direction

Use `Start` / `End` when the component should adapt to RTL layouts. Use `Left` / `Right` only when the actual physical side matters.

```text
Sidebar.Start / Sidebar.End      # RTL-aware layout (preferred)
Sidebar.Left / Sidebar.Right     # only when physical side is intrinsic
LeftHand / RightHand             # physical object, never StartHand / EndHand
```

---

## 6. Asymmetric States

Component naming represents the **structural relationship**, not its current state. `SplitView.Start` / `SplitView.End` stay unchanged when `Start = active` and `End = disabled`. Do not rename by state (`ActivePanel` / `InactivePanel`) unless active/inactive are the actual semantic roles. State belongs in props:

```tsx
<SplitView.Start active />
<SplitView.End disabled />
```

---

## 7. Symmetry Does Not Require Identical Implementation

Two symmetric components may differ internally. `SourceNode` / `TargetNode` may share `Header` / `Content` / `Footer` while behaving differently. Naming symmetry communicates **conceptual correspondence**, not implementation equality.

---

## 8. Worked Examples

### Example A — Split View

```text
SplitView
├── SplitView.Start
└── SplitView.End
```

Logical axis (`Start`/`End`), RTL-safe. Rejected `Left`/`Right` because physical side is not intrinsic.

### Example B — Input / Output

```text
DataFlow
├── DataFlow.Input
└── DataFlow.Output
```

Functional data-flow axis. Rejected `ResultSection` because it breaks the pair structure.

### Example C — Source / Target

```text
Connection
├── Connection.Source
└── Connection.Target
```

Semantic flow axis. Rejected `DestinationBox` — synonym + different suffix hides equivalence.

### Example D — Sender / Receiver

```text
Message
├── Message.Sender
└── Message.Receiver
```

Communication roles. Rejected `RecipientImage` — synonym (`Recipient` for `Receiver`) plus suffix switch (`Image` for `Avatar`).

### Example E — RTL-aware layout

```text
Navigation
├── Navigation.Start
└── Navigation.End
```

Logical horizontal axis. Rejected `Left`/`Right` because navigation order flips under RTL.

---

## 9. Do's and Don'ts

### Do

* Use the same naming pattern for conceptually equivalent components.
* Prefer semantic roles over arbitrary positional names.
* Use `Start` / `End` when layout must support RTL.
* Use `Left` / `Right` when physical direction is semantically meaningful.
* Keep component identity independent from UI state.
* Preserve symmetry through nested sub-components.
* Inspect existing components before introducing a new naming pattern.

### Don't

* Mix synonyms without a semantic reason.
* Use `Left` / `Right` when `Start` / `End` better describes the relationship.
* Rename components based on temporary UI state.
* Create different naming structures for equivalent concepts.
* Introduce abbreviations merely to shorten names.
* Force symmetry when the underlying concepts are genuinely different.
* Optimize for visual symmetry at the expense of semantic meaning.

---

## 10. Final Decision Rule

When proposing a component name, answer in order:

1. **What is this component's semantic role?**
2. **Does an equivalent or complementary component already exist?**
3. **If so, what naming structure does that component establish?**
4. **Is the axis physical, logical, structural, or semantic?**
5. **Does RTL affect the meaning of the direction?**
6. **Are the two components truly symmetric, or only visually similar?**
7. **Will the naming still make sense if the component's state changes?**

Prefer the simplest name that preserves the relationship clearly. The goal is not to make every component symmetrical — it is to make **relationships between components immediately understandable from their names**.
