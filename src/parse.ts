// each line in a list, can also take a custom separator
export const lines = (input: string, pattern: RegExp = /\r?\n/): string[] => input.trimEnd().split(pattern)

// get you a lovely [y][x] grid
export const grid = (input: string): string[][] => lines(input).map(line => [...line])
