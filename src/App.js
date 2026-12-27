import React from "react";
import "@/App.css";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EditorialTicker from "@/components/EditorialTicker";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import CaseStudies from "@/components/CaseStudies";
import MultiAgentArchitecture from "@/components/MultiAgentArchitecture";
import Education from "@/components/Education";
import TravelJourney from "@/components/TravelJourney";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-bone text-ink p-8">
                    <div className="text-center">
                        <p className="font-display text-2xl font-bold">Something went wrong.</p>
                        <button
                            className="mt-4 rounded-full bg-ink px-6 py-2.5 text-sm text-bone"
                            onClick={() => window.location.reload()}
                        >
                            Reload
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export default function App() {
    React.useEffect(() => {
        const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
        window.__lenis = lenis;
        let raf;
        const loop = (t) => {
            lenis.raf(t);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            window.__lenis = undefined;
        };
    }, []);

    return (
        <ErrorBoundary>
            <div className="min-h-screen bg-bone text-ink antialiased">
                <Navbar />
                <main>
                    <Hero />
                    <EditorialTicker />
                    <About />
                    <Skills />
                    <Experience />
                    <CaseStudies />
                    <MultiAgentArchitecture />
                    <Education />
                    <TravelJourney />
                    <Contact />
                </main>
                <Footer />
                <Toaster position="bottom-right" richColors />
            </div>
        </ErrorBoundary>
    );
}
