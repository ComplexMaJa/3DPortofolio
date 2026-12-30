import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
	Award,
	ShieldCheck,
	CheckCircle2,
	ExternalLink,
	Calendar,
	Building2,
	Sparkles,
	GraduationCap,
	Copy,
	Check,
	X,
	Layers,
} from 'lucide-react'
import PageLayout from '../ui/PageLayout'
import BorderGlow from '../ui/BorderGlow'

export type CertificateCategory = 'all' | 'frontend' | 'backend' | 'cloud' | 'core'

export interface Certificate {
	id: string
	title: string
	issuer: string
	issueDate: string
	credentialId?: string
	verificationUrl?: string
	category: Exclude<CertificateCategory, 'all'>
	skills: string[]
	image?: string | null
	summary: string
	gradeOrScore?: string
}

/** Sample initial certificate records showcasing key technical domains */
const CERTIFICATES: Certificate[] = [
	{
		id: 'cert-1',
		title: 'Meta Front-End Developer Specialization',
		issuer: 'Coursera / Meta',
		issueDate: '2025',
		credentialId: 'META-FED-884920',
		verificationUrl: 'https://coursera.org/verify/professional-cert',
		category: 'frontend',
		skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'UI/UX Design', 'CSS Frameworks', 'Jest'],
		summary:
			'Comprehensive 9-course program covering client-side architecture, modern React patterns, state management, accessibility, and responsive web design.',
		gradeOrScore: 'Grade: 98.4%',
	},
	{
		id: 'cert-2',
		title: 'Belajar Fundamental Aplikasi Web dengan React',
		issuer: 'Dicoding Indonesia',
		issueDate: '2025',
		credentialId: 'DCD-REACT-2025-019',
		verificationUrl: 'https://www.dicoding.com/certificates',
		category: 'frontend',
		skills: ['React.js', 'Component Lifecycle', 'State Management', 'Single Page Apps', 'Hooks'],
		summary:
			'In-depth mastery of building production-ready Single Page Applications using React component architecture, custom hooks, and scalable component structures.',
		gradeOrScore: 'Top 5% Performer',
	},
	{
		id: 'cert-3',
		title: 'JavaScript Algorithms and Data Structures',
		issuer: 'freeCodeCamp',
		issueDate: '2024',
		credentialId: 'FCC-JS-90312',
		verificationUrl: 'https://freecodecamp.org/certification',
		category: 'core',
		skills: ['Algorithms', 'Data Structures', 'OOP', 'Functional Programming', 'ES6+'],
		summary:
			'Over 300 hours of algorithm design, computational thinking, asymptotic runtime analysis, data structures, and functional programming paradigms in JavaScript.',
		gradeOrScore: '300+ Hours Coursework',
	},
	{
		id: 'cert-4',
		title: 'Belajar Dasar Pemrograman JavaScript',
		issuer: 'Dicoding Indonesia',
		issueDate: '2024',
		credentialId: 'DCD-JS-2024-884',
		verificationUrl: 'https://www.dicoding.com/certificates',
		category: 'core',
		skills: ['JavaScript Basics', 'Async/Await', 'Promises', 'Module System', 'NPM'],
		summary:
			'Foundational certification exploring the core JavaScript runtime, execution context, asynchronous event loop, promises, and Node.js package ecosystems.',
		gradeOrScore: 'Distinction',
	},
	{
		id: 'cert-5',
		title: 'Backend Application Development with Node.js',
		issuer: 'Dicoding Indonesia',
		issueDate: '2025',
		credentialId: 'DCD-NODE-55201',
		verificationUrl: 'https://www.dicoding.com/certificates',
		category: 'backend',
		skills: ['Node.js', 'REST APIs', 'Postman', 'Hapi / Express', 'Clean Architecture'],
		summary:
			'Engineered scalable RESTful API web services featuring authentication, rate-limiting, error handling middleware, and automated integration tests.',
		gradeOrScore: 'Grade: 100%',
	},
	{
		id: 'cert-6',
		title: 'Cloud Practitioner Foundations & Microservices',
		issuer: 'AWS Academy / Digital Talent',
		issueDate: '2025',
		credentialId: 'AWS-FOUND-7729',
		verificationUrl: 'https://aws.amazon.com/verification',
		category: 'cloud',
		skills: ['Cloud Architecture', 'Serverless', 'S3 & CDN', 'CI/CD Pipelines', 'Security Best Practices'],
		summary:
			'Cloud computing infrastructure principles, shared responsibility security models, scalable microservice architectures, and modern serverless application deployment.',
		gradeOrScore: 'Certified',
	},
]

const CATEGORY_TABS: { key: CertificateCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
	{ key: 'all', label: 'All', icon: Layers },
	{ key: 'frontend', label: 'Frontend', icon: Sparkles },
	{ key: 'backend', label: 'Backend', icon: GraduationCap },
	{ key: 'cloud', label: 'Cloud', icon: ShieldCheck },
	{ key: 'core', label: 'Core CS', icon: Award },
]

/** MaJa brand red glow palette */
const GLOW_COLORS = ['#ef4444', '#f87171', '#b91c1c']
const GLOW_HSL = '0 84 60'

