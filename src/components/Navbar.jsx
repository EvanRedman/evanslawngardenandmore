
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import fern from "../assets/fern.webp";

function Navbar() {
    const [open, setOpen] = useState(false);

    const activeLinkClass = "aria-[current=page]:underline underline-offset-[6px] decoration-2";
    const linkClass = `text-white hover:text-[var(--text-hover)] transition ${activeLinkClass}`;
    const contactLinkClass = "inline-flex items-center rounded-xl bg-[var(--secondarygreen)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--hovergreen)] aria-[current=page]:bg-[#347c5b] aria-[current=page]:hover:bg-[var(--hovergreen)]";

    return (
        <nav className="relative z-50 h-[70px] w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between bg-[var(--maingreen)]">
            {/* Logo */}
            <Link
                to="/"
                onClick={() => setOpen(false)}
                aria-label="Evan’s Lawn, Garden, and More"
                className="flex h-14 shrink-0 items-center gap-1.5 text-white sm:gap-2"
            >
                <img
                    src={fern}
                    alt=""
                    width={119}
                    height={224}
                    className="h-10 w-auto brightness-0 invert sm:h-12"
                />
                <span className="flex flex-col gap-0.5 whitespace-nowrap [font-family:var(--heading)]">
                    <span className="text-[23px]/none sm:text-[27px]/none">Evan’s</span>
                    <span className="text-xs/none sm:text-sm/none">Lawn, Garden, and More</span>
                </span>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-5 xl:gap-10 ml-auto">
                <ul className="flex items-center gap-5 xl:gap-10 list-none p-0 m-0 text-white">
                    <li>
                        <NavLink
                            className={linkClass}
                            to="/" end
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            className={linkClass}
                            to="/services"
                        >
                            Services
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            className={linkClass}
                            to="/gallery"
                        >
                            Gallery
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            className={`${linkClass} text-nowrap`}
                            to="/about"
                        >
                            About us
                        </NavLink>
                    </li>
                </ul>

                <NavLink
                    to="/contact"
                    className={`${contactLinkClass} py-3.5 text-nowrap`}
                >
                    Contact us
                </NavLink>
            </div>

            {/* Mobile menu toggle */}
            <button
                type="button"
                className="md:hidden text-white text-3xl leading-none"
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
            >
                {open ? "×" : "☰"}
            </button>

            {/* Mobile dropdown */}
            {open && (
                <div className="absolute top-full left-0 w-full bg-[var(--maingreen)] shadow-lg px-6 py-6 md:hidden">
                    <ul className="flex flex-col items-start gap-5 list-none p-0 m-0 text-lg">
                        <li>
                            <NavLink
                                onClick={() => setOpen(false)}
                                className={`block ${linkClass}`}
                                to="/" end
                            >
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                onClick={() => setOpen(false)}
                                className={`block ${linkClass}`}
                                to="/services"
                            >
                                Services
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                onClick={() => setOpen(false)}
                                className={`block ${linkClass}`}
                                to="/gallery"
                            >
                                Gallery
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                onClick={() => setOpen(false)}
                                className={`block ${linkClass}`}
                                to="/reviews"
                            >
                                Reviews
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                onClick={() => setOpen(false)}
                                className={`block ${linkClass}`}
                                to="/about"
                            >
                                About us
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/contact"
                                onClick={() => setOpen(false)}
                                className={`${contactLinkClass} h-11`}
                            >
                                Contact us
                            </NavLink>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
