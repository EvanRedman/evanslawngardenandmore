import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BeforeAfterGallery from "../../components/BeforeAfterGallery";
import ServiceHeader from "../../components/ServiceHeader";

export default function ServiceDetail({ service }) {
    const { title, summary, details, photo, detailPhotos, projectIds } = service;

    return (
        <main className="bg-page min-h-screen">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-20">
                <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-medium text-green-800 dark:text-green-400"
                >
                    <ArrowLeft aria-hidden="true" className="w-4 h-4" />
                    All Services
                </Link>

                <ServiceHeader photo={photo} title={title}>
                    {summary}
                </ServiceHeader>

                <div className="grid gap-5 sm:grid-cols-2">
                    {details.map(({ title, description }) => (
                        <section
                            key={title}
                            className="rounded-2xl border border-stone-200 bg-white p-7 dark:border-green-950 dark:bg-[#16251b]"
                        >
                            <h2 className="mb-2 text-xl font-bold text-stone-900 dark:text-stone-50">{title}</h2>
                            <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">{description}</p>
                        </section>
                    ))}
                </div>

                {detailPhotos?.length > 0 && (
                    <section className="mt-12">
                        <h2 className="mb-6 text-3xl font-bold text-stone-900 dark:text-stone-50">Planting inspiration</h2>
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {detailPhotos.map(({ src, alt, caption }) => (
                                <figure key={src}>
                                    <img
                                        src={src}
                                        alt={alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="aspect-[4/3] w-full rounded-2xl object-cover"
                                    />
                                    <figcaption className="mt-2 text-sm text-stone-700 dark:text-stone-300">
                                        {caption}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </section>
                )}

                {projectIds?.length > 0 && (
                    <section className="mt-12">
                        <h2 className="mb-6 text-3xl font-bold text-stone-900 dark:text-stone-50">Before and after</h2>
                        <BeforeAfterGallery projectIds={projectIds} />
                    </section>
                )}

                <div className="mt-12 rounded-2xl bg-[#1d4034] p-8 text-center sm:p-10">
                    <h2 className="text-2xl font-bold text-white sm:text-3xl">Tell us about your project</h2>
                    <Link
                        to="/contact"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-green-900 transition-colors hover:bg-green-50"
                    >
                        Contact us
                        <ArrowRight aria-hidden="true" className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </main>
    );
}
