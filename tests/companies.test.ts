import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { searchCompanies } from '@/lib/companies'
import { closeDb, getDb } from '@/lib/db'

describe('searchCompanies', () => {
  let dir: string

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'jobtrail-search-'))
    const insert = getDb(dir).prepare('INSERT INTO companies (name) VALUES (?)')
    for (const name of ['Beta Ltd', 'acme labs', 'Acme']) insert.run(name)
  })

  afterEach(() => {
    closeDb(dir)
    rmSync(dir, { recursive: true, force: true })
  })

  function names(text: string) {
    return searchCompanies(getDb(dir), text).map((company) => company.name)
  }

  it('matches anywhere regardless of case and orders by name', () => {
    expect(names('acm')).toEqual(['Acme', 'acme labs'])
    expect(names('CM')).toEqual(['Acme', 'acme labs'])
  })

  it('matches Unicode case variants and equivalent accent forms', () => {
    getDb(dir).prepare('INSERT INTO companies (name) VALUES (?)').run('École')
    expect(names('école')).toEqual(['École'])
    expect(names('E\u0301CO')).toEqual(['École'])
    expect(names('ecole')).toEqual([])
  })

  it.each([
    ['Straße', 'STRAẞE'],
    ['STRAẞE', 'Straße'],
    ['Straße', 'STRASSE'],
  ])('finds %s with %s', (stored, query) => {
    getDb(dir).prepare('INSERT INTO companies (name) VALUES (?)').run(stored)
    expect(names(query)).toEqual([stored])
  })

  it('handles queries beyond the SQLite LIKE pattern limit', () => {
    expect(names('a'.repeat(50_000))).toEqual([])
  })

  it('trims surrounding whitespace', () => {
    expect(names('  BETA ')).toEqual(['Beta Ltd'])
  })

  it.each(['%', '_', '!'])('matches a literal %s', (symbol) => {
    const name = `A${symbol}B`
    getDb(dir).prepare('INSERT INTO companies (name) VALUES (?)').run(name)
    expect(names(symbol)).toEqual([name])
  })

  it('lists all companies for a blank query', () => {
    expect(names('  ')).toEqual(['Acme', 'acme labs', 'Beta Ltd'])
  })

  it('returns an empty list for no match', () => {
    expect(names('missing')).toEqual([])
  })
})
