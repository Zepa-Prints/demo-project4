type Props = { className?: string; title?: string }
/** KRC emblem: ring split in three by a Y, with K, R and C. */
export function Emblem({ className = 'h-9 w-9', title = 'KRC' }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title}>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="5" />
      <path d="M50 4 V50 M50 50 L10.2 73 M50 50 L89.8 73" stroke="currentColor" strokeWidth="5" fill="none" />
      <g fill="currentColor" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" textAnchor="middle">
        <text x="30" y="47" fontSize="30">K</text>
        <text x="70" y="47" fontSize="30">R</text>
        <text x="50" y="88" fontSize="30">C</text>
      </g>
    </svg>
  )
}

export function Wordmark({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 ${light ? 'text-white' : 'text-ink'}`}>
      <Emblem className="h-9 w-9 shrink-0" />
      {!compact && (
        <span className="leading-none">
          <span className="block text-[15px] font-bold tracking-tight">KRC Academy</span>
          <span className={`mt-1 block text-[11px] font-medium ${light ? 'text-white/60' : 'text-ink/50'}`}>Krishna Reddy's Sri Chaitanya</span>
        </span>
      )}
    </span>
  )
}
