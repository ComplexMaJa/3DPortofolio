import type { ReactNode } from 'react'

interface PageLayoutProps {
	children: ReactNode
	className?: string
}

/**
 * Shared page layout wrapper. Page transition animations are handled by
 * AnimatedPage in App.tsx, so this renders a plain section.
 */
function PageLayout({ children, className = '' }: PageLayoutProps) {
	return (
		<section className={`mt-20 flex flex-1 flex-col gap-12 ${className}`}>
			{children}
		</section>
	)
}

export default PageLayout
