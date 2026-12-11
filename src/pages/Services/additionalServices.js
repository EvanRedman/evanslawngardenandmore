import clearingImage from "../../assets/after_retaining_wall_clearing-480.webp";
import { Flower2, PaintRoller, Scissors, Shovel, TreeDeciduous } from "lucide-react";
import { gardenPhoto, treePhoto } from "./servicePhotos";
import pruningImage from "../../assets/after_shrub_pruning-480.webp";
import paintingImage from "../../assets/service-painting.webp";

import fernPlanting from "../../assets/garden-ferns.webp";
import irisPlanting from "../../assets/garden-irises.webp";
import layeredPlanting from "../../assets/garden-layered-planting.webp";

export const additionalServices = [
    {
        link: "/services/garden-design",
        group: "lawn-and-garden",
        icon: Flower2,
        img: gardenPhoto.src,
        alt: gardenPhoto.alt,
        photo: gardenPhoto,
        detailPhotos: [
            { src: fernPlanting, alt: "Sunlight picking out the leaflets of green fern fronds", caption: "Woodland ferns" },
            { src: irisPlanting, alt: "Purple iris flowers with upright green leaves", caption: "Flowering irises" },
            { src: layeredPlanting, alt: "Pink and red flowers below layers of yellow and green shrubs", caption: "Layered garden planting" },
        ],
        projectIds: ["mulch"],
        title: "Garden Design",
        summary: "Plan a garden around the plants you love and the conditions in your yard.",
        details: [
            {
                title: "Native Plants",
                description: "Build your garden around Pacific Northwest native plants suited to your yard. Western sword fern adds evergreen foliage in shade, and red-flowering currant brings pink blooms in spring.",
            },
            {
                title: "Pollinator Gardens",
                description: "Choose flowers that bloom at different times to provide food for bees, butterflies, and other pollinators.",
            },
            {
                title: "Cottage Gardens",
                description: "Create an informal garden with layered plantings, winding edges, and a mix of colors and textures.",
            },
            {
                title: "Flower Gardens",
                description: "Plan flower beds around your favorite colors and when you want them to bloom.",
            },
        ],
    },
    {
        link: "/services/tree-work",
        group: "lawn-and-garden",
        icon: TreeDeciduous,
        img: treePhoto.src,
        alt: treePhoto.alt,
        photo: treePhoto,
        title: "Tree Work Under 25 Feet",
        summary: "Get help with tree work for trees under 25 feet tall.",
        details: [
            {
                title: "Small Tree Pruning",
                description: "Discuss which branches need attention and how pruning can improve clearance or preserve the tree’s natural shape.",
            },
            {
                title: "Tell Us About the Tree",
                description: "Share the tree’s approximate height, where it sits on your property, and what work you have in mind. A photo can help us understand the job.",
            },
        ],
    },
    {
        link: "/services/pruning-and-shrub-care",
        group: "lawn-and-garden",
        icon: Scissors,
        img: pruningImage,
        alt: "Freshly trimmed shrubs beside a house",
        projectIds: ["shrub_pruning"],
        title: "Pruning and Shrub Care",
        summary: "Trim hedges, shape shrubs, and give overgrown plants more room.",
        details: [
            {
                title: "Shrub Pruning",
                description: "Shape shrubs and thin crowded growth with the plant’s natural form and blooming season in mind.",
            },
            {
                title: "Hedge Trimming",
                description: "Tidy up hedge lines and trim back growth that encroaches on paths and entrances.",
            },
        ],
    },
    {
        link: "/services/painting",
        group: "home-care",
        icon: PaintRoller,
        img: paintingImage,
        alt: "Blue exterior siding and white trim on a house",
        title: "Interior and Exterior Painting",
        summary: "Refresh indoor rooms and outdoor surfaces with a new coat of paint.",
        details: [
            {
                title: "Interior Painting",
                description: "Tell us which rooms, walls, or trim you’d like to refresh and what colors or finishes you have in mind.",
            },
            {
                title: "Exterior Painting",
                description: "Tell us about the exterior surfaces you want painted, such as siding or trim, and the condition of the existing paint.",
            },
        ],
    },
    {
        link: "/services/invasive-species-removal",
        group: "cleanup-and-removal",
        icon: Shovel,
        img: clearingImage,
        alt: "Overgrowth being cut back from a stone retaining wall",
        projectIds: ["fence_line_clearing", "retaining_wall_clearing"],
        title: "Invasive Species Removal",
        summary: "Clear invasive plants from garden beds, fence lines, and other overgrown areas of your property.",
        details: [
            {
                title: "Clearing Overgrown Areas",
                description: "Share where the plants are spreading and what you’d like to keep. Photos of the area and close-ups of leaves or stems can help us understand the job.",
            },
            {
                title: "Planning for Regrowth",
                description: "Some invasive plants can grow back after the first cleanup. We can talk through what follow-up may be needed and where replacement planting could help.",
            },
        ],
    },
];
