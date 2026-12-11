
import { Link } from "react-router-dom";
import BeforeAfterGallery from "../components/BeforeAfterGallery";

import heroSmall from "../assets/hero_home-768.webp";
import heroMedium from "../assets/hero_home-1200.webp";
import heroLarge from "../assets/hero_home-1920.webp";

import {
    ChevronRight,
    ChevronDown,
} from "lucide-react";

const heroSizes = "max(100vw, calc((100svh - 80px) * 1.5))";
const featuredProjects = ["steps", "path_stone", "mulch", "house_side"];

function Home() {
    const scrollToGallery = () => {
        document.getElementById("gallery")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <>
            {/* HERO SECTION */}
            <section className="relative w-full min-h-[calc(100svh-80px)] flex items-center overflow-hidden bg-green-950">

                {/* Background image */}
                <img
                    src={heroLarge}
                    srcSet={`${heroSmall} 768w, ${heroMedium} 1200w, ${heroLarge} 1920w`}
                    sizes={heroSizes}
                    fetchPriority="high"
                    alt="Lawn and garden landscaping"
                    className="absolute inset-0 w-full h-full object-cover opacity-100"
                />

                {/* Background gradients */}
                <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent" />

                {/* Hero content */}
                <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24 w-full">
                    <div className="max-w-2xl">

                        <h1
                            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6"
                        >
                            Evan's Lawn, Garden, and More
                        </h1>

                        <p
                            className="text-stone-300 text-lg sm:text-xl mb-9 leading-relaxed max-w-lg"
                        >
                            Sustainable and Local Property Care
                            for outdoor spaces across the community.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 bg-[var(--secondarygreen)] hover:bg-[var(--hovergreen)] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
                            >
                                Contact us
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/80 bg-stone-950/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-green-950"
                            >
                                Browse our services
                                <ChevronRight aria-hidden="true" className="w-4 h-4" />
                            </Link>
                        </div>

                    </div>
                </div>

                {/* SCROLL INDICATOR */}
                <button
                    type="button"
                    onClick={scrollToGallery}
                    aria-label="Scroll down to see our work"
                    className="
                        absolute bottom-6 sm:bottom-9
                        left-1/2 -translate-x-1/2
                        z-20
                        flex flex-col items-center gap-2
                        text-white/80 hover:text-white
                        transition-colors duration-300
                        cursor-pointer group
                    "
                >
                    <span
                        className="
                            text-xs sm:text-sm
                            font-semibold
                            tracking-[0.18em]
                            uppercase
                            whitespace-nowrap
                        "
                    >
                        See Our Work
                    </span>

                    <ChevronDown
                        className="
                            w-6 h-6
                            motion-safe:animate-bounce
                            group-hover:text-white
                        "
                        strokeWidth={1.8}
                    />
                </button>

            </section>

            {/* BEFORE AND AFTER GALLERY */}
            <section
                id="gallery"
                className="py-20 sm:py-24 bg-page scroll-mt-0"
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6">

                    {/* Gallery heading */}
                    <div className="mb-14 text-center">
                        <h2
                            className="text-4xl sm:text-5xl font-bold text-black dark:text-stone-50 mt-2"
                        >
                            Before and After
                        </h2>

                        <p className="text-stone-500 dark:text-stone-400 mt-3 max-w-md mx-auto text-base">
                            See the quality of our work for yourself.
                        </p>
                    </div>

                    <BeforeAfterGallery projectIds={featuredProjects} />

                    <div className="mt-12 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 rounded-xl bg-[var(--secondarygreen)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--hovergreen)]"
                        >
                            Contact us
                            <ChevronRight aria-hidden="true" className="w-4 h-4" />
                        </Link>
                        <Link
                            to="/gallery"
                            className="inline-flex items-center gap-2 rounded-xl border border-green-800 px-6 py-3.5 text-sm font-semibold text-green-900 transition-colors hover:bg-green-100 dark:border-green-400 dark:text-green-300 dark:hover:bg-green-950"
                        >
                            See more photos
                            <ChevronRight aria-hidden="true" className="w-4 h-4" />
                        </Link>
                    </div>

                </div>
            </section>
        </>
    );
}

export default Home;
