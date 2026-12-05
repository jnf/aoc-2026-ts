const BEACONS = ['r', 'o', 'y', 'g', 'b', 'v'] as const
type Beacon = (typeof BEACONS)[number]
type BeaconGroup = Record<Beacon, number>

const isBeacon = (c: string): c is Beacon => (BEACONS as readonly string[]).includes(c)
const asBeaconList = (raw: string): Beacon[] => raw
  .trim()
  .split('')
  .map((c) => {
    if (!isBeacon(c)) throw new Error(`bad beacon: ${JSON.stringify(c)}`)
    return c
  })
const lx = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
} as const

const score = (program: Beacon[]): number => {
  let prev: Beacon = 'r'
  return program.reduce((a, n) => {
    a += lx[prev][n]
    prev = n
    return a
  }, 0)
}

const maxFor = (b: Beacon, bg: BeaconGroup): Beacon => {
  const a: Beacon[] = BEACONS.filter((b) => bg[b] > 0)
  if (a.length === 1) return a[0] as Beacon
  const s = a.sort((x, y) => lx[b][y] - lx[b][x])
  return s[0] as Beacon
}

export const part1 = (input: string): number =>
  score(asBeaconList(input))

export const part2 = (input: string): number => {
  const pool = asBeaconList(input)
  const bg = pool.reduce((acc, b) => {
    acc[b] += 1
    return acc
  }, Object.fromEntries(BEACONS.map(b => [b, 0])) as BeaconGroup)

  let p: Beacon = 'r'
  const sorted = pool.map(() => {
    const m = maxFor(p, bg)
    bg[m] -= 1
    p = m
    return m
  })
  return score(sorted)
}
