#!/usr/bin/env bun
/**
 * Test Runner for Compound Engineering Plugin
 * 
 * Run tests with:
 *   bun run test:static     # Fast static tests
 *   bun run test:behavioral # Behavioral tests
 *   bun run test:all       # All tests
 */

const testPaths = {
  static: "./tests/static",
  behavioral: "./tests/behavioral",
  evaluation: "./tests/evaluation",
}

const args = process.argv.slice(2)
const target = args[0] || "all"

async function runTests(path: string) {
  console.log(`\n📋 Running tests in ${path}...`)
  
  const proc = Bun.spawn(["bun", "test", path], {
    stdout: "inherit",
    stderr: "inherit"
  })
  
  const exitCode = await proc.exited
  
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
      
    case "behavioral":
      exitCode = await runTests(testPaths.behavioral)
      break
      
    case "evaluation":
      console.log("📝 Evaluation tests - requires PromptFoo")
      console.log("   npx promptfoo eval")
      break
      
    case "all":
    default:
      console.log("Running all tests...\n")
      
      // Static tests
      const staticCode = await runTests(testPaths.static)
      exitCode = exitCode || staticCode
      
      // Behavioral tests  
      const behavioralCode = await runTests(testPaths.behavioral)
      exitCode = exitCode || behavioralCode
      
      console.log("\n📝 Evaluation tests: bun run test:evaluation")
      break
  }
  
  console.log("\n==========================================")
  
  process.exit(exitCode)
}

main()
