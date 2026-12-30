import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
	CheckCircle2,
	ExternalLink,
	Calendar,
	Building2,
	Copy,
	Check,
	X,
	FileText,
	ShieldCheck,
} from 'lucide-react'
import PageLayout from '../ui/PageLayout'
import BorderGlow from '../ui/BorderGlow'

export interface Certificate {
	id: string
	title: string
	issuer: string
	issueDate: string
	credentialId: string
	verificationUrl: string
	pdfUrl: string
	image: string
	skills: string[]
	summary: string
}

const CERTIFICATES: Certificate[] = [
	{
		id: 'ibm-ai-literacy',
		title: 'AI Literacy',
		issuer: 'IBM SkillsBuild',
		issueDate: 'Aug 20, 2026',
		credentialId: 'EM37BKT4',
		verificationUrl: 'https://www.credly.com/go/EM37BKT4',
		pdfUrl: `${import.meta.env.BASE_URL}Certificates/ai-literacy-certificate.pdf`,
		image: `${import.meta.env.BASE_URL}Certificates/ai-literacy.png`,
		skills: [
			'AI Literacy',
			'Prompt Writing',
			'Generative AI',
			'AI Ethics',
			'Bias Detection',
			'Data Literacy',
			'Critical Thinking',
		],
		summary:
			'Foundational knowledge of how AI works, core concepts and enabling technologies, benefits and risks, AI ethics, and practical use of AI assistants for everyday and business problems.',
	},
	{
		id: 'ibm-digital-mindset',
		title: 'Digital Mindset',
		issuer: 'IBM SkillsBuild',
		issueDate: 'Sep 6, 2026',
		credentialId: 'e6e9fcf8-02ed-414a-9b21-ebe04bd88cd3',
		verificationUrl: 'https://www.credly.com/badges/e6e9fcf8-02ed-414a-9b21-ebe04bd88cd3',
		pdfUrl: `${import.meta.env.BASE_URL}Certificates/digital-mindset-certificate.pdf`,
		image: `${import.meta.env.BASE_URL}Certificates/digital-mindset.png`,
		skills: [
			'Digital Mindset',
			'Growth Mindset',
			'Adaptability',
			'Data-driven Decisions',
			'Collaboration',
			'Problem Solving',
			'Innovation',
		],
		summary:
			'Foundations of building a digital mindset — working effectively with digital tools, adapting to change, making data-driven decisions, and practicing confident digital citizenship.',
	},
]

/** MaJa brand red glow palette */
const GLOW_COLORS = ['#ef4444', '#f87171', '#b91c1c']
const GLOW_HSL = '0 84 60'

