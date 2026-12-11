
import { useNavigate } from "react-router-dom";

import heroSmall from "../assets/hero_home-768.webp";
import heroMedium from "../assets/hero_home-1200.webp";
import heroLarge from "../assets/hero_home-1920.webp";

import {
    ChevronRight,
    ChevronDown,
} from "lucide-react";

const galleryImages = import.meta.glob("../assets/{before,after}_*-{480,1080}.webp", {
    eager: true,
    import: "default",
});
const gallerySizes = "(min-width: 1152px) 542px, (min-width: 640px) calc(50vw - 34px), calc(50vw - 22px)";
const heroSizes = "max(100vw, calc((100svh - 80px) * 1.5))";

const GALLERY_PAIRS = [
    { name: "steps", label: "Steps" },
    { name: "path_stone", label: "Stone Path" },
    { name: "mulch", label: "Mulch" },
    { name: "house_side", label: "House Side" },
];

function gallerySources(name) {
    const small = galleryImages[`../assets/${name}-480.webp`];
    const large = galleryImages[`../assets/${name}-1080.webp`];
    return { src: large, srcSet: `${small} 480w, ${large} 1080w`, sizes: gallerySizes };
}

function Home() {
    const navigate = useNavigate();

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
                            <button
                                onClick={() => navigate("/contact")}
                                className="inline-flex items-center gap-2 bg-[var(--secondarygreen)] hover:bg-[var(--hovergreen)] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
                            >
                                Contact us
                                <ChevronRight className="w-4 h-4" />
                            </button>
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

                    {/* Gallery image pairs */}
                    <div className="flex flex-col gap-10">
                        {GALLERY_PAIRS.map(({ name, label }) => (
                            <div key={name}>

                                <div className="grid grid-cols-2 gap-3 sm:gap-5">

                                    {/* Before image */}
                                    <div className="relative rounded-2xl overflow-hidden bg-stone-200 dark:bg-stone-800 aspect-[4/3]">
                                        <img
                                            {...gallerySources(`before_${name}`)}
                                            alt={`Before: ${label}`}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />

                                        <span className="absolute top-2.5 left-2.5 bg-stone-900/75 text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-sm tracking-wide">
                                            Before
                                        </span>
                                    </div>

                                    {/* After image */}
                                    <div className="relative rounded-2xl overflow-hidden bg-green-200 dark:bg-green-950 aspect-[4/3]">
                                        <img
                                            {...gallerySources(`after_${name}`)}
                                            alt={`After: ${label}`}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />

                                        <span className="absolute top-2.5 left-2.5 bg-[var(--secondarygreen)] text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-sm tracking-wide">
                                            After
                                        </span>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
}

export default Home;
