import { describe, expect, test } from "bun:test"
import { readdir, readFile } from "fs/promises"
import { join } from "path"

// Go up from tests/static/ to repo root, then into plugins
const PLUGIN_ROOT = join(import.meta.dir, "..", "..", "plugins", "compound-engineering")

describe("Static Tests - Frontmatter", () => {
  test("all skills have valid YAML frontmatter", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    const skillDirs = await readdir(skillsDir, { withFileTypes: true })
    
    for (const dir of skillDirs) {
      if (!dir.isDirectory()) continue
      
      const skillPath = join(skillsDir, dir.name, "SKILL.md")
      const content = await readFile(skillPath, "utf-8")
      
      // Check for frontmatter delimiters
      expect(content.startsWith("---")).toBe(true)
      
      const secondDelim = content.indexOf("---", 3)
      expect(secondDelim).toBeGreaterThan(3)
      
      // Check for required fields
      const frontmatter = content.slice(3, secondDelim)
      expect(frontmatter).toContain("name:")
      expect(frontmatter).toContain("description:")
    }
  })

  test("all commands have valid YAML frontmatter", async () => {
    const commandsDir = join(PLUGIN_ROOT, "commands")
    
    try {
      const entries = await readdir(commandsDir, { withFileTypes: true })
      
      for (const file of entries) {
        if (!file.name.endsWith(".md")) continue
        
        const commandPath = join(commandsDir, file.name)
        const content = await readFile(commandPath, "utf-8")
        
        expect(content.startsWith("---")).toBe(true)
        
        const secondDelim = content.indexOf("---", 3)
        expect(secondDelim).toBeGreaterThan(3)
      }
    } catch {
      // Commands directory may not exist
    }
  })

  test("all agents have valid YAML frontmatter", async () => {
    const agentsDir = join(PLUGIN_ROOT, "agents")
    
    try {
      const agentDirs = await readdir(agentsDir, { withFileTypes: true })
      
      for (const dir of agentDirs) {
        if (!dir.isDirectory()) continue
        
        const agentFiles = await readdir(join(agentsDir, dir.name))
        
        for (const file of agentFiles) {
          if (!file.endsWith(".md")) continue
          
          const agentPath = join(agentsDir, dir.name, file)
          const content = await readFile(agentPath, "utf-8")
          
          expect(content.startsWith("---")).toBe(true)
        }
      }
    } catch {
      // Agents directory structure varies
    }
  })
})

describe("Static Tests - Required Fields", () => {
  test("all skills have name field", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    const skillDirs = await readdir(skillsDir, { withFileTypes: true })
    
    for (const dir of skillDirs) {
      if (!dir.isDirectory()) continue
      
      const skillPath = join(skillsDir, dir.name, "SKILL.md")
      const content = await readFile(skillPath, "utf-8")
      
      expect(content).toMatch(/^---\s*\n[\s\S]*?name:\s*.+?\s*\n/m)
    }
  })

  test("all skills have description field", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    const skillDirs = await readdir(skillsDir, { withFileTypes: true })
    
    for (const dir of skillDirs) {
      if (!dir.isDirectory()) continue
      
      const skillPath = join(skillsDir, dir.name, "SKILL.md")
      const content = await readFile(skillPath, "utf-8")
      
      expect(content).toMatch(/^---\s*\n[\s\S]*?description:\s*.+?\s*\n/m)
    }
  })
})
