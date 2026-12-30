// Deploys the GraphQL API as the first step of the Studio build.
//
// In a build nobody can answer questions, so the Sanity CLI stops when the API reports "dangerous"
// changes. Since Sanity 7 that also covers the optional fields that a new schema field adds to the
// filter and sorting input types, which the CLI used to let through. Such a field cannot break an
// existing query. So when those additions are the only changes reported, deploy again with
// `--force`. Anything else, breaking changes above all, still stops the build.
const { spawnSync } = require('node:child_process')

const DEPLOY = ['graphql', 'deploy', '--playground']
const SAFE_CHANGE = /^An optional field \S+ on input type \S+ was added\.$/
const DANGEROUS_HEADING = 'Found potentially dangerous changes from previous schema:'
const BREAKING_HEADING = 'Found BREAKING changes from previous schema:'
const NEEDS_CONFIRMATION = 'requires confirmation'

function run(args) {
  const result = spawnSync('sanity', args, { encoding: 'utf8' })
  if (result.error) throw result.error
  process.stdout.write(result.stdout)
  process.stderr.write(result.stderr)
  return { status: result.status ?? 1, output: `${result.stdout}\n${result.stderr}` }
}

// True when the CLI stopped to ask for confirmation and every change it lists is a safe addition.
function onlySafeAdditions(output) {
  // eslint-disable-next-line no-control-regex
  const lines = output.replace(/\u001b\[[0-9;]*[A-Za-z]/g, '').split(/\r?\n/)
  const text = lines.join('\n')
  if (!text.includes(NEEDS_CONFIRMATION) || text.includes(BREAKING_HEADING)) return false

  const start = lines.findIndex((line) => line.includes(DANGEROUS_HEADING))
  if (start === -1) return false

  const changes = []
  for (const line of lines.slice(start + 1)) {
    const match = line.match(/^\s*- (.+)$/)
    if (!match) break
    changes.push(match[1].trim())
  }
  return changes.length > 0 && changes.every((change) => SAFE_CHANGE.test(change))
}

const first = run(DEPLOY)
if (first.status === 0) process.exit(0)

if (!onlySafeAdditions(first.output)) process.exit(first.status)

console.log('\nOnly optional input fields were added: deploying with --force.\n')
process.exit(run([...DEPLOY, '--force']).status)
