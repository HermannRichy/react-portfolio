import { IconBrandFacebook } from "@tabler/icons-react";
import { IconBrandLinkedin } from "@tabler/icons-react";
import { IconBrandInstagram } from "@tabler/icons-react";
import { IconBrandX } from "@tabler/icons-react";
import { IconMenu2 } from "@tabler/icons-react";
import { useState } from "react";

function Header() {
    const navLink = [
        {
            name: "Home",
            href: "/",
        },
        {
            name: "About",
            href: "/about",
        },
        {
            name: "Services",
            href: "/services",
        },
        {
            name: "contact",
            href: "/contact",
        },
    ];

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            {/* Mobile Nav */}
            <header
                className="flex items-center justify-between px-4 py-6 border-b-2 border-default/50 
                lg:hidden sticky top-0 z-10 bg-background/10 backdrop-blur-sm"
            >
                <div className="flex items-center gap-x-2 text-default">
                    <IconBrandX className="w-5 h-5 hover:text-white" />
                    <IconBrandFacebook className="w-5 h-5 hover:text-white" />
                    <IconBrandInstagram className="w-5 h-5 hover:text-white" />
                    <IconBrandLinkedin className="w-5 h-5 hover:text-white" />
                </div>
                <div className="text-heading">
                    <IconMenu2
                        className="w-5 h-5"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    />
                </div>
            </header>

            {/* Desktop Nav */}
            <header className="lg:flex items-center justify-between px-4 py-6 border-b border-default/50 bg-background/10 backdrop-blur-sm hidden">
                <nav>
                    <ul className="text-sm">
                        {navLink.map((link, index) => (
                            <li key={index} className="inline-block mr-6">
                                <a
                                    href={link.href}
                                    className="text-default hover:text-white"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-x-2 text-default">
                    <IconBrandX className="w-5 h-5 hover:text-white" />
                    <IconBrandFacebook className="w-5 h-5 hover:text-white" />
                    <IconBrandInstagram className="w-5 h-5 hover:text-white" />
                    <IconBrandLinkedin className="w-5 h-5 hover:text-white" />
                </div>
            </header>

            <nav
                className={`h-[80vh] rounded-lg bg-mobile-nav-bg m-4 p-4 ${isMenuOpen ? "block" : "hidden"}`}
            >
                <ul className="space-y-4 text-lg font-semibold">
                    {navLink.map((link, index) => (
                        <li key={index}>
                            <a
                                href={link.href}
                                className="text-default hover:text-white"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
}

export default Header;