// Certificate preview badge (graphic seal when no image uploaded)
function CertificateBadgeGraphic({ cert }: { cert: Certificate }) {
	return (
		<div className="relative flex h-full w-full select-none flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-primary/[0.06] to-primary/[0.01] p-6 text-center">
			{/* Watermark / Background mesh grid */}
			<div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[radial-gradient(rgb(var(--color-primary))_1px,transparent_1px)] [background-size:16px_16px]" />

			{/* Decorative Corner Ornaments */}
			<div className="absolute left-3 top-3 h-3 w-3 border-l border-t border-red-500/40" />
			<div className="absolute right-3 top-3 h-3 w-3 border-r border-t border-red-500/40" />
			<div className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-red-500/40" />
			<div className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-red-500/40" />

			{/* Issuer Pill */}
			<div
				className="z-10 flex items-center gap-1.5 rounded-full border border-primary/15 bg-surface/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-primary/70 backdrop-blur"
				style={{
					color: 'var(--badge-red-text, #ef4444)',
					backgroundColor: 'var(--badge-red-bg, rgba(239,68,68,0.1))',
				}}
			>
				<Building2 className="h-3 w-3 text-red-500" />
				<span>{cert.issuer}</span>
			</div>

			{/* Center Honor Seal */}
			<div className="z-10 flex flex-col items-center gap-2 py-4">
				<div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 shadow-[0_0_25px_rgba(239,68,68,0.2)]">
					<Award className="h-8 w-8 text-red-500" />
					<div className="absolute -inset-1 animate-pulse rounded-2xl border border-red-500/20" />
				</div>
				<h3 className="line-clamp-2 max-w-[260px] text-sm font-bold tracking-tight text-primary">
					{cert.title}
				</h3>
				{cert.gradeOrScore && (
					<span
						className="rounded-md border border-primary/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
						style={{
							color: 'var(--badge-red-text, #ef4444)',
							backgroundColor: 'var(--badge-red-bg, rgba(239,68,68,0.1))',
						}}
					>
						{cert.gradeOrScore}
					</span>
				)}
			</div>

			{/* Bottom Credential ID */}
			<div className="z-10 flex w-full items-center justify-between border-t border-primary/10 pt-2 text-[10px] uppercase tracking-widest text-primary/40">
				<span>Issued: {cert.issueDate}</span>
				<span>{cert.credentialId ?? 'ISSUED'}</span>
			</div>
		</div>
	)
}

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
							Credential Record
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
					{/* Certificate Visual Banner */}
					<div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-primary/10">
						{cert.image ? (
							<img
								src={cert.image}
								alt={`Certificate for ${cert.title}`}
								className="h-full w-full object-cover"
							/>
						) : (
							<CertificateBadgeGraphic cert={cert} />
						)}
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

				{/* Modal footer / issuer link */}
				<div className="flex items-center justify-between border-t border-primary/10 bg-primary/[0.02] px-6 py-4">
					<span className="text-xs text-primary/40">Issuer portal</span>
					{cert.verificationUrl ? (
						<a
							href={cert.verificationUrl}
							target="_blank"
							rel="noreferrer noopener"
							className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
						>
							View at Issuer
							<ExternalLink className="h-3.5 w-3.5" />
						</a>
					) : (
						<span className="text-xs font-semibold uppercase tracking-widest text-primary/40">
							Issuer Record
						</span>
					)}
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
					{/* Header: issuer & date */}
					<div className="flex items-center justify-between pb-4">
						<span
							className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/[0.05] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider"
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

					{/* Title */}
					<h3 className="text-xl font-bold tracking-tight text-primary transition-colors duration-200 group-hover:text-[var(--badge-red-text,#ef4444)]">
						{cert.title}
					</h3>

					{/* Summary */}
					<p className="mt-3 line-clamp-3 text-xs leading-relaxed text-primary/65">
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
	const [activeCategory, setActiveCategory] = useState<CertificateCategory>('all')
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

	// Filter logic
	const filteredCertificates = useMemo(() => {
		return CERTIFICATES.filter(
			(cert) => activeCategory === 'all' || cert.category === activeCategory
		)
	}, [activeCategory])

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
					Credentials &amp; Honors
				</p>
				<h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl">
					Certifications &amp; Milestones
				</h1>
				<div className="space-y-2">
					<p className="max-w-2xl text-base leading-relaxed text-primary/60 sm:text-lg">
						Courses, specializations, and certificates across frontend, backend, cloud, and core CS.
					</p>
					<p className="text-xs text-primary/55">
						Sample records shown while real credential links are being added.
					</p>
				</div>
			</header>

			{/* Category Filter */}
			<section>
				<div className="flex flex-wrap gap-2">
					{CATEGORY_TABS.map((tab) => {
						const Icon = tab.icon
						const isActive = activeCategory === tab.key
						return (
							<button
								key={tab.key}
								type="button"
								onClick={() => setActiveCategory(tab.key)}
								className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
									isActive
										? 'border border-primary bg-primary text-surface'
										: 'border border-primary/10 bg-primary/5 text-primary/60 hover:border-primary/20 hover:bg-primary/10 hover:text-primary'
								}`}
							>
								<Icon className={`h-3.5 w-3.5 ${isActive ? 'text-surface' : 'text-primary/40'}`} />
								<span>{tab.label}</span>
							</button>
						)
					})}
				</div>
			</section>

			{/* Certificates Grid */}
			{filteredCertificates.length > 0 ? (
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{filteredCertificates.map((cert) => (
						<CertificateCard key={cert.id} cert={cert} onSelect={openModal} />
					))}
				</div>
			) : (
				<div className="flex flex-col items-center justify-center rounded-3xl border border-primary/10 bg-primary/[0.02] py-20 text-center">
					<Award className="h-12 w-12 text-primary/20" />
					<h3 className="mt-4 text-lg font-semibold text-primary">No certificates found</h3>
					<p className="mt-1 text-sm text-primary/50">
						No certifications matched your filter.
					</p>
					<button
						type="button"
						onClick={() => setActiveCategory('all')}
						className="mt-6 rounded-full border border-primary/20 bg-primary/10 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-primary/70 transition hover:bg-primary/20 hover:text-primary"
					>
						Reset filters
					</button>
				</div>
			)}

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
