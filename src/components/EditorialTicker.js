import Marquee from "react-fast-marquee";
import { Asterisk } from "lucide-react";
import { TICKER_ITEMS } from "@/data/portfolio";

export default function EditorialTicker() {
    return (
        <div
            data-testid="editorial-ticker"
            className="relative border-y border-ink/[0.08] bg-clay/70 py-4 overflow-hidden"
            aria-hidden="true"
        >
            <Marquee speed={38} gradient gradientColor="#F0EDE6" gradientWidth={90} pauseOnHover>
                <div className="flex items-center">
                    {TICKER_ITEMS.map((item, i) => (
                        <span key={i} className="flex items-center">
                            <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-[#55524D] px-6">
                                {item}
                            </span>
                            <Asterisk className="h-3.5 w-3.5 text-electric" />
                        </span>
                    ))}
                </div>
            </Marquee>
        </div>
    );
}
