import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 30, className = "", ...rest }) => (
    <motion.div
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, delay, ease: EASE }}
        className={className}
        {...rest}
    >
        {children}
    </motion.div>
);

export const SectionHeading = ({ index, eyebrow, title, lede, dark = false }) => (
    <div className="max-w-3xl">
        <Reveal>
            <div className="flex items-center gap-3">
                <span className={`font-mono text-xs tracking-[0.22em] ${dark ? "text-electric" : "text-electric"}`}>
                    {index}
                </span>
                <span className={`h-px w-10 ${dark ? "bg-bone/25" : "bg-ink/20"}`} />
                <span
                    className={`font-mono text-xs uppercase tracking-[0.22em] ${
                        dark ? "text-bone/60" : "text-muted-foreground"
                    }`}
                >
                    {eyebrow}
                </span>
            </div>
        </Reveal>
        <Reveal delay={0.08}>
            <h2
                className={`mt-5 font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.05] ${
                    dark ? "text-bone" : "text-ink"
                }`}
                data-testid="section-heading-title"
            >
                {title}
            </h2>
        </Reveal>
        {lede ? (
            <Reveal delay={0.16}>
                <p className={`mt-5 text-base sm:text-lg leading-relaxed ${dark ? "text-bone/70" : "text-[#55524D]"}`}>
                    {lede}
                </p>
            </Reveal>
        ) : null}
    </div>
);
