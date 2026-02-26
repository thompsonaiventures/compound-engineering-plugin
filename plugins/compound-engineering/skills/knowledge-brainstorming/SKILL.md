---
name: knowledge-brainstorming
description: This skill should be used before diving into knowledge work tasks - researching topics, organizing notes, synthesizing learnings, or capturing insights. Triggers on "let's explore", "help me think through", "what should we research", "explore approaches", "organize my notes", or when exploring a new topic area.
---

# Knowledge Brainstorming

This skill provides detailed process knowledge for effective knowledge exploration sessions that clarify **WHAT** to learn before diving into **HOW** to organize it.

## When to Use This Skill

Knowledge brainstorming is valuable when:
- Starting a research project or exploring a new topic
- Organizing scattered notes or ideas
- Synthesizing learnings from multiple sources
- Capturing insights from sessions or conversations
- Building a knowledge base or wiki
- The topic scope is unclear or broad

Knowledge brainstorming can be skipped when:
- Specific research questions are already defined
- The user knows exactly what information they need
- Task is simple information lookup
- Content to capture is already well-structured

## Core Process

### Phase 0: Assess Knowledge Need

Before diving into questions, assess what kind of knowledge work is needed.

**Signals that exploration is needed:**
- User has broad topic but unclear specific questions
- Multiple sources need to be connected
- Notes/ideas are scattered and need organization
- User wants to understand a topic deeply

**Signals that direct capture is enough:**
- Specific questions to answer
- Clear deliverable format
- Narrow scope

If scope is clear, suggest: "Your purpose seems focused. Consider proceeding directly to knowledge capture."

### Phase 1: Understand the Knowledge Goal

Ask questions **one at a time** to understand what knowledge is needed. Avoid overwhelming with multiple questions.

**Question Techniques:**

1. **Prefer multiple choice when natural options exist**
   - Good: "Are we focusing on: (a) technical concepts, (b) process/methods, or (c) both?"
   - Avoid: "What kind of knowledge is this?"

2. **Start broad, then narrow**
   - First: What is the core topic or question?
   - Then: Why does it matter? What's the use case?
   - Finally: What format should the output be?

3. **Validate assumptions explicitly**
   - "I'm assuming you want this for personal reference. Is that correct?"

4. **Ask about success criteria early**
   - "How will you know this research is useful?"

**Key Topics to Explore:**

| Topic | Example Questions |
|-------|-------------------|
| Purpose | What problem does this knowledge solve? |
| Scope | How broad or narrow should we go? |
| Audience | Who will use this knowledge? |
| Format | Notes, docs, summaries, database? |
| Sources | Existing docs, web research, conversations? |
| Maintenance | Will this be updated over time? |

**Exit Condition:** Continue until the goal is clear OR user says "proceed" or "let's move on"

### Phase 2: Explore Knowledge Approaches

After understanding the goal, propose 2-3 ways to organize/capture the knowledge.

**Structure for Each Approach:**

```markdown
### Approach A: [Name]

[2-3 sentence description]

**Pros:**
- [Benefit 1]
- [Benefit 2]

**Cons:**
- [Drawback 1]
- [Drawback 2]

**Best when:** [Circumstances where this approach shines]
```

**Guidelines:**
- Lead with a recommendation and explain why
- Consider Notion vs GitHub vs local files
- Match format to how knowledge will be used
- Reference existing patterns when relevant

### Phase 3: Capture the Knowledge Plan

Summarize key decisions in a structured format.

**Knowledge Plan Structure:**

```markdown
---
date: YYYY-MM-DD
topic: <kebab-case-topic>
---

# <Topic Title>

## Knowledge Goal
[Concise description—1-2 paragraphs max]

## Why This Approach
[Brief explanation of approaches considered and why this one was chosen]

## Key Decisions
- [Decision 1]: [Rationale]
- [Decision 2]: [Rationale]

## Knowledge Sources
- [Source 1]
- [Source 2]

## Output Format
- [Format: notes, wiki, database, etc.]

## Open Questions
- [Any unresolved questions]

## Next Steps
→ Use knowledge-capture skill to gather and organize
```

**Output Location:** `docs/knowledge/YYYY-MM-DD-<topic>-plan.md`

### Phase 4: Handoff

Present clear options for what to do next:

1. **Proceed to capture** → Use knowledge-capture skill
2. **Refine further** → Continue exploring the approach
3. **Done for now** → User will return later

## Knowledge Principles

During knowledge work, actively consider:

- **Findability** - Will I (or others) be able to find this later?
- **Connections** - How does this connect to existing knowledge?
- **Maintenance** - Who will update this? How often?
- **Simplicity** - Don't over-engineer the structure

## Anti-Patterns to Avoid

| Anti-Pattern | Better Approach |
|--------------|-----------------|
| Asking 5 questions at once | Ask one at a time |
| Jumping to structure | Understand the goal first |
| Over-complicating taxonomy | Start simple, add structure only if needed |
| Ignoring existing knowledge | Check what's already there first |
| Making assumptions without validating | State assumptions explicitly |

## Integration with Knowledge Capture

Knowledge brainstorming answers **WHAT** knowledge is needed:
- Research questions and scope
- Chosen approach and rationale
- Target output format

Knowledge capture answers **HOW** to gather and organize:
- Gathering from sources
- Synthesizing insights
- Formatting for output

When knowledge plan exists, knowledge-capture should use it as input.
