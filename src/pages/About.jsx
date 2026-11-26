import heroImage from "../assets/glacier.jpg";
import aboutUs from "../assets/evan.jpg";
import ferns from "../assets/WebsiteHeroImage-2.jpg";

import {
    Sprout,
    HeartHandshake,
    MapPin,
    UserRound,
} from "lucide-react";

function About() {
    const values = [
        {
            icon: Sprout,
            title: "Sustainability",
            desc: "Committed to sustainable landscaping through electric equipment when possible, reduced chemical use, and native plant selections that support local ecosystems.",
        },
        {
            icon: HeartHandshake,
            title: "Reliability",
            desc: "Dependable service, clear communication, and a commitment to following through on every job.",
        },
        {
            icon: UserRound,
            title: "Personal",
            desc: "As a small, owner-operated business, I believe in keeping things personal. You'll always have direct communication with the owner, attentive service, and someone who genuinely listens to your needs.",
        },
        {
            icon: MapPin,
            title: "Local",
            desc: "Founded by a WWU alumnus. We are based right here in Bellingham, Washington.",
        },
    ];

    return (
        <main>
            {/* Banner */}
            <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                    src={heroImage}
                    alt="Mountain landscape in the Pacific Northwest"
                    className="absolute inset-0 w-full h-full object-cover opacity-45"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-green-950/60 to-green-950/80" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
                    <h1 className="text-4xl sm:text-5xl font-bold">
                        About Redman Landscaping
                    </h1>
                </div>
            </div>

            {/* Personal Story */}
            <section className="py-16 sm:py-20 bg-[#f8f5f0] dark:bg-[#0f1a14]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6">

                    <h2
                        className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-50 mb-8"
                        style={{ fontFamily: "'Fraunces', serif" }}
                    >
                        A Different Kind of Landscaping
                    </h2>

                    <div className="flow-root text-stone-600 dark:text-stone-400 leading-relaxed text-base space-y-5">

                        {/* Portrait */}
                        <div className="w-full max-w-md mx-auto md:float-right md:w-[42%] md:ml-10 mb-6">
                            <div className="rounded-2xl overflow-hidden bg-green-100 dark:bg-green-950 shadow-lg">
                                <img
                                    src={aboutUs}
                                    alt="Evan Redman, owner"
                                    className="w-full aspect-[4/5] object-cover"
                                />
                            </div>
                        </div>

                        <p>
                            I grew up in the very small mountain town of
                            Ashford, Washington, nestled at the base of{" "}
                            <em>Tahoma</em>, or Mount Rainier. Growing up,
                            I spent much of my time learning from my
                            father, a lifelong and passionate gardener who
                            practices permaculture. Through him, I developed
                            an early appreciation for working with the land,
                            understanding natural systems, and finding ways
                            to cultivate beautiful, productive spaces in
                            harmony with nature. Much of what I know about
                            gardening and caring for the land today can be
                            traced back to those early experiences.
                        </p>

                        <p>
                            My whole life has been shaped by the landscapes
                            of the Pacific Northwest, from the forests and
                            rivers of the valleys to the alpine environments
                            of the mountaintops, where I spent multiple
                            summers working as a mountaineering guide.
                        </p>

                        <p>
                            While guiding climbers to some of Washington's
                            highest peaks, I was also making a home for
                            myself in Bellingham, pursuing a degree in
                            Environmental Studies with an emphasis in
                            Geographic Information Science. My education
                            and work experiences brought me into many
                            different aspects of environmental conservation,
                            including environmental communication, nonprofit
                            work, local land conservation, and geographic
                            research.
                        </p>

                        <p>
                            Throughout it all, I have maintained a deep
                            interest in ecological restoration and finding
                            meaningful ways to care for the landscapes we
                            call home. But over the last few years, I found
                            myself wanting to take a more hands-on approach.
                            I wanted to step away from the desk, get back
                            outside, and do work that allowed me to connect
                            directly with the land and the people who care
                            for it.
                        </p>

                        <p>
                            That inspiration eventually grew into Evan's
                            Lawn, Garden, and More. For me, this business
                            is about more than maintaining properties or
                            planting gardens. It's an opportunity to bring
                            together a lifelong appreciation for gardening,
                            my background in environmental conservation,
                            and the satisfaction of working with my hands
                            to make a positive difference in our local
                            landscapes.
                        </p>

                        {/* Signature */}
                        <p
                            className="text-green-900 dark:text-green-300 text-xl italic pt-3"
                            style={{ fontFamily: "'Fraunces', serif" }}
                        >
                            — Evan Redman, Owner
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission and Philosophy */}
            <section className="py-16 sm:py-20 bg-white dark:bg-[#132019] border-t border-stone-200 dark:border-green-950">
                <div className="max-w-3xl mx-auto px-4 sm:px-6">

                    <div className="flex justify-center mb-5">
                        <Sprout className="w-9 h-9 text-green-800 dark:text-green-400" />
                    </div>

                    <h2
                        className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-50 text-center mb-10"
                        style={{ fontFamily: "'Fraunces', serif" }}
                    >
                        Rooted in Care, Connection, and Stewardship
                    </h2>

                    <div className="text-stone-600 dark:text-stone-400 leading-relaxed text-base space-y-5">

                        <p>
                            We believe there is a better way to care for
                            the places where we live. Our homes and gardens
                            don't have to exist separately from the natural
                            world. Instead, they can become an extension
                            of it, weaving beauty, ecological health, and
                            the native landscapes of the Pacific Northwest
                            into our everyday surroundings.
                        </p>

                        <p>
                            Here in our Salish Sea ecoregion home, we
                            believe in working with nature rather than
                            against it. That means prioritizing native
                            plants, supporting pollinators and wildlife,
                            reducing unnecessary water consumption, and
                            approaching property maintenance with an
                            understanding of the ecosystems that surround us.
                        </p>

                        <p>
                            We put these values into practice through the
                            way we work. We avoid chemical treatments
                            whenever reasonably possible, choose electric
                            equipment wherever practical, and continually
                            look for opportunities to reduce the
                            environmental impact of our work. We encourage
                            our clients to consider more ecologically
                            responsible approaches to maintaining and
                            improving their properties, whether that's
                            creating a pollinator garden, removing invasive
                            species, reducing water-intensive lawns, or
                            simply finding a better way to care for an
                            existing landscape.
                        </p>

                        <h3
                            className="text-xl sm:text-2xl font-bold text-green-900 dark:text-green-300 pt-5"
                            style={{ fontFamily: "'Fraunces', serif" }}
                        >
                            A business built around service.
                        </h3>

                        <p>
                            We believe running a good business means more
                            than providing a quality service. It means
                            conducting ourselves honestly, being transparent
                            about costs and expectations, and treating the
                            people we work with fairly. Building a
                            financially sustainable business and providing
                            fair wages for our team are important parts of
                            that responsibility. At the same time, we want
                            to remain accessible to a broad range of
                            homeowners and community members, not just
                            those in the highest income brackets.
                        </p>

                        <p>
                            We also believe that caring for our community
                            extends beyond the work we do on individual
                            properties. As the business grows, we hope to
                            take on an increasingly active role in bringing
                            people together, supporting those in need, and
                            contributing our time and resources to causes
                            that strengthen our community and protect the
                            places we call home.
                        </p>

                        <h3
                            className="text-xl sm:text-2xl font-bold text-green-900 dark:text-green-300 pt-5"
                            style={{ fontFamily: "'Fraunces', serif" }}
                        >
                            Our guiding principle.
                        </h3>

                        <p>
                            Above all, we believe that the best work comes
                            from a place of love. Love expressed through
                            how we care for the land, how we treat the
                            people we work with, and how we contribute to
                            the community around us. It is the compass by
                            which we hope to guide this business,
                            continually asking ourselves:
                        </p>

                        {/* Guiding Principle Quote */}
                        <blockquote className="my-8 py-6 px-6 sm:px-8 border-l-4 border-green-700 dark:border-green-500 bg-[#f8f5f0] dark:bg-[#1b2b20] rounded-r-xl">
                            <p
                                className="text-xl sm:text-2xl italic leading-relaxed text-green-900 dark:text-green-200"
                                style={{ fontFamily: "'Fraunces', serif" }}
                            >
                                Does this action increase care, connection,
                                beauty, honesty, stewardship, and service?
                            </p>
                        </blockquote>

                        <p>
                            We may not always get everything right, but we
                            are committed to continually learning, improving,
                            and doing our best to leave the places we work
                            a little better than we found them.
                        </p>

                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="relative py-16 sm:py-24 overflow-hidden">

                {/* Fern Background */}
                <img
                    src={ferns}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    loading="lazy"
                />

                {/* Background Overlay */}
                <div className="absolute inset-0 bg-green-950/55 dark:bg-green-950/75" />

                {/* Values Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">

                    <div className="text-center mb-12">
                        <h2
                            className="text-3xl sm:text-4xl font-bold text-white"
                            style={{ fontFamily: "'Fraunces', serif" }}
                        >
                            Our Values
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {values.map(({ icon: Icon, title, desc }) => (
                            <div
                                key={title}
                                className="bg-[#f8f5f0]/95 dark:bg-[#162010]/95 rounded-2xl p-7 sm:p-9 border border-white/30 dark:border-green-800/40 text-center shadow-lg"
                            >
                                <div className="mb-4 flex items-center justify-center">
                                    <Icon className="w-8 h-8 text-green-800 dark:text-green-400" />
                                </div>

                                <h3
                                    className="font-bold text-stone-900 dark:text-stone-50 text-xl mb-3"
                                    style={{ fontFamily: "'Fraunces', serif" }}
                                >
                                    {title}
                                </h3>

                                <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                                    {desc}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
        </main>
    );
}

export default About;
