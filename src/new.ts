import { writeFile } from 'node:fs/promises'

const arg = process.argv[2]
if (arg === undefined || !/^\d{1,2}$/.test(arg)) {
  console.error('usage: pnpm new <day>')
  process.exit(1)
}

const dd = arg.padStart(2, '0')
const template = `import { lines } from '../parse.ts'

export const part1 = (input: string): number => {
  return lines(input).length
}

export const part2 = (input: string): number => {
  return lines(input).length
}
`

const files: Array<[path: string, contents: string]> = [
  [`src/days/day${dd}.ts`, template],
  [`inputs/${dd}.fake.txt`, ''],
  [`inputs/${dd}.real.txt`, '']
]

for (const [path, contents] of files) {
  try {
    // `wx` -- don't clobber existing paths
    await writeFile(new URL(`../${path}`, import.meta.url), contents, { flag: 'wx' })
    console.log(`created  ${path}`)
  } catch (err) {
    if (err instanceof Error && 'code' in err && err.code === 'EEXIST') {
      console.log(`exists   ${path} (noop)`)
    } else {
      throw err
    }
  }
}
