import { useState, useMemo, useCallback, useEffect } from 'react'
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
	Search,
	Copy,
	Check,
	X,
	FileText,
	Layers,
} from 'lucide-react'
import PageLayout from '../ui/PageLayout'
import BorderGlow from '../ui/BorderGlow'

export type CertificateCategory = 'all' | 'frontend' | 'backend' | 'cloud' | 'core'

export interface Certificate {
	id: string
	title: string
	issuer: string
	issuerLogoText?: string
	issueDate: string
	expiryDate?: string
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
		issuerLogoText: 'META',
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
		issuerLogoText: 'DICODING',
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
		issuerLogoText: 'FCC',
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
		issuerLogoText: 'DICODING',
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
		issuerLogoText: 'DICODING',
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
		issuerLogoText: 'AWS',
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
	{ key: 'all', label: 'All Certificates', icon: Layers },
	{ key: 'frontend', label: 'Frontend & UI', icon: Sparkles },
	{ key: 'backend', label: 'Backend & APIs', icon: GraduationCap },
	{ key: 'cloud', label: 'Cloud & DevOps', icon: ShieldCheck },
	{ key: 'core', label: 'Core Computer Science', icon: Award },
]

/** MaJa brand red glow palette */
const GLOW_COLORS = ['#ef4444', '#f87171', '#b91c1c']
const GLOW_HSL = '0 84 60'

/* ------------------------------------------------------------------ */
/*  Certificate Preview Badge (Graphic seal when no image uploaded)   */
/* ------------------------------------------------------------------ */
function CertificateBadgeGraphic({ cert }: { cert: Certificate }) {
	return (
		<div className="relative flex h-full w-full select-none flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-primary/[0.06] to-primary/[0.01] p-6 text-center">
			{/* Watermark / Background mesh grid */}
			<div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

			{/* Decorative Corner Ornaments */}
			<div className="absolute left-3 top-3 h-3 w-3 border-l border-t border-red-500/40" />
			<div className="absolute right-3 top-3 h-3 w-3 border-r border-t border-red-500/40" />
			<div className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-red-500/40" />
			<div className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-red-500/40" />

			{/* Issuer Pill */}
			<div className="z-10 flex items-center gap-1.5 rounded-full border border-primary/15 bg-surface/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-primary/70 backdrop-blur">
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
					<span className="rounded-md border border-red-500/20 bg-red-500/[0.08] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-400">
						{cert.gradeOrScore}
					</span>
				)}
			</div>

			{/* Bottom Credential ID */}
			<div className="z-10 flex w-full items-center justify-between border-t border-primary/10 pt-2 text-[10px] uppercase tracking-widest text-primary/40">
				<span>Issued: {cert.issueDate}</span>
				<span>{cert.credentialId ?? 'VERIFIED'}</span>
			</div>
		</div>
	)
}

/* ------------------------------------------------------------------ */
/*  Certificate Modal Lightbox                                        */
/* ------------------------------------------------------------------ */
function CertificateLightbox({
	cert,
	onClose,
}: {
	cert: Certificate
	onClose: () => void
}) {
	const [copied, setCopied] = useState(false)

	const copyCredential = (id?: string) => {
		if (!id) return
		navigator.clipboard.writeText(id)
		setCopied(true)
		setTimeout(() => setCopied(false), 2000)
	}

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

						<h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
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

				{/* Modal Footer / Direct Verification Link */}
				<div className="flex items-center justify-between border-t border-primary/10 bg-primary/[0.02] px-6 py-4">
					<span className="text-xs text-primary/40">Official issuer record</span>
					{cert.verificationUrl ? (
						<a
							href={cert.verificationUrl}
							target="_blank"
							rel="noreferrer noopener"
							className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
						>
							Verify with Issuer
							<ExternalLink className="h-3.5 w-3.5" />
						</a>
					) : (
						<span className="text-xs font-semibold uppercase tracking-widest text-primary/40">
							Verified Offline
						</span>
					)}
				</div>
			</motion.div>
		</motion.div>
	)
}

/* ------------------------------------------------------------------ */
/*  Certificate Card                                                  */
/* ------------------------------------------------------------------ */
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
			<article
				onClick={() => onSelect(cert)}
				className="flex h-full flex-col justify-between p-6 sm:p-7"
			>
				{/* Top Section */}
				<div>
					{/* Header: Issuer & Date */}
					<div className="flex items-center justify-between pb-4">
						<span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/[0.08] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-400">
							<ShieldCheck className="h-3 w-3 text-red-500" />
							{cert.issuer}
						</span>
						<span className="text-xs font-semibold tracking-wider text-white/40">
							{cert.issueDate}
						</span>
					</div>

					{/* Title */}
					<h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-red-200">
						{cert.title}
					</h3>

					{/* Summary */}
					<p className="mt-3 line-clamp-3 text-xs leading-relaxed text-white/60">
						{cert.summary}
					</p>
				</div>

				{/* Middle: Skills Pill Tags */}
				<div className="mt-6 flex flex-wrap gap-1.5">
					{cert.skills.slice(0, 4).map((skill) => (
						<span
							key={skill}
							className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-medium text-white/70"
						>
							{skill}
						</span>
					))}
					{cert.skills.length > 4 && (
						<span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10px] font-semibold text-white/40">
							+{cert.skills.length - 4} more
						</span>
					)}
				</div>

				{/* Bottom Action Footer */}
				<div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
					<div className="flex items-center gap-1.5 text-xs text-white/40">
						<CheckCircle2 className="h-3.5 w-3.5 text-red-500" />
						<span className="text-[11px] font-mono uppercase tracking-wider">
							{cert.credentialId ? cert.credentialId.slice(0, 14) + '...' : 'Verified'}
						</span>
					</div>

					<span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-red-400 transition-transform duration-300 group-hover:translate-x-1">
						Inspect
						<span>→</span>
					</span>
				</div>
			</article>
		</BorderGlow>
	)
}