// Certificate modal lightbox
function CertificateLightbox({
	cert,
	onClose,
}: {
	cert: Certificate
	onClose: () => void
}) {
	const [copied, setCopied] = useState(false)
	const copiedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
	const closeButtonRef = useRef<HTMLButtonElement>(null)
	const previouslyFocusedRef = useRef<Element | null>(null)
	const titleId = `certificate-dialog-title-${cert.id}`

	const copyCredential = async (id?: string) => {
		if (!id || !navigator.clipboard) return
		try {
			await navigator.clipboard.writeText(id)
		} catch {
			return
		}
		setCopied(true)
		if (copiedTimeoutRef.current) clearTimeout(copiedTimeoutRef.current)
		copiedTimeoutRef.current = setTimeout(() => setCopied(false), 2000)
	}

	useEffect(() => {
		return () => {
			if (copiedTimeoutRef.current) clearTimeout(copiedTimeoutRef.current)
		}
	}, [])

	useEffect(() => {
		previouslyFocusedRef.current = document.activeElement
		closeButtonRef.current?.focus()
		return () => {
			if (previouslyFocusedRef.current instanceof HTMLElement) {
				previouslyFocusedRef.current.focus()
			}
		}
	}, [])

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose()
		}
		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [onClose])

	return (
		<motion.div
			className="fixed inset-0 z-50 flex items-center justify-center bg-surface/85 p-4 backdrop-blur-md sm:p-6"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.2 }}
			onClick={onClose}
		>
			<motion.div
				role="dialog"
				aria-modal="true"
				aria-labelledby={titleId}
				className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-primary/20 bg-surface shadow-2xl"
				initial={{ scale: 0.92, opacity: 0, y: 20 }}
				animate={{ scale: 1, opacity: 1, y: 0 }}
				exit={{ scale: 0.92, opacity: 0, y: 20 }}
				transition={{ type: 'spring', damping: 28, stiffness: 320 }}
				onClick={(e) => e.stopPropagation()}
			>
				{/* Top Header Bar */}
				<div className="flex items-center justify-between border-b border-primary/10 px-6 py-4">
					<div className="flex items-center gap-2">
						<span className="flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
						<span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/50">
							Verified Credential
						</span>
					</div>
					<button
						ref={closeButtonRef}
						type="button"
						onClick={onClose}
						className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/15 bg-primary/5 text-primary/70 transition hover:bg-primary/20 hover:text-primary"
						aria-label="Close modal"
					>
						<X className="h-4 w-4" />
					</button>
				</div>

				{/* Modal Content Scroll Area */}
				<div className="flex-1 overflow-y-auto p-6 sm:p-8">
					{/* Certificate badge visual */}
					<div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-primary/10 bg-primary/[0.03] p-6">
						<img
							src={cert.image}
							alt={`${cert.title} badge from ${cert.issuer}`}
							className="h-full max-h-56 w-auto rounded-xl object-contain shadow-lg"
						/>
					</div>

					{/* Title & Metadata */}
					<div className="mt-6 space-y-4">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-500">
								<Building2 className="h-3.5 w-3.5" />
								<span>{cert.issuer}</span>
							</div>
							<div className="flex items-center gap-1.5 text-xs text-primary/50">
								<Calendar className="h-3.5 w-3.5" />
								<span>Issued {cert.issueDate}</span>
							</div>
						</div>

						<h2 id={titleId} className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
							{cert.title}
						</h2>

						<p className="text-sm leading-relaxed text-primary/70">
							{cert.summary}
						</p>

						{/* Skills Demonstrated */}
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary/40">
								Demonstrated Competencies &amp; Skills
							</p>
							<div className="flex flex-wrap gap-2">
								{cert.skills.map((skill) => (
									<span
										key={skill}
										className="rounded-full border border-primary/15 bg-primary/[0.06] px-3 py-1 text-xs font-medium text-primary/80"
									>
										{skill}
									</span>
								))}
							</div>
						</div>

						{/* Credential ID Copy Box */}
						{cert.credentialId && (
							<div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-4">
								<div>
									<p className="text-[10px] uppercase tracking-widest text-primary/40">
										Credential Identifier
									</p>
									<p className="font-mono text-xs font-semibold text-primary/90">
										{cert.credentialId}
									</p>
								</div>
								<button
									onClick={() => copyCredential(cert.credentialId)}
									className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary/70 transition hover:bg-primary/20 hover:text-primary"
								>
									{copied ? (
										<>
											<Check className="h-3.5 w-3.5 text-emerald-400" />
											<span className="text-emerald-400">Copied</span>
										</>
									) : (
										<>
											<Copy className="h-3.5 w-3.5" />
											<span>Copy ID</span>
										</>
									)}
								</button>
							</div>
						)}
					</div>
				</div>

				{/* Modal footer / verify & PDF links */}
				<div className="flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 bg-primary/[0.02] px-6 py-4">
					<a
						href={cert.pdfUrl}
						target="_blank"
						rel="noreferrer noopener"
						className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary/75 transition hover:bg-primary/15 hover:text-primary"
					>
						<FileText className="h-3.5 w-3.5" />
						Open PDF
					</a>
					<a
						href={cert.verificationUrl}
						target="_blank"
						rel="noreferrer noopener"
						className="inline-flex items-center gap-2 rounded-full border border-primary/15 px-5 py-2 text-xs font-semibold uppercase tracking-widest transition hover:opacity-90"
						style={{
							color: 'var(--badge-red-text, #ef4444)',
							backgroundColor: 'var(--badge-red-bg, rgba(239,68,68,0.1))',
						}}
					>
						Verify on Credly
						<ExternalLink className="h-3.5 w-3.5" />
					</a>
				</div>
			</motion.div>
		</motion.div>
	)
}

