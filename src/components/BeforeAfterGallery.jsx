const projects = {
    steps: "Garden steps",
    path_stone: "Stone path",
    mulch: "Garden bed mulch",
    house_side: "House exterior",
    path: "Yard path",
    roof: "Roof cleaning",
    fall_cleanup: "Fall leaf cleanup",
    shrub_pruning: "Front yard shrub pruning",
    fence_line_clearing: "Fence line clearing",
    retaining_wall_clearing: "Retaining wall clearing",
};

const images = import.meta.glob("../assets/{before,after}_*-{480,1080}.webp", {
    eager: true,
    import: "default",
});

const imageSizes = "(min-width: 1152px) 542px, (min-width: 640px) calc(50vw - 34px), calc(50vw - 22px)";
const colorAdjustedProjects = new Set([
    "shrub_pruning",
    "fence_line_clearing",
    "retaining_wall_clearing",
    "fall_cleanup",
]);

const progressProjects = new Set(["retaining_wall_clearing"]);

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
                            const stageLabel = stage === "after" && progressProjects.has(id) ? "During" : label;
                            const small = images[`../assets/${stage}_${id}-480.webp`];
                            const large = images[`../assets/${stage}_${id}-1080.webp`];

                            return (
                                <div key={stage} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800">
                                    <img
                                        src={large}
                                        srcSet={`${small} 480w, ${large} 1080w`}
                                        sizes={imageSizes}
                                        alt={`${projects[id]} ${stageLabel.toLowerCase()} the work`}
                                        loading="lazy"
                                        className={`h-full w-full object-cover ${colorAdjustedProjects.has(id) ? "sepia-[0.12] saturate-[1.18] contrast-[1.06]" : ""}`}
                                    />
                                    <span className={`absolute top-2.5 left-2.5 rounded-lg px-3 py-1 text-xs font-bold text-white ${badge}`}>
                                        {stageLabel}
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