/* ------------------------------------------------------------------ */
/*  Main Certificates Page                                            */
/* ------------------------------------------------------------------ */
function Certificates() {
	const [activeCategory, setActiveCategory] = useState<CertificateCategory>('all')
	const [searchQuery, setSearchQuery] = useState('')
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

	// Filter and search logic
	const filteredCertificates = useMemo(() => {
		const query = searchQuery.trim().toLowerCase()
		return CERTIFICATES.filter((cert) => {
			const matchesCategory = activeCategory === 'all' || cert.category === activeCategory
			const matchesSearch =
				!query ||
				cert.title.toLowerCase().includes(query) ||
				cert.issuer.toLowerCase().includes(query) ||
				cert.skills.some((skill) => skill.toLowerCase().includes(query)) ||
				cert.summary.toLowerCase().includes(query)
			return matchesCategory && matchesSearch
		})
	}, [activeCategory, searchQuery])

	const openModal = useCallback((cert: Certificate) => {
		setSelectedCert(cert)
	}, [])

	const closeModal = useCallback(() => {
		setSelectedCert(null)
	}, [])

	// Quick metrics stats
	const stats = useMemo(() => {
		const total = CERTIFICATES.length
		const uniqueSkills = new Set(CERTIFICATES.flatMap((c) => c.skills)).size
		const uniqueIssuers = new Set(CERTIFICATES.map((c) => c.issuer)).size
		return { total, uniqueSkills, uniqueIssuers }
	}, [])

	return (
		<PageLayout>
			{/* Page Header */}
			<header className="space-y-5">
				<div className="flex items-center gap-2">
					<p className="text-xs uppercase tracking-[0.4em] text-primary/40">
						Credentials &amp; Honors
					</p>
					<span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
				</div>
				<h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl">
					Verified Certifications &amp; Milestones
				</h1>
				<p className="max-w-2xl text-base leading-relaxed text-primary/60 sm:text-lg">
					Formal credentials, specializations, and industry certifications completed across software
					engineering, modern web applications, cloud fundamentals, and computational problem-solving.
				</p>
			</header>

			{/* Metric Stats Strip */}
			<section className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
				<div className="flex flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 p-5 backdrop-blur">
					<span className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
						{stats.total}
					</span>
					<span className="text-xs uppercase tracking-[0.2em] text-primary/40">
						Total Credentials
					</span>
				</div>
				<div className="flex flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 p-5 backdrop-blur">
					<span className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
						{stats.uniqueSkills}+
					</span>
					<span className="text-xs uppercase tracking-[0.2em] text-primary/40">
						Verified Competencies
					</span>
				</div>
				<div className="col-span-2 flex flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 p-5 backdrop-blur sm:col-span-1">
					<span className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
						{stats.uniqueIssuers}
					</span>
					<span className="text-xs uppercase tracking-[0.2em] text-primary/40">
						Certifying Institutions
					</span>
				</div>
			</section>

			{/* Search and Filter Controls */}
			<section className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
				{/* Category Pill Tabs */}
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
										? 'border border-red-500 bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.35)]'
										: 'border border-primary/10 bg-primary/5 text-primary/60 hover:border-primary/20 hover:bg-primary/10 hover:text-primary'
								}`}
							>
								<Icon className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-primary/40'}`} />
								<span>{tab.label}</span>
							</button>
						)
					})}
				</div>

				{/* Search Field */}
				<div className="relative w-full md:w-72">
					<Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/40" />
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search skill, title, or issuer..."
						className="w-full rounded-full border border-primary/15 bg-surface/60 py-2 pl-9 pr-9 text-xs text-primary placeholder-primary/40 outline-none transition focus:border-red-500/60 focus:ring-1 focus:ring-red-500/60"
					/>
					{searchQuery && (
						<button
							type="button"
							onClick={() => setSearchQuery('')}
							className="absolute right-3 top-1/2 -translate-y-1/2 text-primary/40 hover:text-primary"
							aria-label="Clear search"
						>
							<X className="h-3.5 w-3.5" />
						</button>
					)}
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
					<FileText className="h-12 w-12 text-primary/20" />
					<h3 className="mt-4 text-lg font-semibold text-primary">No certificates found</h3>
					<p className="mt-1 text-sm text-primary/50">
						No certifications matched your filter or search query.
					</p>
					<button
						type="button"
						onClick={() => {
							setActiveCategory('all')
							setSearchQuery('')
						}}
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
