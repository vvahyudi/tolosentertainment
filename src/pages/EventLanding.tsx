import { useEffect, useState, type ReactNode } from "react"
import eventHero from "../assets/event/event-hero.webp"
import eventLogo from "../assets/event/event-logo.webp"
import eventPoster from "../assets/event/event-poster.webp"
import tolosLogo from "../assets/event/Tolos-logo.webp"
import "./event.css"

const TICKET_URL = "https://artatix.co.id/event/road-to-lepaspenat-vol-5"
const INSTAGRAM_URL = "https://www.instagram.com/tolos_entertainment/"
const EVENT_PATH = "/road-to-lepaspenat-vol-5/"
const EVENT_NAME = "Road to Lepas Penat Vol. 5"
const EVENT_ID = "road-to-lepaspenat-vol-5"
const EVENT_TITLE = "Road to Lepas Penat Vol. 5 | Tolos Entertainment"
const EVENT_DESCRIPTION =
	"Road to Lepas Penat Vol. 5 hadir 23 Agustus 2026 di Graha Adi Poday, Sumenep. Lihat lineup dan beli tiket resmi melalui Artatix."
const EVENT_SOCIAL_IMAGE = "/road-to-lepaspenat-vol-5-og.png"

const performers = [
	"Mas Aji",
	"La Tasya × Nayla Fardila",
	"Calvin Lorenza feat. MC Heyzulee",
	"Toman",
]

const ticketCategories = [
	{
		name: "Festival",
		period: "Presale 1",
		price: "Rp50.000",
	},
	{
		name: "VIP",
		period: "Presale 1",
		price: "Rp80.000",
	},
	{
		name: "Flash Sale",
		period: "Penjualan ditutup",
		price: "Sold out",
		soldOut: true,
	},
]

type TicketButtonProps = {
	className?: string
	source: TicketSource
}

type TicketAssetLinkProps = {
	ariaLabel: string
	children: ReactNode
	className?: string
	source: TicketSource
}

type TicketSource =
	| "header"
	| "brand"
	| "hero_logo"
	| "hero_button"
	| "hero_image"
	| "lineup_poster"
	| "ticket_section"
	| "ticket_category"
	| "closing"
	| "footer"
	| "mobile_sticky"

function buildTicketUrl(source: TicketSource) {
	const ticketUrl = new URL(TICKET_URL)
	ticketUrl.searchParams.set("utm_source", "tolosentertainment")
	ticketUrl.searchParams.set("utm_medium", "landing_page")
	ticketUrl.searchParams.set("utm_campaign", "road_to_lepaspenat_vol_5")
	ticketUrl.searchParams.set("utm_content", source)

	return ticketUrl.href
}

function trackTicketClick(source: TicketSource) {
	window.fbq?.("trackCustom", "TicketClick", {
		event_name: EVENT_NAME,
		event_id: EVENT_ID,
		destination: "Artatix",
		cta_location: source,
	})
}

function TicketButton({ className = "", source }: TicketButtonProps) {
	return (
		<a
			className={`event-button ${className}`.trim()}
			href={buildTicketUrl(source)}
			aria-label="Beli tiket Road to Lepas Penat Vol. 5 di Artatix"
			onClick={() => trackTicketClick(source)}
		>
			<span>Beli Tiket</span>
			<span className="event-button__mark" aria-hidden="true">
				↗
			</span>
		</a>
	)
}

function TicketAssetLink({
	ariaLabel,
	children,
	className = "",
	source,
}: TicketAssetLinkProps) {
	return (
		<a
			className={`event-asset-link ${className}`.trim()}
			href={buildTicketUrl(source)}
			aria-label={ariaLabel}
			onClick={() => trackTicketClick(source)}
		>
			{children}
		</a>
	)
}

