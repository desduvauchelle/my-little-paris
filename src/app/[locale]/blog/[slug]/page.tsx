import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import {
	getBlogPost,
	getBlogTopicsForPost,
	getRelatedPosts,
	getBlogAuthorById,
	getBusinessConfig,
	resolveBlogRedirect,
} from '@growth-engine/sdk-server'
import { OptimizedBlogContent } from '@/components/blog/OptimizedBlogContent'
import { TopicChips } from '@growth-engine/sdk-client/components'
import { RelatedPosts } from '@/components/blog/RelatedPosts'
import { BLOG_ARTICLE_SIZES, canOptimizeBlogImage } from '@/lib/blog-images'
import { getDictionary } from '@/i18n'
import { defaultLocale } from '@/i18n/config'
import { getDb, safeQuery } from '@/lib/db'
import { formatDate, localePrefix, localizedPath } from '@/lib/i18n-utils'
import { buildBlogLanguageAlternates, buildUrl } from '@/lib/sitemap-shared'
import { buildPageMetadata } from '@/lib/seo'
import { getBlogCtaKind, insertBlogCta } from '@/lib/blog-cta'
import { normalizeBlogKeywords } from '@/lib/blog-keywords'
import { AuthorByline } from '@/components/blog/AuthorByline'

export const revalidate = 120

// Next passes dynamic params still percent-encoded, so a slug like `adapté`
// arrives as `adapt%C3%A9` and the DB lookup misses → 404 on a sitemap URL.
function decodeSlug(slug: string) {
	try {
		return decodeURIComponent(slug).normalize('NFC')
	} catch {
		return slug
	}
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
	const { locale, slug: rawSlug } = await params
	const slug = decodeSlug(rawSlug)
	const post = await safeQuery(null, () => getBlogPost(getDb(), slug, locale))
	if (!post) return {}
	const languageAlternates = await buildBlogLanguageAlternates(post)
	return buildPageMetadata({
		path: `/blog/${slug}`,
		locale,
		title: post.seoTitle ?? post.title,
		description: post.seoDesc,
		image: post.heroImageUrl,
		type: 'article',
		brand: false,
		languageAlternates,
	})
}

export default async function BlogPostPage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>
}) {
	const { locale, slug: rawSlug } = await params
	const slug = decodeSlug(rawSlug)
	const dict = await getDictionary(locale)

	const post = await safeQuery(null, () => getBlogPost(getDb(), slug, locale))
	if (!post) {
		// Renamed, unpublished, deleted or wrong-language address: 308 to where the
		// article lives now. A failed lookup is logged by safeQuery and 404s.
		// permanentRedirect throws, so it stays outside safeQuery.
		const redirect = await safeQuery(null, () =>
			resolveBlogRedirect(getDb(), slug, locale, { defaultLocale }),
		)
		if (redirect) permanentRedirect(redirect.path)
		notFound()
	}

	const [relatedPosts, topics, author, business] = await Promise.all([
		safeQuery([], () => getRelatedPosts(getDb(), post, { locale })),
		safeQuery([], () => getBlogTopicsForPost(getDb(), post)),
		post.authorId
			? safeQuery(null, () => getBlogAuthorById(getDb(), post.authorId!))
			: Promise.resolve(null),
		safeQuery(null, () => getBusinessConfig(getDb())),
	])

	const date = formatDate(post.createdAt, locale)
	const ctaKind = getBlogCtaKind(post)
	const ctaMarkdown =
		ctaKind === 'party'
			? `${dict['blog.cta.party.intro']} [${dict['blog.cta.party.link']}](${localizedPath('/party', locale)})`
			: `[${dict['blog.cta.reservations.link']}](${localizedPath('/reservations', locale)})`

	return (
		<div className="container mx-auto px-4 py-12">
			<nav className="mb-8">
				<Link href={localizedPath('/blog', locale)} className="text-sm text-primary hover:underline">
					← {dict['blog.back']}
				</Link>
			</nav>

			<article className="max-w-3xl mx-auto">
				{post.heroImageUrl && (
					<figure className="relative aspect-video overflow-hidden rounded-xl mb-8">
						<Image
							fill
							loading="eager"
							sizes={BLOG_ARTICLE_SIZES}
							unoptimized={!canOptimizeBlogImage(post.heroImageUrl)}
							src={post.heroImageUrl}
							alt={post.title}
							className="w-full h-full object-cover"
						/>
					</figure>
				)}

				<time className="text-sm text-base-content/65">{date}</time>
				<h1 className="text-4xl font-bold mt-2 mb-4">{post.title}</h1>

				{author && (
					<div className="mb-8">
						<AuthorByline author={author} locale={locale} />
					</div>
				)}

				<OptimizedBlogContent
					html={insertBlogCta(post.content, ctaMarkdown)}
					post={{ ...post, keywords: normalizeBlogKeywords(post.keywords) }}
					canonicalUrl={buildUrl(`/blog/${slug}`, locale)}
					{...(author ? { author } : {})}
					{...(business ? { business } : {})}
				/>

				<TopicChips
					topics={topics}
					locale={locale}
					localePrefix={localePrefix(locale)}
					label={dict['blog.filed.under']}
					showCounts={false}
					className="mt-10"
				/>
			</article>

			<div className="max-w-5xl mx-auto">
				<RelatedPosts
					posts={relatedPosts}
					currentSlug={slug}
					locale={locale}
					localePrefix={localePrefix(locale)}
					heading={dict['blog.related.posts']}
				/>
			</div>
		</div>
	)
}
