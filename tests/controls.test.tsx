import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { Field, PrimaryAction } from '@/components/ui/controls'

it('keeps the required input inside its visible label', () => {
  const html = renderToStaticMarkup(
    <Field label="Company">
      <input name="company_name" required />
    </Field>,
  )
  expect(html).toMatch(/<label[^>]*>Company<input[^>]*\/><\/label>/)
  expect(html).toContain('name="company_name"')
  expect(html).toContain('required=""')
})

it('uses a link for navigation and a submit button for forms', () => {
  expect(renderToStaticMarkup(<PrimaryAction href="/applications/new">New</PrimaryAction>)).toMatch(
    /<a [^>]*href="\/applications\/new"[^>]*>New<\/a>/,
  )
  expect(renderToStaticMarkup(<PrimaryAction>Save</PrimaryAction>)).toMatch(
    /<button [^>]*type="submit">Save<\/button>/,
  )
})
