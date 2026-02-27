import { mkdir, writeText } from "../utils/files"
import { resolve } from "path"
import type { OpenClawBundle } from "../converters/claude-to-openclaw"

export async function writeOpenClawBundle(outputRoot: string, bundle: OpenClawBundle): Promise<void> {
  // Write skills to skills/ directory
  const skillsDir = resolve(outputRoot, "skills")
  await mkdir(skillsDir, { recursive: true })

  for (const skill of bundle.skills) {
    const skillDir = resolve(skillsDir, skill.name)
    await mkdir(skillDir, { recursive: true })
    const skillFile = resolve(skillDir, "SKILL.md")
    await writeText(skillFile, skill.content)
    console.log(`  Written: ${skillFile}`)
  }
}
