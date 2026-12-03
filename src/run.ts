import { readFile } from 'node:fs/promises'
import type { Day } from './types.ts'

const [mode, arg] = process.argv.slice(2)
if ((mode !== 'fake' && mode !== 'real') || arg === undefined || !/^\d{1,2}$/.test(arg)) {
  console.error('usage: pnpm fake <day> | pnpm real <day>')
  process.exit(1)
}
const dd = arg.padStart(2, '0')
const inputPath = `inputs/${dd}.${mode}.txt`

const day = await import(`./days/day${dd}.ts`) as Day
const input = await readFile(new URL(`../${inputPath}`, import.meta.url), 'utf8')
  .catch(() => {
    console.error(`no input yet: paste it into ${inputPath}`)
    process.exit(1)
  })

console.log('part 1:\n\n', day.part1(input))
console.log('part 2:\n\n', day.part2(input))
