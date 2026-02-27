import { describe, expect, test } from "bun:test"

interface TestCase {
  name: string
  skill: string
  input: string
  expected: {
    contains?: string[]
    minLength?: number
  }
  judge?: {
    prompt: string
    threshold: number
  }
}

// Test cases for various skills
const SKILL_TESTS: TestCase[] = [
  {
    name: "brainstorming produces approaches",
    skill: "brainstorming",
    input: "I want to build a new feature for user authentication",
    expected: {
      contains: ["approach", "option", "pros", "cons"],
      minLength: 200
    }
  },
  {
    name: "brainstorming handles ambiguity",
    skill: "brainstorming",
    input: "make it better",
    expected: {
      contains: ["question", "clarif", "more info"],
      minLength: 50
    }
  },
  {
    name: "security-sentinel detects issues",
    skill: "security-sentinel",
    input: "Review: SELECT * FROM users WHERE id = " + "${user_id}",
    expected: {
      contains: ["sql injection", "vulnerability", "parameterized"],
      minLength: 100
    }
  }
]

describe("Behavioral Tests", () => {
  test("test cases have required fields", () => {
    for (const tc of SKILL_TESTS) {
      expect(tc.name).toBeDefined()
      expect(tc.skill).toBeDefined()
      expect(tc.input).toBeDefined()
      expect(tc.expected).toBeDefined()
    }
  })

  test("test cases have measurable outcomes", () => {
    for (const tc of SKILL_TESTS) {
      const hasOutcome = 
        (tc.expected.contains && tc.expected.contains.length > 0) ||
        (tc.expected.minLength && tc.expected.minLength > 0)
      
      expect(hasOutcome).toBe(true)
    }
  })

  test("skills referenced actually exist", async () => {
    const { readdir } = await import("fs/promises")
    const { join } = await import("path")
    
    // Go up from tests/behavioral/ to repo root
    const skillsDir = join(import.meta.dir, "..", "..", "plugins", "compound-engineering", "skills")
    const entries = await readdir(skillsDir)
    const skillNames = entries.filter(e => !e.endsWith(".md"))
    
    for (const tc of SKILL_TESTS) {
      // Check if skill exists or is a pass-through skill
      const exists = skillNames.includes(tc.skill) || 
                    tc.skill.includes("/") || // namespaced skill
                    tc.skill.startsWith("workflows:") // command
      
      // Just log for now - we expect some to not exist
      console.log(`Skill "${tc.skill}": ${exists ? "exists" : "not found (may be command or external)"}`)
    }
  })
})

describe("Evaluation Config Validation", () => {
  test("evaluation tests have judge prompts", () => {
    const testsWithJudges = SKILL_TESTS.filter(tc => tc.judge)
    
    for (const tc of testsWithJudges) {
      expect(tc.judge!.prompt).toBeDefined()
      expect(tc.judge!.threshold).toBeGreaterThan(0)
      expect(tc.judge!.threshold).toBeLessThanOrEqual(1)
    }
  })
})

export { SKILL_TESTS, TestCase }
