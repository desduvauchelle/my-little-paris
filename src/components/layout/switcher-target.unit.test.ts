import { beforeEach, describe, expect, it, vi } from 'vitest'

describe('resolveSwitchTarget', () => {
	beforeEach(() => {
		vi.resetModules()
		vi.doMock('@/i18n/config', () => ({
			defaultLocale: 'en',
			supportedLocales: ['en', 'fr', 'zh'],
			isMultiLang: true,
		}))
	})

	const base = { locales: ['en', 'fr', 'zh'], origin: 'https://example.com' }

	it('topic page without target hreflang goes to the target blog index', async () => {
		const { resolveSwitchTarget } = await import('./switcher-target')
		expect(resolveSwitchTarget({ ...base, pathname: '/blog/topic/play-cafe', newLocale: 'fr' })).toBe('/fr/blog')
		expect(resolveSwitchTarget({ ...base, pathname: '/fr/blog/topic/x', newLocale: 'en' })).toBe('/blog')
	})

	it('topic page with hreflang follows it', async () => {
		const { resolveSwitchTarget } = await import('./switcher-target')
		expect(
			resolveSwitchTarget({
				...base,
				pathname: '/blog/topic/eat',
				newLocale: 'fr',
				alternateHref: 'https://example.com/fr/blog/topic/eat',
			}),
		).toBe('/fr/blog/topic/eat')
	})

	it('non-topic pages keep the same-path fallback', async () => {
		const { resolveSwitchTarget } = await import('./switcher-target')
		expect(resolveSwitchTarget({ ...base, pathname: '/contact', newLocale: 'fr' })).toBe('/fr/contact')
		expect(resolveSwitchTarget({ ...base, pathname: '/fr/contact', newLocale: 'en' })).toBe('/contact')
		expect(resolveSwitchTarget({ ...base, pathname: '/fr/blog/post', newLocale: 'zh' })).toBe('/zh/blog/post')
	})
})
