import React from "react";

export default function FooterSocialLinks() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://linkedin.com/company/jets-partners",
      icon: "in",
    },
    {
      name: "Instagram",
      url: "https://instagram.com/jetspartners",
      icon: "ig",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full px-5 py-8 gap-6 md:gap-0">
      <p className="text-base md:text-xl text-gray-700 order-2 md:order-1">
        © {currentYear} Jets & Partners. All Rights Reserved.
      </p>
      <div className="flex items-center gap-3 justify-center md:justify-end order-1 md:order-2">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit our ${link.name} page`}
            className="px-4 md:px-6 py-2 border border-gray-700 rounded-full text-gray-700 hover:bg-gray-700 hover:text-white transition-all duration-300 text-xs md:text-sm font-medium whitespace-nowrap">
            {link.name.toUpperCase()}
          </a>
        ))}
      </div>
    </div>
  );
}
