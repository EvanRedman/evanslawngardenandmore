export default function ServiceHeader({ photo, title, children }) {
    return (
        <header className={photo
            ? "relative isolate mt-10 mb-12 flex min-h-64 items-center overflow-hidden rounded-2xl bg-green-950 px-6 py-12 sm:px-10"
            : "mt-10 mb-12"
        }>
            {photo && (
                <>
                    <img
                        src={photo.src}
                        srcSet={`${photo.src} 768w, ${photo.largeSrc} 1200w`}
                        sizes="(min-width: 1152px) 1104px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                        alt={photo.alt}
                        decoding="async"
                        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950/90 to-stone-950/55" />
                </>
            )}
            <div>
                <h1 className={`page-title ${photo ? "text-white" : "text-stone-900 dark:text-stone-50"}`}>
                    {title}
                </h1>
                <p className={`mt-4 max-w-2xl leading-relaxed ${photo ? "text-stone-100" : "text-stone-600 dark:text-stone-400"}`}>
                    {children}
                </p>
            </div>
        </header>
    );
}
