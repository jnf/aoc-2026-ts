import { test } from 'node:test'
import assert from 'node:assert/strict'
import { grid, lines } from './parse.ts'

test('lines: trailing newline is not an extra line', () => {
  assert.deepEqual(lines('a\nb\n'), ['a', 'b'])
})

test('lines: tolerates CRLF', () => {
  assert.deepEqual(lines('a\r\nb\r\n'), ['a', 'b'])
})

test('lines: splitting pattern can be injected', () => {
  assert.deepEqual(lines('a234b5c', /\d+/), ['a', 'b', 'c'])
})

test('grid: rows of single characters', () => {
  assert.deepEqual(grid('ab\ncd\n'), [['a', 'b'], ['c', 'd']])
})
