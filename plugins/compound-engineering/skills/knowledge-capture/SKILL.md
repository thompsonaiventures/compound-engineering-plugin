---
name: knowledge-capture
description: Capture and organize knowledge - notes, research, learnings, and insights. Use when gathering information from sources, organizing notes, synthesizing learnings, or building a knowledge base. Works with Notion, GitHub, or local files.
disable-model-invocation: true
allowed-tools:
  - Read # Read source material
  - Write # Create knowledge entries
  - Bash # Run commands, git operations
  - Grep # Search existing knowledge
  - web_fetch # Fetch web content
  - message # Send to Telegram/Slack/Discord
---

# knowledge-capture Skill

**Purpose:** Capture and organize knowledge in a findable, maintainable way. Build a personal or team knowledge base from research, notes, and learnings.

## Overview

This skill helps gather, organize, and synthesize knowledge from various sources into a structured knowledge base.

**Storage Options:**
- GitHub (markdown files)
- Notion (pages/databases)
- Hybrid (index in Notion, content in GitHub)

**Organization:** Category-based directories or Notion databases

---

## When to Use

- Capturing notes from a session or conversation
- Researching a topic and synthesizing findings
- Organizing existing scattered knowledge
- Building a reference wiki or knowledge base
- Processing learnings from a project

## Process

### Phase 1: Assess Source Material

**Questions to answer:**
- What sources are available? (web, docs, conversation, notes)
- How much existing knowledge exists?
- What format is best for the output?

### Phase 2: Gather Knowledge

**Techniques:**

1. **Web Research**
   - Fetch relevant documentation
   - Search for best practices
   - Gather examples

2. **Conversation/Session Capture**
   - Summarize key insights
   - Extract decisions made
   - Note action items

3. **Existing Notes**
   - Find related notes
   - Consolidate duplicates
   - Update outdated info

### Phase 3: Organize

**Structure Options:**

| Format | Best For |
|--------|----------|
| Markdown files | GitHub-based knowledge |
| Notion pages | Rich formatting, databases |
| Hybrid | Best of both |

**Recommended Structure:**
```
knowledge/
├── research/
│   └── YYYY-MM-topic.md
├── learnings/
│   └── YYYY-MM-project.md
├── notes/
│   └── YYYY-MM-topic.md
└── index.md
```

### Phase 4: Synthesize

Create a coherent document that:
- Answers the original question/goal
- Includes relevant context
- Links to related knowledge
- Notes gaps or areas for future research

### Phase 5: Output

**Options:**
1. Write to GitHub markdown file
2. Create Notion page
3. Send summary to user (Telegram/Slack)
4. All of the above

## Frontmatter

Use YAML frontmatter for searchability:

```yaml
---
date: 2026-02-26
topic: knowledge-work-workflow
type: research|learning|note|synthesis
tags: [workflow, knowledge, openclaw]
summary: Brief one-line description
---
```

## Integration with Brainstorming

When a knowledge plan exists from knowledge-brainstorming:
- Follow the output format specified
- Use the sources listed
- Address the questions posed

## Anti-Patterns to Avoid

| Anti-Pattern | Better Approach |
|--------------|-----------------|
| Copy-paste without synthesis | Add insights, connect ideas |
| No structure | Use consistent naming/format |
| One-off notes | Connect to existing knowledge |
| No updates | Set review cadence |
| Hard to find | Use consistent tags, index |

## Quick Reference

**Commands:**
- Create: Write new knowledge entry
- Update: Add to existing entry
- Search: Grep for related topics
- Index: Maintain master index

**Tips:**
- Always link related knowledge
- Use consistent tags
- Include sources
- Add "next steps" if incomplete
