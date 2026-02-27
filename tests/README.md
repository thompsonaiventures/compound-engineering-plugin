# Test Suite for Compound Engineering Plugin

Comprehensive testing framework for Claude Code plugins.

## Test Structure

```
tests/
├── static/           # Fast validation tests
│   ├── frontmatter.test.ts
│   └── structure.test.ts
├── syntax/           # Syntax validation
├── behavioral/       # Skill/agent behavior tests
│   └── brainstorming.test.ts
└── evaluation/       # LLM-as-judge tests
    └── promptfoo.yaml
```

## Running Tests

```bash
# Run all tests
bun run test:all

# Run specific test types
bun run test:static      # Fast, always run
bun run test:syntax      # Syntax validation
bun run test:behavioral # Behavioral tests
bun run test:evaluation  # LLM evaluation (requires PromptFoo)
```

## Test Types

### Static Tests (Fast)
- YAML frontmatter validation
- Required fields check
- File structure verification
- No duplicate names

### Syntax Tests
- Markdown validity
- Frontmatter parseable
- Command syntax valid

### Behavioral Tests
- Run skills with sample input
- Verify output format
- Check expected behavior

### LLM Evaluation Tests
- Quality of generated content
- Correctness of decisions
- Uses PromptFoo for grading

## CI/CD Integration

See `.github/workflows/test-plugin.yml` for GitHub Actions setup.

## Model Comparison

To compare across models:
1. Configure providers in `tests/evaluation/promptfoo.yaml`
2. Run `bun run test:evaluation`
3. Check results in `test-results/`

## Adding New Tests

1. Add test file to appropriate directory
2. Follow naming convention: `*.test.ts`
3. Run `bun run test:all` to verify

## Notes

- Behavioral tests require actual skill execution
- LLM evaluation tests require API keys
- Use `--grep` to run specific tests
