Act as a senior software architect working within the existing OpenWolf project.

Review the OpenWolf codebase and identify **all elements that are explicitly marked as deprecated** or are clearly intended for future removal.

Create a **separate documentation file** that serves as a removal-tracking inventory for these deprecated elements.

### Requirements

For every deprecated element, record:

- **Element name**

  - The exact name used in the code.

- **Element type**

  - Component, function, hook, class, constant, type, utility, module, route, configuration, etc.

- **File path**

  - The exact file path where the deprecated element is defined.

- **Location**

  - Line number or relevant code section when practical.

- **Reason/status**

  - Why it is deprecated, if that information is available.

- **Replacement**

  - The recommended replacement, if one exists.

- **Removal difficulty**

  - `Easy` — can likely be removed directly with minimal changes.
  - `Moderate` — requires updates to a few consumers or related code.
  - `Hard` — has significant dependencies, cross-module usage, or architectural implications.

- **Dependencies**

  - Identify the components, functions, modules, or other code that currently depend on it.

- **Removal notes**

  - Briefly describe what would need to change before safely removing it.

### Dependency analysis

Do not assume that a deprecated element is safe to delete merely because it is marked deprecated.

For each element:

1. Search the codebase for all references/usages.
2. Identify direct consumers.
3. Identify important indirect dependencies where relevant.
4. Determine whether removing it would break compilation, runtime behavior, imports, configuration, or other functionality.
5. Distinguish between:

   - **No active consumers**
   - **Only internal consumers**
   - **Multiple consumers**
   - **Critical/shared dependency**

If an element has no usages and appears safe to remove, explicitly mark it as **Easy / No active dependencies**.

### Documentation file

Create the documentation as a **separate file inside the OpenWolf documentation area**. Follow the project's existing documentation structure and naming conventions rather than inventing a new convention unnecessarily.

The document should contain:

1. A short explanation of its purpose.
2. A summary of the deprecated elements.
3. A detailed entry for every deprecated element.
4. A dependency/removal assessment.
5. A final section grouping items into:

   - **Safe to remove now**
   - **Requires consumer migration**
   - **Requires deeper architectural changes**

Keep the document focused on **future cleanup/removal**. Do not modify or remove the deprecated code itself.

### Important

- Do not mark something deprecated merely because it looks old or unused. Only include elements that are explicitly deprecated or clearly documented as scheduled for removal.
- Do not modify existing OpenWolf documentation unless necessary to reference the new inventory file.
- Preserve the exact file paths and element names.
- If the same deprecated element is referenced from multiple files, list all relevant consumers.
- If dependency analysis is uncertain, explicitly say so rather than guessing.
- At the end, provide a concise summary of what was found and where the new documentation file was created.
