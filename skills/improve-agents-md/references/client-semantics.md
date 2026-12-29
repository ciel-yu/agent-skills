# `AGENTS.md` Client Semantics

Verify live documentation and, when possible, observe the active instruction chain. Client behavior changes independently of the `AGENTS.md` format.

## Open format

[agents.md](https://agents.md/) defines `AGENTS.md` as plain Markdown with no required fields or headings. Its ecosystem guidance says nearer files take precedence, but each client owns traversal, timing, merging, and limits. Treat the site as a portability convention, not an executable loader specification.

## Codex

Current Codex documentation describes this chain:

1. Global scope: read `AGENTS.override.md` from `CODEX_HOME` when present; otherwise read `AGENTS.md`.
2. Project scope: start at the project root and walk down to the current working directory.
3. Per directory: use at most one non-empty file, checking `AGENTS.override.md`, then `AGENTS.md`, then configured fallback names.
4. Merge: concatenate from root toward the current directory; later, nearer guidance has higher precedence.
5. Limit: stop when combined project instructions reach `project_doc_max_bytes` (32 KiB by default).
6. Timing: build the chain once per run or TUI session.

Consequences:

- A nested file below the session's current working directory is not part of the documented startup chain.
- Starting Codex at the repository root and merely editing a deeper file is not equivalent to starting it with `--cd` in that subtree.
- `AGENTS.override.md` replaces the regular file at its directory; it is not an additive suffix.
- Fallback filenames work only when configured.

Verify with a non-mutating prompt from both root and relevant subdirectories:

```bash
codex --ask-for-approval never "List the instruction sources you loaded and summarize their precedence."
codex --cd path/to/subdir --ask-for-approval never "List the instruction sources you loaded and summarize their precedence."
```

Source: [OpenAI, Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md).

## Cursor

Cursor supports `AGENTS.md` in the project root and subdirectories alongside `.cursor/rules/*.mdc` (plain `.md` files inside `.cursor/rules` are ignored):

- **Nested loading is dynamic:** when the agent reads, creates, or edits files in a subdirectory, Cursor attaches that directory's nested `AGENTS.md` (once per conversation) and combines it with parent `AGENTS.md` files, with nearer instructions taking precedence.
- **Contrast with Codex:** nested `AGENTS.md` files below workspace root work in Cursor during root-started sessions when files in that subtree are touched, whereas Codex's startup chain stops at `cwd`.
- **Deduplication:** when `CLAUDE.md` is a symlink, hard link, or identical copy of `AGENTS.md`, Cursor injects the instructions once rather than duplicating them.

Source: [Cursor, Rules](https://cursor.com/docs/rules).

## Claude Code

Claude Code natively centers on `CLAUDE.md` (`./CLAUDE.md`, `./.claude/CLAUDE.md`, `CLAUDE.local.md`, and `~/.claude/CLAUDE.md`), concatenating discovered files from broadest to most specific scope and reloading project-root instructions after compaction:

- **Direct `AGENTS.md` fallback (v2.1.277+):** when a repository has `AGENTS.md` and **no** `CLAUDE.md` or `CLAUDE.local.md`, Claude Code reads `AGENTS.md` directly unless `/config` (`Project instructions`) restricts it.
- **Silent override trap:** adding `CLAUDE.md` or a personal `CLAUDE.local.md` disables the `AGENTS.md` fallback unless `CLAUDE.md` explicitly imports `@AGENTS.md` (preferred over symlinks on Windows, where `ln -s` requires Developer Mode or Administrator privileges) or `/config` is configured to read both.

Source: [Anthropic, Claude Code memory](https://code.claude.com/docs/en/memory).

## GitHub Copilot agents

GitHub documents these behaviors for agent instructions:

- one or more `AGENTS.md` files may live anywhere in a repository
- the nearest `AGENTS.md` in the directory tree takes precedence
- repository-wide and path-specific Copilot instruction files may also apply to the same request
- conflicting instruction sets should be avoided

Feature support differs among Copilot cloud agent, code review, CLI, IDE agent mode, and web chat. Confirm the target surface. When the UI exposes response references, verify that the intended instruction file appears there.

Source: [GitHub, Adding repository custom instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions).

## Configurable consumers

Some clients can be configured to treat `AGENTS.md` as a context filename even when it is not their default (for example, Gemini CLI's `context.fileName` with hierarchical and just-in-time loading). Configuration is part of the loading contract; do not assume another developer or CI agent shares it. Record the required setting and verify it in the target environment.

Source: [Gemini CLI, Provide context with GEMINI.md files](https://geminicli.com/docs/cli/gemini-md/).

## Unknown or multiple clients

1. List every required consumer.
2. Build a small matrix: filename, traversal, merge or replacement, timing, limit, verification method.
3. Use the simplest layout whose behavior is documented for all required consumers (note especially the Codex startup-`cwd` vs Cursor/Copilot file-touch nested difference, and Claude Code's `CLAUDE.md` override trap).
4. If semantics conflict, keep one root `AGENTS.md` (with `@AGENTS.md` in `CLAUDE.md` only if Claude-specific additions exist) rather than pretending nested files load identically everywhere.
5. Report any unverified consumer; do not invent a shared precedence rule.
