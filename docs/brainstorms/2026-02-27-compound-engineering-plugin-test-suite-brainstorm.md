---
date: 2026-02-27
topic: compound-engineering-plugin-test-suite
---

# Compound Engineering Plugin Test Suite - Brainstorm

## What We're Building

A comprehensive test framework for Claude Code plugins (and other agentic AI tools) that can evaluate plugin quality across different models. Combines traditional tests, behavioral tests, and LLM-as-judge evaluation.

## Why This Approach

**Problem:** How do you test a plugin that generates code, makes decisions, or interacts with other systems? Traditional unit tests don't work because:
- Output is non-deterministic
- "Quality" is subjective
- Different models behave differently

**Solution:** Multi-layered testing approach:
1. Static validation (structure, syntax)
2. Behavioral tests (run skills/agents, verify outcomes)
3. LLM-as-judge (evaluate output quality)
4. Model comparison (benchmark across models)

## Research: Existing Approaches

### prompt-foo / Braintrust
- PromptFoo: CLI for prompt testing, supports:
  - Multiple LLM providers
  - Output matching
  - Grading with custom functions
  - CI/CD integration
- Braintrust: Evaluation framework for AI apps
  - Traces and evaluations
  - Human feedback integration
  - Model comparisons

### scenario.sh
- Tests agent behaviors
- YAML-defined scenarios
- Assertions on outcomes
- Good for regression testing

### Other Open Source
- **LangChain Test**: LangSmith for testing chains
- **Guardrails AI**: Output validation
- **Autoeval**: LLM-based evaluation

## Approaches Considered

### Approach A: PromptFoo-Based
Use PromptFoo as the test runner

**Pros:**
- Mature tool, well-maintained
- Built-in model comparison
- Good CI/CD integration
- Custom graders

**Cons:**
- Designed for prompts, not full agents
- May need custom adapters

**Best when:** Quick setup, prompt-focused testing

### Approach B: Custom Framework
Build our own test runner

**Pros:**
- Full control
- Tailored to plugin architecture
- Can handle complex scenarios

**Cons:**
- More work to build
- Need to maintain

**Best when:** Unique requirements

### Approach C: Hybrid
PromptFoo for grading + custom test runner

**Pros:**
- Best of both worlds
- Flexible
- Can evolve

**Cons:**
- Integration complexity

**Best when:** Balanced approach needed

### Approach D: Scenario-Based
Use scenario.sh + LLM judge

**Pros:**
- Good for agent behavior
- Structured scenarios
- Community precedent

**Cons:**
- Less flexibility than custom

**Best when:** Agent behavior is primary concern

## Recommendation

**Approach C (Hybrid)** - Use:
1. **PromptFoo** for LLM grading and model comparison
2. **Custom test runner** for plugin-specific tests
3. **GitHub Actions** for CI/CD

This gives:
- Fast static validation
- Flexible behavioral tests
- Powerful LLM evaluation
- CI/CD integration

## Test Categories

### 1. Static Tests (Fast)
- YAML frontmatter validation
- Required fields present
- File structure correct
- No broken links

### 2. Syntax Tests
- Markdown validity
- Frontmatter parseable
- Command syntax valid
- Skill format correct

### 3. Behavioral Tests (Medium)
- Run skill with sample input
- Verify output format
- Check tool calls
- Validate file creation

### 4. LLM Evaluation Tests (Slow)
- Quality of generated content
- Correctness of decisions
- Completeness of responses
- adherence to instructions

### 5. Model Comparison Tests
- Run same test across models
- Compare quality scores
- Track regressions
- Generate reports

## Test Structure

```
tests/
├── static/           # Fast, always run
│   ├── frontmatter.yaml
│   └── structure.yaml
├── syntax/          # Validate formats
│   ├── skills.yaml
│   └── commands.yaml
├── behavioral/      # Run actual tests
│   ├── brainstorming.yaml
│   └── security-sentinel.yaml
├── evaluation/      # LLM-as-judge
│   ├── quality.yaml
│   └── correctness.yaml
└── comparison/      # Model benchmarks
    ├── gpt-4o.yaml
    ├── claude.yaml
    └── gemini.yaml
```

## Open Questions

- Which test categories run in CI vs manual?
- How to handle flaky tests?
- What scoring thresholds for pass/fail?
- How to benchmark models fairly?

## Next Steps

→ Implementation plan
