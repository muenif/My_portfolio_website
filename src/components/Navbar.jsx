'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Research',
    href: '/research',
    children: [
      { label: 'Research Profile', href: '/research/profile' },
      { label: 'Publications', href: '/research/publications' },
      { label: 'Grants Won & Projects', href: '/research/grants' },
    ],
  },
  {
    label: 'Teaching',
    href: '/teaching',
    children: [
      { label: 'Teaching Portfolio', href: '/teaching/portfolio' },
      { label: 'Postgrad Supervision', href: '/teaching/supervision' },
    ],
  },
  {
    label: 'Service',
    href: '/service',
    children: [
      { label: 'Leadership & Administration', href: '/service/leadership' },
      { label: 'Curriculum Development', href: '/service/curriculum' },
      { label: 'Professional Service', href: '/service/professional' },
      { label: 'Conferences & Talks', href: '/service/conferences' },
      { label: 'Training & Certifications', href: '/service/training' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

const submenuId = (label) => `submenu-${label.toLowerCase()}`;
const toggleId = (label) => `submenu-toggle-${label.toLowerCase()}`;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  // Escape closes any open menu; a click outside the navbar closes an open dropdown.
  // (Returning focus to a dropdown's toggle is handled on its <li> below.)
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key !== 'Escape') return;
      setOpenDropdown(null);
      setMobileOpen(false);
    }
    function onPointerDown(e) {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDropdown(null);
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);
  const currentPage = (href) => (pathname === href ? 'page' : undefined);

  const topLinkClass = (href) =>
    `font-lora text-[15px] font-semibold transition-colors duration-200 ${
      isActive(href) ? 'text-[#1a7266]' : 'text-[#1b2a38] hover:text-[#1a7266]'
    }`;

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      style={{ backgroundColor: '#e8f3ea' }}
      className="sticky top-0 z-50 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-playfair text-[#1b2a38] text-xl font-semibold tracking-wide">
          Dr. Faith Mueni Musyoka
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            if (!link.children) {
              return (
                <li key={link.label}>
                  <Link href={link.href} aria-current={currentPage(link.href)} className={topLinkClass(link.href)}>
                    {link.label}
                  </Link>
                </li>
              );
            }

            const isOpen = openDropdown === link.label;
            return (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && isOpen) {
                    document.getElementById(toggleId(link.label))?.focus();
                  }
                }}
              >
                <div className="flex items-center gap-1">
                  <Link href={link.href} aria-current={currentPage(link.href)} className={topLinkClass(link.href)}>
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    id={toggleId(link.label)}
                    aria-expanded={isOpen}
                    aria-controls={submenuId(link.label)}
                    aria-label={`${link.label} pages`}
                    onClick={() => setOpenDropdown(isOpen ? null : link.label)}
                    className={`rounded p-0.5 transition-colors ${
                      isActive(link.href) ? 'text-[#1a7266]' : 'text-[#1b2a38] hover:text-[#1a7266]'
                    }`}
                  >
                    <ChevronDown
                      size={13}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>

                {/* Dropdown: padding (not margin) bridges the gap so hover isn't lost */}
                <div
                  className={`absolute top-full left-0 pt-2 transition-all duration-200 ${
                    isOpen ? 'visible opacity-100' : 'invisible opacity-0'
                  }`}
                >
                  <ul id={submenuId(link.label)} className="w-48 bg-white rounded-md shadow-lg py-1">
                    {link.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          aria-current={currentPage(child.href)}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm font-lora text-[#1b2a38] hover:bg-[#e8f0eb] hover:text-[#1a7266] transition-colors"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden text-[#1b2a38]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          style={{ backgroundColor: '#e8f3ea' }}
          className="md:hidden border-t border-[#1b2a38]/10 px-6 pb-4"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={currentPage(link.href)}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2.5 font-lora text-sm hover:text-[#1a7266] transition-colors ${
                    isActive(link.href) ? 'text-[#1a7266]' : 'text-[#1b2a38]'
                  }`}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <ul className="pl-4 border-l border-[#1b2a38]/15">
                    {link.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          aria-current={currentPage(child.href)}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 text-xs font-lora text-[#1b2a38]/80 hover:text-[#1a7266] transition-colors"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
