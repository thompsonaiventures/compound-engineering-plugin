---
date: 2026-02-27
topic: compound-engineering-plugin-test-suite-plan
---

# Compound Engineering Plugin Test Suite - Implementation Plan

## Overview

Build a comprehensive test framework for Claude Code plugins combining static tests, behavioral tests, and LLM-as-judge evaluation.

## Goals

- Validate plugin structure and syntax
- Test skills and agents behaviorally
- Evaluate output quality with LLM
- Compare performance across models
- Integrate with CI/CD

## Implementation Steps

### Phase 1: Static & Syntax Tests
- [ ] Create test structure
- [ ] Add frontmatter validation
- [ ] Add file structure checks
- [ ] Add YAML parsing tests
- [ ] Run on every PR

### Phase 2: Behavioral Test Runner
- [ ] Create test runner for skills
- [ ] Define test format (YAML)
- [ ] Add sample tests for key skills:
  - brainstorming
  - security-sentinel
  - compound-docs
- [ ] Add assertions

### Phase 3: LLM Judge Integration
- [ ] Add PromptFoo integration
- [ ] Create grading prompts
- [ ] Define quality metrics
- [ ] Add threshold configs

### Phase 4: Model Comparison
- [ ] Set up multi-model tests
- [ ] Create comparison runner
- [ ] Add reporting
- [ ] Generate benchmarks

### Phase 5: CI/CD Integration
- [ ] Create GitHub Actions workflow
- [ ] Add to staging repo
- [ ] Set up scheduled runs
- [ ] Add Slack notifications

## Technical Details

### Test Format (YAML)
```yaml
test:
  name: brainstorming quality
  skill: brainstorming
  input:
    - "I want to build a new feature"
  expected:
    - approaches
    - pros/cons
  judge:
    prompt: "Evaluate if the output contains..."
    threshold: 0.7
```

### GHA Workflow
```yaml
name: Test Plugin
on: [pull_request]
jobs:
  static:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run static tests
        run: bun run test:static
  behavioral:
    runs-on: ubuntu-latest
    steps:
      - name: Run behavioral tests
        run: bun run test:behavioral
  evaluate:
    runs-on: ubuntu-latest
    steps:
      - name: LLM evaluation
        run: bun run test:evaluate
```

### Model Support
- Claude (Anthropic)
- GPT (OpenAI)
- Gemini (Google)
- Custom (any OpenAI-compatible)

## Timeline

- Phase 1: Week 1
- Phase 2: Week 2
- Phase 3: Week 3
- Phase 4: Week 4
- Phase 5: Week 5

## Dependencies

- Bun
- PromptFoo
- GitHub Actions
- Multiple LLM APIs (optional)

## Open Questions

- Which tests for CI vs manual?
- Handle test flakiness?
- Scoring thresholds?
- Cost management for LLM tests?

## Metrics to Track

| Metric | Description |
|--------|-------------|
| Pass rate | % tests passing |
| Quality score | LLM judge score |
| Model delta | Score difference between models |
| Runtime | Test execution time |
| Cost | API usage cost |

## References

- promptfoo.dev
- braintrustdata.com
- github.com/AI-as-a-service/promptfoo
