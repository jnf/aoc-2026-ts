import { lines } from '../parse.ts'

type Sorter = (a: [string, number], b: [string, number]) => number

const count = (raw: string[]): [string, number][] =>
  Object.entries(raw.reduce<Record<string, number>>((acc, id) => {
    acc[id] = (acc[id] ?? 0) + 1
    return acc
  }, {}))

const product = (counted: [string, number][], s: Sorter): number => {
  return counted
    .sort(s)
    .slice(0, 3)
    .reduce((p, [i]) => p * Number(i), 1)
}

export const part1 = (input: string): number =>
  product(count(lines(input)), ([, a], [, b]) => b - a)

export const part2 = (input: string): number =>
  product(count(lines(input)), ([, a], [, b]) => a - b)
