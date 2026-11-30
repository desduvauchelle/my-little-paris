import Link from 'next/link'
import Image from 'next/image'
import type { Dictionary } from '@/i18n'
import { supportedLocales } from '@/i18n/config'
import { localizedPath } from '@/lib/i18n-utils'
import { LINKS } from '@/data/site'
import { SocialIcon } from './SocialIcon'
import { MapPinIcon, PhoneIcon } from './ContactIcons'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileMenu } from './MobileMenu'
import { HeaderBookButton } from './HeaderBookButton'

export function Header({ dict, locale }: { dict: Dictionary; locale: string }) {
	// Reservations is promoted out of this list into the booking button below;
	// Our Story lives in the footer only.
	const NAV_LINKS = [
		{ href: localizedPath('/menu', locale), label: dict['nav.menu'] },
		{ href: localizedPath('/play', locale), label: dict['nav.play'] },
		{ href: localizedPath('/party', locale), label: dict['nav.party'] },
		{ href: localizedPath('/events', locale), label: dict['nav.events'] },
		{ href: localizedPath('/gallery', locale), label: dict['nav.gallery'] },
		{ href: LINKS.giftCards, label: dict['nav.giftcards'], external: true },
	]

	// Address and phone shortcuts. Both jump to the "Visit Us" strip above the
	// footer, which carries the address, the map and a tap-to-call number —
	// and which renders on every page, so these are never dead anchors.
	const contactShortcuts = (
		<>
			<a
				href="#visit"
				aria-label={dict['nav.visit']}
				title={dict['nav.visit']}
				className="inline-flex h-11 w-11 items-center justify-center text-white/70 transition-colors hover:text-white"
			>
				<MapPinIcon className="h-[1.15rem] w-[1.15rem]" />
			</a>
			<a
				href="#visit"
				aria-label={dict['nav.call']}
				title={dict['nav.call']}
				className="inline-flex h-11 w-11 items-center justify-center text-white/70 transition-colors hover:text-white"
			>
				<PhoneIcon className="h-[1.15rem] w-[1.15rem]" />
			</a>
		</>
	)

	// Same primary action on desktop and mobile — on mobile it sits beside the
	// hamburger so it never costs a tap to find.
	const primaryAction = (
		<HeaderBookButton
			reservationsPath={localizedPath('/reservations', locale)}
			label={dict['nav.book']}
		/>
	)

	return (
		<header className="navy-section sticky top-0 z-50 shadow-md">
			<div className="navbar container mx-auto px-4">
				<div className="flex-1">
					<Link href={localizedPath('/', locale)} className="inline-flex min-h-11 items-center" aria-label={`My Little Paris Café & Play — ${dict['nav.home']}`}>
						<Image
							src="/images/logo-white.webp"
							alt="My Little Paris Café & Play"
							width={180}
							height={41}
							priority
							className="h-7 w-auto max-w-none shrink-0 sm:h-9"
						/>
					</Link>
				</div>

				{/* Desktop nav */}
				<nav className="hidden xl:flex items-center gap-5">
					{NAV_LINKS.map((link) => {
						const cls = 'inline-flex min-h-11 items-center text-sm text-white/85 hover:text-white transition-colors'
						return link.external ? (
							<a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
								{link.label}
							</a>
						) : (
							<Link key={link.href} href={link.href} className={cls}>
								{link.label}
							</Link>
						)
					})}
					<span className="flex items-center gap-3 border-l border-white/20 pl-3">{contactShortcuts}</span>
					<span className="flex items-center gap-2 border-l border-white/20 pl-3">
						<SocialIcon platform="facebook" href={LINKS.facebook} className="text-white/70 hover:text-white" />
						<SocialIcon platform="instagram" href={LINKS.instagram} className="text-white/70 hover:text-white" />
						<SocialIcon platform="yelp" href={LINKS.yelp} className="text-white/70 hover:text-white" />
					</span>
					<LanguageSwitcher locale={locale} locales={supportedLocales} label={dict['nav.selectLanguage']} variant="onDark" />
					{primaryAction}
				</nav>

				{/* Mobile nav — client component handles toggle state */}
				<div className="flex items-center gap-2 xl:hidden">
					{primaryAction}
					<MobileMenu
						links={NAV_LINKS}
						locale={locale}
						locales={supportedLocales}
						openLabel={dict['nav.openMenu']}
						closeLabel={dict['nav.closeMenu']}
						navLabel={dict['footer.navigation']}
						languageLabel={dict['nav.selectLanguage']}
						extras={
							// Same destination as the desktop icons, but labelled —
							// bare glyphs in a dropdown make people guess.
							<>
				<a href="#visit" className="flex min-h-11 items-center gap-3 text-base-content/70 transition-colors hover:text-primary">
									<MapPinIcon className="h-[1.15rem] w-[1.15rem] text-secondary" />
									{dict['nav.visit']}
								</a>
				<a href="#visit" className="flex min-h-11 items-center gap-3 text-base-content/70 transition-colors hover:text-primary">
									<PhoneIcon className="h-[1.15rem] w-[1.15rem] text-secondary" />
									{dict['nav.call']}
								</a>
							</>
						}
					/>
				</div>
			</div>
		</header>
	)
}
