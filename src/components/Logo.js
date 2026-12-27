export const LogoMark = ({ className = "h-8 w-8", dark = false }) => (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <circle cx="16" cy="8" r="3.2" className={dark ? "fill-electric" : "fill-electric"} />
        <path
            d="M16 11.5v4.5M16 16l-7 7.5M16 16l7 7.5"
            stroke="#0066FF"
            strokeWidth="2"
            strokeLinecap="round"
        />
        <circle cx="9" cy="24" r="2.6" stroke={dark ? "#F8F7F4" : "#141311"} strokeWidth="1.7" />
        <circle cx="23" cy="24" r="2.6" stroke={dark ? "#F8F7F4" : "#141311"} strokeWidth="1.7" />
    </svg>
);

export const LogoLockup = ({ dark = false, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        data-testid="portfolio-nav-logo"
        className="flex items-center gap-2.5 group"
        aria-label="Ishika Bhagat — back to top"
    >
        <LogoMark dark={dark} className="h-7 w-7 transition-transform duration-300 group-hover:rotate-[8deg]" />
        <span className={`font-display font-bold tracking-tight text-lg ${dark ? "text-bone" : "text-ink"}`}>
            Ishika<span className="text-electric">.</span>Bhagat
        </span>
        <span className="hidden md:inline-block font-mono text-[10px] tracking-[0.18em] text-muted-foreground mt-1">
            SDE · AI ENGINEERING
        </span>
    </button>
);