function buildEventSchema() {
	const eventUrl = new URL(EVENT_PATH, window.location.origin).href
	const organizationUrl = new URL("/", window.location.origin).href

	return {
		"@context": "https://schema.org",
		"@type": "MusicEvent",
		"@id": `${eventUrl}#event`,
		name: "Road to Lepas Penat Vol. 5",
		description:
			"Malam musik Tolos Entertainment bersama Mas Aji, La Tasya dan Nayla Fardila, Calvin Lorenza feat. MC Heyzulee, serta Toman.",
		url: eventUrl,
		sameAs: TICKET_URL,
		startDate: "2026-08-23",
		eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
		eventStatus: "https://schema.org/EventScheduled",
		isAccessibleForFree: false,
		image: [
			new URL(EVENT_SOCIAL_IMAGE, window.location.origin).href,
			new URL(eventPoster, window.location.origin).href,
		],
		location: {
			"@type": "Place",
			name: "Graha Adi Poday",
			address: {
				"@type": "PostalAddress",
				addressLocality: "Sumenep",
				addressRegion: "Jawa Timur",
				addressCountry: "ID",
			},
		},
		organizer: {
			"@type": "Organization",
			"@id": `${organizationUrl}#organization`,
			name: "Tolos Entertainment",
			url: organizationUrl,
			sameAs: [INSTAGRAM_URL],
		},
		performer: performers.map((name) => ({
			"@type": "PerformingGroup",
			name,
		})),
		offers: ticketCategories
			.filter((ticket) => !ticket.soldOut)
			.map((ticket) => ({
				"@type": "Offer",
				name: `${ticket.name} ${ticket.period}`,
				price: Number(ticket.price.replace(/\D/g, "")),
				priceCurrency: "IDR",
				availability: "https://schema.org/InStock",
				url: TICKET_URL,
			})),
	}
}

function useEventMetadata() {
	useEffect(() => {
		const previousTitle = document.title
		const eventUrl = new URL(EVENT_PATH, window.location.origin).href
		const socialImageUrl = new URL(EVENT_SOCIAL_IMAGE, window.location.origin)
			.href

		document.title = EVENT_TITLE

		const metaEntries = [
			{ attribute: "name", key: "description", content: EVENT_DESCRIPTION },
			{
				attribute: "name",
				key: "robots",
				content:
					"index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
			},
			{ attribute: "name", key: "theme-color", content: "#0b3b25" },
			{ attribute: "name", key: "author", content: "Tolos Entertainment" },
			{ attribute: "property", key: "og:title", content: EVENT_TITLE },
			{
				attribute: "property",
				key: "og:description",
				content:
					"23 Agustus 2026 di Graha Adi Poday, Sumenep. Tiket resmi tersedia melalui Artatix.",
			},
			{ attribute: "property", key: "og:type", content: "website" },
			{ attribute: "property", key: "og:url", content: eventUrl },
			{ attribute: "property", key: "og:image", content: socialImageUrl },
			{ attribute: "property", key: "og:image:type", content: "image/png" },
			{ attribute: "property", key: "og:image:width", content: "1976" },
			{ attribute: "property", key: "og:image:height", content: "796" },
			{
				attribute: "property",
				key: "og:image:alt",
				content: "Banner resmi Road to Lepas Penat Vol. 5",
			},
			{ attribute: "property", key: "og:locale", content: "id_ID" },
			{
				attribute: "property",
				key: "og:site_name",
				content: "Tolos Entertainment",
			},
			{
				attribute: "name",
				key: "twitter:card",
				content: "summary_large_image",
			},
			{ attribute: "name", key: "twitter:title", content: EVENT_TITLE },
			{
				attribute: "name",
				key: "twitter:description",
				content:
					"23 Agustus 2026 di Graha Adi Poday, Sumenep. Tiket resmi tersedia melalui Artatix.",
			},
			{ attribute: "name", key: "twitter:image", content: socialImageUrl },
			{
				attribute: "name",
				key: "twitter:image:alt",
				content: "Banner resmi Road to Lepas Penat Vol. 5",
			},
		] as const

		const restoreMeta = metaEntries.map(({ attribute, key, content }) => {
			const selector = `meta[${attribute}="${key}"]`
			let meta = document.head.querySelector<HTMLMetaElement>(selector)
			const wasCreated = !meta

			if (!meta) {
				meta = document.createElement("meta")
				meta.setAttribute(attribute, key)
				document.head.append(meta)
			}

			const previousContent = meta.getAttribute("content")
			meta.content = content

			return () => {
				if (wasCreated) {
					meta.remove()
				} else if (previousContent === null) {
					meta.removeAttribute("content")
				} else {
					meta.content = previousContent
				}
			}
		})

		let canonical = document.head.querySelector<HTMLLinkElement>(
			'link[rel="canonical"]',
		)
		const canonicalWasCreated = !canonical

		if (!canonical) {
			canonical = document.createElement("link")
			canonical.rel = "canonical"
			document.head.append(canonical)
		}

		const previousCanonicalHref = canonical.getAttribute("href")
		canonical.href = eventUrl

		let structuredData = document.head.querySelector<HTMLScriptElement>(
			"#event-structured-data",
		)
		const structuredDataWasCreated = !structuredData

		if (!structuredData) {
			structuredData = document.createElement("script")
			structuredData.id = "event-structured-data"
			structuredData.type = "application/ld+json"
			document.head.append(structuredData)
		}

		const previousStructuredData = structuredData.textContent
		structuredData.textContent = JSON.stringify(buildEventSchema())

		return () => {
			document.title = previousTitle
			restoreMeta.forEach((restore) => restore())

			if (canonicalWasCreated) {
				canonical.remove()
			} else if (previousCanonicalHref === null) {
				canonical.removeAttribute("href")
			} else {
				canonical.setAttribute("href", previousCanonicalHref)
			}

			if (structuredDataWasCreated) {
				structuredData.remove()
			} else {
				structuredData.textContent = previousStructuredData
			}
		}
	}, [])
}

