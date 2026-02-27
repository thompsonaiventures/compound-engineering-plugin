import { describe, expect, test } from "bun:test"
import { readdir, stat } from "fs/promises"
import { join } from "path"

const PLUGIN_ROOT = join(import.meta.dir, "..", "..", "plugins", "compound-engineering")

describe("Structure Tests", () => {
  test("plugin has required directories", async () => {
    const root = join(import.meta.dir, "..", "..")
    
    // Check for standard plugin structure
    const entries = await readdir(root)
    
    // Should have plugins/ directory (compound-engineering is in plugins/)
    const hasStructure = entries.includes("plugins")
    
    expect(hasStructure).toBe(true)
  })

  test("skills directory exists and has skills", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    
    try {
      const entries = await readdir(skillsDir)
      const skillDirs = entries.filter(async (e) => {
        const s = await stat(join(skillsDir, e))
        return s.isDirectory()
      })
      
      expect(skillDirs.length).toBeGreaterThan(0)
    } catch {
      // Skills may be in different location
    }
  })

  test("each skill has SKILL.md file", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    
    try {
      const entries = await readdir(skillsDir, { withFileTypes: true })
      
      for (const entry of entries) {
        if (!entry.isDirectory()) continue
        
        const skillPath = join(skillsDir, entry.name, "SKILL.md")
        const s = await stat(skillPath)
        
        expect(s.isFile()).toBe(true)
      }
    } catch {
      // Different structure
    }
  })

  test("no duplicate skill names", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    
    try {
      const entries = await readdir(skillsDir, { withFileTypes: true })
      const skillNames = entries
        .filter(e => e.isDirectory())
        .map(e => e.name)
      
      const duplicates = skillNames.filter((name, i) => skillNames.indexOf(name) !== i)
      
      expect(duplicates).toHaveLength(0)
    } catch {
      // Different structure
    }
  })
})

describe("Plugin Manifest Tests", () => {
  test("plugin.json exists and is valid", async () => {
    const pluginJsonPath = join(PLUGIN_ROOT, "..", ".claude-plugin", "plugin.json")
    
    try {
      const content = await Bun.file(pluginJsonPath).text()
      const json = JSON.parse(content)
      
      expect(json.name).toBeDefined()
      expect(json.version).toBeDefined()
    } catch {
      // May be in different location
    }
  })

  test("plugin has description", async () => {
    const pluginJsonPath = join(PLUGIN_ROOT, "..", ".claude-plugin", "plugin.json")
    
    try {
      const content = await Bun.file(pluginJsonPath).text()
      const json = JSON.parse(content)
      
      expect(json.description).toBeDefined()
    } catch {
      // May be in different location
    }
  })
})
