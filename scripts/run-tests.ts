#!/usr/bin/env bun
/**
 * Test Runner for Compound Engineering Plugin
 * 
 * Run tests with:
 *   bun run test:static     # Fast static tests
 *   bun run test:syntax     # Syntax validation
 *   bun run test:behavioral # Behavioral tests
 *   bun run test:all        # All tests
 */

const testPaths = {
  static: "./tests/static",
  syntax: "./tests/syntax", 
  behavioral: "./tests/behavioral",
  evaluation: "./tests/evaluation",
}

const args = process.argv.slice(2)
const target = args[0] || "all"

async function runTests(path: string) {
  console.log(`\n📋 Running tests in ${path}...`)
  
  const { spawn } = Bun.spawn(["bun", "test", path], {
    stdout: "inherit",
    stderr: "inherit"
  })
  
  const exitCode = await spawn.exited
  
  if (exitCode === 0) {
    console.log(`✅ ${path} passed`)
  } else {
    console.log(`❌ ${path} failed`)
  }
  
  return exitCode
}

async function main() {
  console.log("🧪 Compound Engineering Plugin Test Runner")
  console.log("==========================================\n")
  
  let exitCode = 0
  
  switch (target) {
    case "static":
      exitCode = await runTests(testPaths.static)
      break
      
    case "syntax":
      if (await Bun.file(testPaths.syntax).exists()) {
        exitCode = await runTests(testPaths.syntax)
      } else {
        console.log("📝 No syntax tests defined yet")
      }
      break
      
    case "behavioral":
      if (await Bun.file(testPaths.behavioral).exists()) {
        exitCode = await runTests(testPaths.behavioral)
      } else {
        console.log("📝 No behavioral tests defined yet")
      }
      break
      
    case "evaluation":
      console.log("📝 Evaluation tests require PromptFoo - see tests/evaluation/promptfoo.yaml")
      break
      
    case "all":
    default:
      // Run static tests
      exitCode = await runTests(testPaths.static)
      
      // Run syntax if exists
      if (await Bun.file(testPaths.syntax).exists()) {
        const syntaxCode = await runTests(testPaths.syntax)
        exitCode = exitCode || syntaxCode
      }
      
      // Run behavioral if exists
      if (await Bun.file(testPaths.behavioral).exists()) {
        const behavioralCode = await runTests(testPaths.behavioral)
        exitCode = exitCode || behavioralCode
      }
      
      console.log("\n📝 Evaluation tests: bun run test:evaluation")
      break
  }
  
  console.log("\n==========================================")
  
  process.exit(exitCode)
}

main()
