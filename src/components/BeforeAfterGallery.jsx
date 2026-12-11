const projects = {
    steps: "Garden steps",
    path_stone: "Stone path",
    mulch: "Garden bed mulch",
    house_side: "House exterior",
    path: "Yard path",
    roof: "Roof cleaning",
};

const images = import.meta.glob("../assets/{before,after}_*-{480,1080}.webp", {
    eager: true,
    import: "default",
});

const imageSizes = "(min-width: 1152px) 542px, (min-width: 640px) calc(50vw - 34px), calc(50vw - 22px)";
const stages = [
    { id: "before", label: "Before", badge: "bg-stone-900/75" },
    { id: "after", label: "After", badge: "bg-[var(--secondarygreen)]" },
];

export default function BeforeAfterGallery({ projectIds = Object.keys(projects) }) {
    return (
        <div className="grid gap-10">
            {projectIds.map((id) => (
                <figure key={id}>
                    <figcaption className="mb-3 text-xl font-semibold text-stone-900 dark:text-stone-50">
                        {projects[id]}
                    </figcaption>
                    <div className="grid grid-cols-2 gap-3 sm:gap-5">
                        {stages.map(({ id: stage, label, badge }) => {
                            const small = images[`../assets/${stage}_${id}-480.webp`];
                            const large = images[`../assets/${stage}_${id}-1080.webp`];

                            return (
                                <div key={stage} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800">
                                    <img
                                        src={large}
                                        srcSet={`${small} 480w, ${large} 1080w`}
                                        sizes={imageSizes}
                                        alt={`${projects[id]} ${label.toLowerCase()} the work`}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                    <span className={`absolute top-2.5 left-2.5 rounded-lg px-3 py-1 text-xs font-bold text-white ${badge}`}>
                                        {label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </figure>
            ))}
        </div>
    );
}
