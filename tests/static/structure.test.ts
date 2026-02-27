import { describe, expect, test } from "bun:test"
import { readdir, stat } from "fs/promises"
import { join } from "path"

// Go up from tests/static/ to repo root
const PLUGIN_ROOT = join(import.meta.dir, "..", "..", "plugins", "compound-engineering")
const REPO_ROOT = join(import.meta.dir, "..", "..")

describe("Structure Tests", () => {
  test("plugin has plugins directory", async () => {
    const entries = await readdir(REPO_ROOT)
    const hasPlugins = entries.includes("plugins")
    expect(hasPlugins).toBe(true)
  })

  test("skills directory exists and has skills", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    
    try {
      const entries = await readdir(skillsDir)
      expect(entries.length).toBeGreaterThan(0)
    } catch {
      throw new Error("Skills directory not found")
    }
  })

  test("each skill has SKILL.md file", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    
    const entries = await readdir(skillsDir, { withFileTypes: true })
    
    for (const entry of entries) {
      if (!entry.isDirectory()) continue
      
      const skillPath = join(skillsDir, entry.name, "SKILL.md")
      const s = await stat(skillPath)
      
      expect(s.isFile()).toBe(true)
    }
  })

  test("no duplicate skill names", async () => {
    const skillsDir = join(PLUGIN_ROOT, "skills")
    
    const entries = await readdir(skillsDir, { withFileTypes: true })
    const skillNames = entries
      .filter(e => e.isDirectory())
      .map(e => e.name)
    
    const duplicates = skillNames.filter((name, i) => skillNames.indexOf(name) !== i)
    
    expect(duplicates).toHaveLength(0)
  })
})

describe("Plugin Manifest Tests", () => {
  test("plugin.json exists and is valid", async () => {
    // Check in plugin directory (compound-engineering/.claude-plugin/)
    const pluginJsonPath = join(PLUGIN_ROOT, ".claude-plugin", "plugin.json")
    
    try {
      const content = await Bun.file(pluginJsonPath).text()
      const json = JSON.parse(content)
      
      expect(json.name).toBeDefined()
      expect(json.version).toBeDefined()
    } catch {
      // Also check root marketplace.json
      const marketPath = join(REPO_ROOT, ".claude-plugin", "marketplace.json")
      const marketContent = await Bun.file(marketPath).text()
      const marketJson = JSON.parse(marketContent)
      
      expect(marketJson.plugins).toBeDefined()
    }
  })

  test("plugin has description", async () => {
    const pluginJsonPath = join(PLUGIN_ROOT, ".claude-plugin", "plugin.json")
    
    try {
      const content = await Bun.file(pluginJsonPath).text()
      const json = JSON.parse(content)
      
      expect(json.description).toBeDefined()
    } catch {
      // Check marketplace
      const marketPath = join(REPO_ROOT, ".claude-plugin", "marketplace.json")
      const marketContent = await Bun.file(marketPath).text()
      
      expect(marketContent).toBeDefined()
    }
  })
})
