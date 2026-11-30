/**
 * Business identity & contact facts for My Little Paris Café & Play.
 * Single source of truth for the static marketing pages.
 *
 * Sourced from the live site (scraped 2026-07-20). The Growth Engine
 * business config (useBusinessConfig) can override hours/contact at
 * runtime once the Brain backend is connected.
 */

export const BUSINESS = {
	name: 'My Little Paris Café & Play',
	shortName: 'My Little Paris',
	tagline: 'Café & Play',
	city: 'San Gabriel, CA',
	description:
		"San Gabriel's French-themed children's café and indoor playground, with a full-service restaurant, open play, family events, and birthday party packages.",
	// ⚠️ The live site shows two addresses: the site-wide footer says
	// "416 E. Las Tunas Drive, Unit C" while the /party page footer says
	// "232 W. Valley Blvd Suite 108". Using the site-wide one until the
	// client confirms.
	address: {
		street: '416 E. Las Tunas Drive, Unit C',
		city: 'San Gabriel',
		state: 'CA',
		zip: '91776',
	},
	phoneDisplay: '626-657-8811',
	phoneHref: 'tel:+16266578811',
	smsHref: 'sms:+16266578811',
	email: 'hello@my-little-paris.com',
	legalEntity: 'My Little Paris Café & Play',
	/** ISO date the legal documents were last revised. Bump when you edit them. */
	legalUpdated: '2026-07-31',
} as const

/**
 * Hostnames whose links count as a booking click. The Growth SDK records a
 * click on any anchor pointing at these (or any subdomain of them) as a
 * `booking` conversion, which is the only way we can see the reservation and
 * membership handoffs: both leave this domain for Acuity, so GA4 reports the
 * visit as a bounce and the booking itself happens somewhere we cannot read.
 *
 * Deliberately NOT listed: waiver.smartwaiver.com (signing a waiver is a
 * prerequisite, not a booking) and the directions links (no click kind fits
 * them yet, and calling them bookings would inflate the booking metric).
 */
export const BOOKING_HOSTS = [
	// The Eat & Play reservation calendar (LINKS.reservations).
	'mylittleparis.as.me',
	// The events calendar and the membership catalog (LINKS.events, LINKS.memberships).
	// Subdomains match, so this covers app.acuityscheduling.com.
	'acuityscheduling.com',
] as const

export const LINKS = {
	reservations: 'https://mylittleparis.as.me/schedule/829c0aaf/appointment/22832985/calendar/5514130',
	events: 'https://app.acuityscheduling.com/schedule.php?owner=22945936&ref=sched_block&isInConfig=false&calendarID=6310492',
	memberships: 'https://app.acuityscheduling.com/catalog/829c0aaf',
	waiver: 'https://waiver.smartwaiver.com/v/mylittleparis/',
	directions: 'https://maps.app.goo.gl/Hx6W7bYgCP7UjneV9',
	hoursGoogle: 'https://goo.gl/maps/xs235PD7Z3v4p9M66',
	/** Square online gift card order page (external, opens in a new tab). */
	giftCards: 'https://app.squareup.com/gift/ML1286V0X4Y19/order',
	facebook: 'https://www.facebook.com/mylittlepariscafeplay',
	instagram: 'https://www.instagram.com/mylittlepariscafeplay/',
	yelp: 'https://www.yelp.com/biz/my-little-paris-cafe-and-play-san-gabriel',
	/** Direct "write a review" deep link (Place ID verified against the live Maps listing). */
	googleReview: 'https://search.google.com/local/writereview?placeid=ChIJS5VoEqTbwoARwU2PSxn5Spc',
	yelpReview: 'https://www.yelp.com/writeareview/biz/my-little-paris-cafe-and-play-san-gabriel',
} as const

/** Cities called out on the party page for local SEO. */
export const SERVICE_AREA = [
	'Alhambra',
	'Arcadia',
	'Pasadena',
	'Monterey Park',
	'San Marino',
	'Temple City',
	'Rosemead',
	'El Monte',
	'Baldwin Park',
] as const
