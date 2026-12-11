import BeforeAfterGallery from "../components/BeforeAfterGallery";

export default function Gallery() {
    return (
        <main className="bg-page pt-12 pb-20 sm:pt-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <h1 className="page-title mb-12 text-center text-stone-900 dark:text-stone-50">
                    Before and After Gallery
                </h1>
                <BeforeAfterGallery />
            </div>
        </main>
    );
}
