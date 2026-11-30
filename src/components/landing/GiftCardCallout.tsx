import type { Dictionary } from '@/i18n'
import { LINKS } from '@/data/site'
import { ScrollReveal } from './ScrollReveal'

export function GiftCardCallout({ dict }: { dict: Dictionary }) {
	return (
		<section className="py-12 bg-base-200" aria-labelledby="gift-card-heading">
			<div className="container mx-auto px-4">
				<ScrollReveal y={30} className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-box border border-secondary/30 bg-secondary/15 p-8 text-center">
					<h2 id="gift-card-heading" className="font-display text-3xl text-primary">{dict['home.giftcard.heading']}</h2>
					<p className="text-base-content/75">{dict['home.giftcard.body']}</p>
					<a href={LINKS.giftCards} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
						{dict['home.giftcard.cta']}
					</a>
				</ScrollReveal>
			</div>
		</section>
	)
}