function useMetaPixelViewContent() {
	useEffect(() => {
		window.fbq?.("track", "ViewContent", {
			content_name: EVENT_NAME,
			content_category: "Event Ticket",
			content_ids: [EVENT_ID],
			content_type: "product",
		})
	}, [])
}

function EventLanding() {
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	useEventMetadata()
	useMetaPixelViewContent()

	const closeMenu = () => setIsMenuOpen(false)

	return (
		<div className="event-page">
			<a className="event-skip-link" href="#event-main">
				Lewati navigasi
			</a>

			<header className="event-header">
				<TicketAssetLink
					className="event-brand"
					ariaLabel="Beli tiket melalui Tolos Entertainment"
					source="brand"
				>
					<img
						src={tolosLogo}
						alt="Tolos Entertainment"
						width="1600"
						height="168"
					/>
				</TicketAssetLink>

				<nav
					className={`event-nav ${isMenuOpen ? "event-nav--open" : ""}`}
					id="event-navigation"
					aria-label="Navigasi halaman event"
				>
					<a href="#detail" onClick={closeMenu}>
						Detail
					</a>
					<a href="#lineup" onClick={closeMenu}>
						Lineup
					</a>
					<a href="#tiket" onClick={closeMenu}>
						Tiket
					</a>
				</nav>

				<div className="event-header__actions">
					<button
						className="event-menu-button"
						type="button"
						aria-expanded={isMenuOpen}
						aria-controls="event-navigation"
						onClick={() => setIsMenuOpen((open) => !open)}
					>
						{isMenuOpen ? "Tutup" : "Menu"}
					</button>
					<TicketButton className="event-button--header" source="header" />
				</div>
			</header>

			<main id="event-main" tabIndex={-1}>
				<section className="event-hero" aria-labelledby="event-title">
					<div className="event-hero__copy">
						<p className="event-eyebrow">23 Agustus 2026 / Sumenep</p>
						<h1 className="event-logo-title" id="event-title">
							<span className="event-visually-hidden">
								Road to Lepas Penat Vol. 5
							</span>
							<TicketAssetLink
								className="event-logo-link"
								ariaLabel="Beli tiket Road to Lepas Penat Vol. 5"
								source="hero_logo"
							>
								<img
									src={eventLogo}
									alt=""
									width="1600"
									height="960"
									fetchPriority="high"
								/>
							</TicketAssetLink>
						</h1>
						<p className="event-hero__summary">
							Presale 1 mulai Rp50.000. Cek ketersediaan langsung di Artatix.
						</p>
						<TicketButton source="hero_button" />
					</div>

					<div className="event-hero__media">
						<TicketAssetLink
							className="event-hero__asset"
							ariaLabel="Beli tiket dari poster Road to Lepas Penat Vol. 5"
							source="hero_image"
						>
							<picture>
								<source media="(max-width: 700px)" srcSet={eventPoster} />
								<img
									src={eventHero}
									alt="Poster Road to Lepas Penat Vol. 5 bersama seluruh performer"
									width="1600"
									height="644"
									fetchPriority="high"
								/>
							</picture>
						</TicketAssetLink>
					</div>
				</section>

				<section
					className="event-facts"
					id="detail"
					aria-label="Informasi utama event"
				>
					<article>
						<span>Hari</span>
						<strong>Minggu</strong>
					</article>
					<article>
						<span>Tanggal</span>
						<strong>
							<time dateTime="2026-08-23">23 Agustus 2026</time>
						</strong>
					</article>
					<article>
						<span>Lokasi</span>
						<strong>Graha Adi Poday, Sumenep</strong>
					</article>
				</section>

				<section
					className="event-lineup event-reveal"
					id="lineup"
					aria-labelledby="lineup-title"
				>
					<div className="event-lineup__copy">
						<h2 id="lineup-title">Satu malam. Semua energi.</h2>
						<div
							className="event-performers"
							role="list"
							aria-label="Daftar performer"
						>
							{performers.map((performer) => (
								<div
									className="event-performer"
									role="listitem"
									key={performer}
								>
									{performer}
								</div>
							))}
						</div>
						<p className="event-lineup__hosts">
							Dipandu oleh <strong>Felixha &amp; Nessa</strong>
						</p>
					</div>

					<figure className="event-lineup__poster">
						<TicketAssetLink
							ariaLabel="Beli tiket dari poster vertikal Road to Lepas Penat Vol. 5"
							source="lineup_poster"
						>
							<img
								src={eventPoster}
								alt="Poster vertikal resmi Road to Lepas Penat Vol. 5"
								width="1200"
								height="1596"
								loading="lazy"
							/>
						</TicketAssetLink>
					</figure>
				</section>

				<section
					className="event-tickets event-reveal"
					id="tiket"
					aria-labelledby="tickets-title"
				>
					<div className="event-tickets__intro">
						<h2 id="tickets-title">Pilih tiketmu.</h2>
						<p>
							Harga dan ketersediaan mengikuti periode penjualan yang sedang
							berlangsung di Artatix.
						</p>
						<TicketButton source="ticket_section" />
					</div>

					<div className="event-ticket-list">
						{ticketCategories.map((ticket) => (
							<TicketAssetLink
								ariaLabel={`Cek tiket ${ticket.name} di Artatix`}
								source="ticket_category"
								className={
									ticket.soldOut
										? "event-ticket event-ticket--sold"
										: "event-ticket"
								}
								key={ticket.name}
							>
								<div>
									<h3>{ticket.name}</h3>
									<p>{ticket.period}</p>
								</div>
								<strong>{ticket.price}</strong>
							</TicketAssetLink>
						))}
					</div>
				</section>

				<section
					className="event-closing event-reveal"
					aria-labelledby="closing-title"
				>
					<div>
						<h2 id="closing-title">Amankan tiketmu sekarang.</h2>
						<p>Beli melalui Artatix dan ketemu di Graha Adi Poday.</p>
					</div>
					<TicketButton className="event-button--lime" source="closing" />
				</section>
			</main>

			<footer className="event-footer">
				<TicketAssetLink
					ariaLabel="Beli tiket melalui Tolos Entertainment"
					source="footer"
				>
					<img
						src={tolosLogo}
						alt="Tolos Entertainment"
						width="1600"
						height="168"
						loading="lazy"
					/>
				</TicketAssetLink>
				<p>Road to Lepas Penat Vol. 5</p>
				<p>Sumenep, 2026</p>
				<a
					className="event-instagram"
					href={INSTAGRAM_URL}
					rel="me noopener noreferrer"
					target="_blank"
				>
					Instagram @tolos_entertainment
				</a>
			</footer>

			<div className="event-mobile-cta">
				<div>
					<strong>23 Agustus 2026</strong>
					<span>Graha Adi Poday</span>
				</div>
				<TicketButton source="mobile_sticky" />
			</div>
		</div>
	)
}

export default EventLanding
