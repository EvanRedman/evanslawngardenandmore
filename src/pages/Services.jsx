import maintananceImage from "../assets/lawn.webp";
import powerWash from "../assets/powerwash.webp";
import fallImage from "../assets/seasonal.webp";

import { Link } from "react-router-dom";

import { Leaf, Shovel, Droplets, Stone } from "lucide-react";
import { additionalServices } from "./Services/additionalServices";
import { haulingPhoto } from "./Services/servicePhotos";

const serviceGroups = [
    { id: "lawn-and-garden", title: "Lawn & Garden" },
    { id: "cleanup-and-removal", title: "Cleanup & Removal" },
    { id: "home-care", title: "Home Care" },
];

function Services() {
    const SERVICES = [
        {
            icon: Shovel,
            title: "Lawn Care",
            summary:
                "Regular mowing, trimming, and seasonal care to keep your yard looking sharp week after week.",
            img: maintananceImage,
            alt: "Formal landscaped garden with sculpted hedges, stone urn, and flower beds",
            link: "/services/lawncare",
            group: "lawn-and-garden",
        },
        {
            icon: Leaf,
            title: "Seasonal Cleanups",
            summary:
                "Helping you stay on top of leaves and other seasonal cleanup so your yard is ready for whatever the Pacific Northwest weather brings.",
            img: fallImage,
            alt: "Fallen leaves covering a lawn beside a row of trimmed shrubs",
            link: "/services/seasonal",
            group: "cleanup-and-removal",
        },
        {
            icon: Droplets,
            title: "Exterior Cleaning",
            summary:
                "Window, siding, roof, and gutter cleaning, plus pressure washing for outdoor surfaces.",
            img: powerWash,
            alt: "",
            link: "/services/home",
            group: "home-care",
        },
        {
            icon: Stone,
            title: "Hauling and Removal",
            summary:
                "Hauling away yard waste, branches, old landscaping materials, and other unwanted debris to help clear up your outdoor space without the hassle.",
            img: haulingPhoto.src,
            alt: haulingPhoto.alt,
            link: "/services/haul",
            group: "cleanup-and-removal",
        },
        ...additionalServices,
    ];

    return (
        <section className="pt-12 sm:pt-16 pb-20 bg-page">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="mb-14 text-center">
                    <h1 className="page-title text-stone-900 dark:text-stone-50">
                        Services
                    </h1>
                </div>

                <div className="space-y-12">
                    {serviceGroups.map(({ id, title }) => {
                        const services = SERVICES.filter((service) => service.group === id);
                        if (services.length === 0) return null;
                        const desktopGrid = services.length === 4 ? "" : "lg:grid-cols-3";

                        return (
                            <section key={id} aria-labelledby={id}>
                                <h2 id={id} className="mb-5 text-2xl font-bold text-stone-900 dark:text-stone-50 sm:text-3xl">
                                    {title}
                                </h2>
                                <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${desktopGrid}`}>
                                    {services.map(({ icon: Icon, title, summary, img, alt, link }) => (
                                        <Link key={link} to={link} className="flex">
                                            <div
                                                className="group w-full bg-white dark:bg-[#162010] rounded-2xl overflow-hidden border-4 border-white dark:border-green-950 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                            >
                                                <div className="relative h-48 bg-green-100 dark:bg-green-950 overflow-hidden">
                                                    {img ? (
                                                        <>
                                                            <img
                                                                src={img}
                                                                alt={alt}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                                                            <div className="absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-lg bg-white shadow-sm dark:bg-[#0f1a14]">
                                                                <Icon aria-hidden="true" className="w-4 h-4 text-green-700 dark:text-green-400" />
                                                            </div>
                                                        </>
                                                    ) : (
                                                        <div className="grid h-full place-items-center bg-gradient-to-br from-green-100 to-stone-100 dark:from-green-950 dark:to-[#16251b]">
                                                            <Icon aria-hidden="true" className="h-14 w-14 text-green-800 dark:text-green-300" strokeWidth={1.4} />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="p-6">
                                                    <h3 className="text-xl font-bold text-stone-900 dark:text-stone-50 mb-2">
                                                        {title}
                                                    </h3>
                                                    <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">{summary}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Services;