// Certificate card
function CertificateCard({
	cert,
	onSelect,
}: {
	cert: Certificate
	onSelect: (cert: Certificate) => void
}) {
	return (
		<BorderGlow
			className="h-full about-card group cursor-pointer"
			backgroundColor="var(--card-bg)"
			borderRadius={20}
			glowColor={GLOW_HSL}
			glowIntensity={0.6}
			glowRadius={28}
			colors={GLOW_COLORS}
			fillOpacity={0.25}
			coneSpread={22}
			edgeSensitivity={24}
		>
			<article className="h-full">
				<button
					type="button"
					onClick={() => onSelect(cert)}
					className="flex h-full w-full flex-col justify-between rounded-[inherit] p-6 text-left sm:p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
					aria-label={`View ${cert.title} details`}
				>
				{/* Top section */}
				<div>
					{/* Header: badge, issuer & date */}
					<div className="mb-5 flex items-center gap-4">
						<img
							src={cert.image}
							alt={`${cert.title} badge`}
							className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-primary/10"
							loading="lazy"
							width="64"
							height="64"
						/>
						<div className="min-w-0 flex-1 space-y-1.5">
							<div className="flex flex-wrap items-center justify-between gap-2">
								<span
									className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider"
									style={{
										color: 'var(--badge-red-text, #ef4444)',
										backgroundColor: 'var(--badge-red-bg, rgba(239,68,68,0.1))',
									}}
								>
									<ShieldCheck className="h-3 w-3 text-red-500" />
									{cert.issuer}
								</span>
								<span className="text-xs font-semibold tracking-wider text-primary/50">
									{cert.issueDate}
								</span>
							</div>
							<h3 className="text-xl font-bold tracking-tight text-primary transition-colors duration-200 group-hover:text-[var(--badge-red-text,#ef4444)]">
								{cert.title}
							</h3>
						</div>
					</div>

					{/* Summary */}
					<p className="text-sm leading-relaxed text-primary/65">
						{cert.summary}
					</p>
				</div>

				{/* Skills pill tags */}
				<div className="mt-6 flex flex-wrap gap-1.5">
					{cert.skills.slice(0, 4).map((skill) => (
						<span
							key={skill}
							className="rounded-full border border-primary/10 bg-primary/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-primary/75"
						>
							{skill}
						</span>
					))}
					{cert.skills.length > 4 && (
						<span className="rounded-full border border-primary/10 bg-primary/[0.05] px-2 py-0.5 text-[11px] font-semibold text-primary/50">
							+{cert.skills.length - 4} more
						</span>
					)}
				</div>

				{/* Bottom action footer */}
				<div className="mt-6 flex items-center justify-between border-t border-primary/10 pt-4">
					<div className="flex items-center gap-1.5 text-xs text-primary/50">
						<CheckCircle2 className="h-3.5 w-3.5 text-red-500" />
						<span className="text-[11px] font-mono uppercase tracking-wider">
							{cert.credentialId
								? cert.credentialId.length > 14
									? cert.credentialId.slice(0, 14) + '...'
									: cert.credentialId
								: 'Issued'}
						</span>
					</div>

					<span
						className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest transition-transform duration-300 group-hover:translate-x-1"
						style={{ color: 'var(--badge-red-text, #ef4444)' }}
					>
						Inspect
						<span>→</span>
					</span>
					</div>
				</button>
			</article>
		</BorderGlow>
	)
}

// Main certificates page
function Certificates() {
	const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

	// Lock body scroll when lightbox is open
	useEffect(() => {
		if (selectedCert) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [selectedCert])

	const openModal = useCallback((cert: Certificate) => {
		setSelectedCert(cert)
	}, [])

	const closeModal = useCallback(() => {
		setSelectedCert(null)
	}, [])

	return (
		<PageLayout>
			{/* Page Header */}
			<header className="space-y-5">
				<p className="text-xs uppercase tracking-[0.4em] text-primary/40">
					Credentials &amp; Badges
				</p>
				<h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl">
					Certifications &amp; Milestones
				</h1>
				<p className="max-w-2xl text-base leading-relaxed text-primary/60 sm:text-lg">
					Verified digital badges and certificates issued through IBM SkillsBuild and Credly.
				</p>
			</header>

			{/* Certificates Grid */}
			<div className="grid gap-6 md:grid-cols-2">
				{CERTIFICATES.map((cert) => (
					<CertificateCard key={cert.id} cert={cert} onSelect={openModal} />
				))}
			</div>

			{/* Lightbox Modal */}
			<AnimatePresence>
				{selectedCert && (
					<CertificateLightbox cert={selectedCert} onClose={closeModal} />
				)}
			</AnimatePresence>
		</PageLayout>
	)
}

export default Certificates
