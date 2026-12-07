import { localizedPath } from '@/lib/i18n-utils'

/** Strip a leading configured-locale segment to recover the locale-agnostic path. */
export function stripLocalePrefix(pathname: string, locales: string[]): string {
	const segments = pathname.split('/')
	const firstSegment = segments[1] ?? ''
	return locales.includes(firstSegment) ? `/${segments.slice(2).join('/')}` : pathname
}

/**
 * Where the language switcher should navigate.
 *
 * - `alternateHref`: the page's `<link rel=alternate hreflang=newLocale>` href, if any.
 * - Blog topic pages are per-locale (slugs differ), so with no alternate we go to
 *   the target locale's blog index rather than a same-slug URL that would 404.
 * - Everything else falls back to the same path under the target locale.
 */
export function resolveSwitchTarget({
	pathname,
	locales,
	newLocale,
	alternateHref,
	origin,
}: {
	pathname: string
	locales: string[]
	newLocale: string
	alternateHref?: string | null
	origin: string
}): string {
	if (alternateHref) {
		const url = new URL(alternateHref)
		if (url.origin === origin) return `${url.pathname}${url.search}${url.hash}`
	}
	const barePath = stripLocalePrefix(pathname, locales)
	if (barePath.startsWith('/blog/topic/')) return localizedPath('/blog', newLocale)
	return localizedPath(barePath, newLocale)
}
