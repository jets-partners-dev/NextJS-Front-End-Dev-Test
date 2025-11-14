"use client";
import { MENU_ITEMS } from "@/constants/navLinks";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        isScrolled ? "bg-[#6c7d8d]/40 " : "bg-transparent"
      }`}>
      <div className="container mx-auto max-w-[1770px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 sm:py-4">
          <div>
            <Link href="https://jets.partners/">
              <Image
                src="https://jets.partners/wp-content/uploads/2025/08/hgffh.png"
                alt="Logo"
                width={60}
                height={80}
                className="h-12 sm:h-16 md:h-20 w-auto"
                priority
              />
            </Link>
          </div>

          <nav className="hidden xl:flex gap-4 2xl:gap-6 text-white">
            {MENU_ITEMS.map((item) => (
              <div key={item.label} className="relative group">
                <Link
                  href={item.href}
                  className="nav-links text-sm 2xl:text-base whitespace-nowrap pb-3 hover:border-b-3 hover:border-[#245597]">
                  {item.label}
                </Link>
                {item.submenu && (
                  <ul className="absolute hidden group-hover:block bg-[#6c7d8d]/40  text-white shadow-lg mt-3 rounded py-3 w-48 left-0">
                    {item.submenu.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          className="dropdown-items block px-4 py-2 hover:bg-gray-100 transition-colors">
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="https://jets.partners/contact/"
              className="text-white border border-white rounded-md px-3 sm:px-6 lg:px-7 py-2 sm:py-2.5 lg:py-3 text-xs sm:text-sm lg:text-base whitespace-nowrap hover:bg-white/10 transition-colors">
              CONTACT
            </Link>
            <button
              className="xl:hidden flex items-center justify-center border border-white rounded-md h-10 w-10 sm:h-12 sm:w-12 hover:bg-white/10 transition-colors"
              onClick={() => setOpen(true)}
              aria-label="Open menu">
              <Menu className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-50"
          onClick={() => setOpen(false)}>
          <div
            className="bg-white w-full max-w-xs sm:max-w-sm h-full p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-semibold text-black">Menu</span>
              <button
                className="text-black p-2 hover:bg-gray-100 rounded-md transition-colors"
                onClick={() => setOpen(false)}
                aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="sm:hidden mb-4">
              <Link
                href="https://jets.partners/contact/"
                className="block w-full text-center text-white bg-[#6c7d8d] rounded-md px-4 py-3 font-medium"
                onClick={() => setOpen(false)}>
                CONTACT
              </Link>
            </div>
            <ul className="flex flex-col gap-1">
              {MENU_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="border-b border-gray-200 last:border-b-0">
                  <div className="flex justify-between items-center py-3">
                    <Link
                      href={item.href}
                      className="flex-1 text-black font-medium"
                      onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                    {item.submenu && (
                      <button
                        onClick={() => toggleSubmenu(item.label)}
                        className="text-gray-600 font-bold px-3 py-1 hover:bg-gray-100 rounded"
                        aria-label={`Toggle ${item.label} submenu`}>
                        {openSubmenu === item.label ? "−" : "+"}
                      </button>
                    )}
                  </div>
                  {item.submenu && openSubmenu === item.label && (
                    <ul className="pl-4 pb-2 flex flex-col gap-1 bg-gray-50">
                      {item.submenu.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            className="block text-gray-700 py-2 hover:text-black transition-colors"
                            onClick={() => setOpen(false)}>
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
