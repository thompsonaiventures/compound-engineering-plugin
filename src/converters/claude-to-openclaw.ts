import { readText } from "../utils/files"
import type {
  ClaudePlugin,
  ClaudeSkill,
} from "../types/claude"
import { parseFrontmatter } from "../utils/frontmatter"

// OpenClaw skill format types
export interface OpenClawBundle {
  skills: { name: string; content: string }[]
}

export type ClaudeToOpenClawOptions = {
  includeSkills: boolean
  includeCommands: boolean
  includeAgents: boolean
}

export function convertClaudeToOpenClaw(
  plugin: ClaudePlugin,
  options: ClaudeToOpenClawOptions,
): OpenClawBundle {
  const skills: { name: string; content: string }[] = []

  if (options.includeSkills) {
    for (const skill of plugin.skills) {
      skills.push(convertSkill(skill))
    }
  }

  return {
    skills,
  }
}

function convertSkill(skill: ClaudeSkill): { name: string; content: string } {
  // Read the actual skill file to get full content
  const raw = readText(skill.skillPath)
  const { data, content } = parseFrontmatter(raw)

  // Extract frontmatter fields
  const name = skill.name
  const description = data.description as string | undefined
  const homepage = data.homepage as string | undefined
  const allowedTools = data["allowed-tools"] as string[] | undefined
  const preconditions = data.preconditions as string[] | undefined

  // Build OpenClaw-format frontmatter
  const frontmatter: Record<string, unknown> = {
    name,
  }

  if (description) {
    frontmatter.description = description
  }

  if (homepage) {
    frontmatter.homepage = homepage
  }

  // Map to OpenClaw metadata format
  if (allowedTools || preconditions) {
    const metadata: Record<string, unknown> = {}
    
    if (allowedTools) {
      metadata.openclaw = {
        allowedTools,
      }
    }

    if (preconditions) {
      if (!metadata.openclaw) metadata.openclaw = {}
      ;(metadata.openclaw as Record<string, unknown>).preconditions = preconditions
    }

    frontmatter.metadata = metadata
  }

  // Format frontmatter as YAML
  const frontmatterYaml = formatYamlFrontmatter(frontmatter)
  
  // Return with OpenClaw-formatted frontmatter + original body
  const newContent = `${frontmatterYaml}\n${content}`

  return {
    name: skill.name,
    content: newContent,
  }
}

function formatYamlFrontmatter(frontmatter: Record<string, unknown>): string {
  const lines: string[] = ["---"]
  
  for (const [key, value] of Object.entries(frontmatter)) {
    if (value === undefined || value === null) continue
    
    if (typeof value === "string") {
      // Escape quotes in strings
      const escaped = value.replace(/"/g, '\\"')
      lines.push(`${key}: "${escaped}"`)
    } else if (typeof value === "boolean") {
      lines.push(`${key}: ${value}`)
    } else if (Array.isArray(value)) {
      if (value.length === 0) {
        lines.push(`${key}: []`)
      } else {
        lines.push(`${key}:`)
        for (const item of value) {
          lines.push(`  - ${item}`)
        }
      }
    } else if (typeof value === "object") {
      lines.push(`${key}:`)
      for (const [subKey, subValue] of Object.entries(value as Record<string, unknown>)) {
        if (typeof subValue === "object" && subValue !== null && !Array.isArray(subValue)) {
          lines.push(`  ${subKey}:`)
          for (const [subSubKey, subSubValue] of Object.entries(subValue as Record<string, unknown>)) {
            if (Array.isArray(subSubValue)) {
              lines.push(`    ${subSubKey}:`)
              for (const item of subSubValue) {
                lines.push(`      - ${item}`)
              }
            } else {
              lines.push(`    ${subSubKey}: ${JSON.stringify(subSubValue)}`)
            }
          }
        } else if (Array.isArray(subValue)) {
          lines.push(`  ${subSubKey}:`)
          for (const item of subValue) {
            lines.push(`    - ${item}`)
          }
        } else {
          lines.push(`  ${subKey}: ${JSON.stringify(subValue)}`)
        }
      }
    }
  }
  
  lines.push("---")
  
  return lines.join("\n")
}
