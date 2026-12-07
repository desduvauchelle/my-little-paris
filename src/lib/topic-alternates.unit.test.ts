import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('topic alternates', () => {
	const originalEnv = process.env

	beforeEach(() => {
		vi.resetModules()
		process.env = { ...originalEnv, SITE_URL: 'https://example.com' }
		vi.doMock('@/i18n/config', () => ({
			defaultLocale: 'en',
			supportedLocales: ['en', 'fr', 'zh'],
			isMultiLang: true,
		}))
	})

	afterEach(() => {
		process.env = originalEnv
		vi.restoreAllMocks()
	})

	it('only includes locales where the topic exists, with bare default URL', async () => {
		const { findTopicLocales, buildTopicAlternates } = await import('./topic-alternates')
		const existing = await findTopicLocales('eat', 'en', ['en', 'fr', 'zh'], async (l) => l === 'fr')
		expect(existing).toEqual(['en', 'fr'])
		expect(
			buildTopicAlternates({
				path: '/blog/topic/eat',
				currentLocale: 'en',
				existingLocales: existing,
				defaultLocale: 'en',
			}),
		).toEqual({
			en: 'https://example.com/blog/topic/eat',
			fr: 'https://example.com/fr/blog/topic/eat',
			'x-default': 'https://example.com/blog/topic/eat',
		})
	})

	it('self-references only and points x-default at itself when default lacks the topic', async () => {
		const { findTopicLocales, buildTopicAlternates } = await import('./topic-alternates')
		const existing = await findTopicLocales('hiver', 'fr', ['en', 'fr', 'zh'], async () => false)
		expect(existing).toEqual(['fr'])
		expect(
			buildTopicAlternates({
				path: '/blog/topic/hiver',
				currentLocale: 'fr',
				existingLocales: existing,
				defaultLocale: 'en',
			}),
		).toEqual({
			fr: 'https://example.com/fr/blog/topic/hiver',
			'x-default': 'https://example.com/fr/blog/topic/hiver',
		})
	})

	it('logs a named warning and treats a failed lookup as absent', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		const { findTopicLocales } = await import('./topic-alternates')
		const existing = await findTopicLocales('x', 'en', ['en', 'fr'], async () => {
			throw new Error('boom')
		})
		expect(existing).toEqual(['en'])
		expect(warn).toHaveBeenCalledWith(
			'[topic-hreflang] lookup failed',
			expect.objectContaining({ slug: 'x', locale: 'fr' }),
		)
	})
})
