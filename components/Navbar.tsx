"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  const pluskwyCities = [
    {
      name: "Pluskwy Stalowa Wola",
      href: "/pluskwy/stalowawola",
    },
    {
      name: "Pluskwy Nisko",
      href: "/pluskwy/nisko",
    },
    {
      name: "Pluskwy Lublin",
      href: "/pluskwy/lublin",
    },
    {
      name: "Pluskwy Rzeszów",
      href: "/pluskwy/rzeszow",
    },
    {
      name: "Pluskwy Kraśnik",
      href: "/pluskwy/krasnik",
    },
    {
      name: "Pluskwy Ostrowiec Świętokrzyski",
      href: "/pluskwy/ostrowiecswietokrzyski",
    },
    {
      name: "Pluskwy Tarnobrzeg",
      href: "/pluskwy/tarnobrzeg",
    },
    {
      name: "Pluskwy Sandomierz",
      href: "/pluskwy/sandomierz",
    },
    {
      name: "Pluskwy Leżajsk",
      href: "/pluskwy/lezajsk",
    },
    {
      name: "Pluskwy Biłgoraj",
      href: "/pluskwy/bilgoraj",
    },
  ];

  const services = [
    {
      name: "Usuwanie pluskiew",
      href: "/uslugi/pluskwy",
    },
    {
      name: "Usuwanie prusaków",
      href: "/uslugi/prusaki",
    },
    {
      name: "Usuwanie karaluchów",
      href: "/uslugi/karaluchy",
    },
  ];

  const poradnik = [
    {
      name: "Jak pozbyć się pluskiew domowych szybko",
      href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
    },
    {
      name: "Pluskwy w domu co robić",
      href: "/poradnik/pluskwy-w-domu-co-robic",
    },
    {
      name: "Jak sprawdzić czy są pluskwy w łóżku",
      href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
    },
    {
      name: "Ugryzienia pluskwy jak wyglądają",
      href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
    },
    {
      name: "Pluskwy objawy obecności",
      href: "/poradnik/pluskwy-objawy-obecnosci",
    },
    
  ];

  const links = [
    { name: "Dla Firm", href: "/uslugi/dlafirm" },
    { name: "Blog", href: "/blog" },
  ];

  const toggleMobileSection = (section: string) => {
    setOpenMobileSection((prev) => (prev === section ? null : section));
  };

const container = "mx-auto w-full max-w-7xl px-1 lg:px-4";
  return (
    <>
      {/* TOP BAR */}
      <div className="bg-slate-900 text-slate-200">
        <div className={container}>
          <div className="flex h-10 items-center justify-between text-sm">
            <div className="ml-6 flex items-center gap-5">
              <a
                href="tel:+48572512543"
                className="font-medium transition-colors hover:text-white"
              >
              +48 572 512 543
              </a>

              <a
                href="mailto:kontakt@zeropluskiew.pl"
                className="hidden md:block transition-colors hover:text-white"
              >
                kontakt@zeropluskiew.pl
              </a>
            </div>

            <div className="hidden lg:flex items-center gap-5 text-xs text-slate-300 mr-8">
              <span>✓ Darmowa wycena</span>
              <span className="h-3 w-px bg-slate-600" />
              <span>✓ Szybkie terminy</span>
              <span className="h-3 w-px bg-slate-600" />
              <span>✓ Skuteczne usuwanie pluskiew</span>
            </div>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className={container}>
          <div className="flex h-16 items-center justify-between">

            {/* LOGO */}
            <a href="/" className="flex items-center gap-3">
             <div className="h-14 w-20 rounded-xl bg-white flex items-center justify-center overflow-hidden">
  <img
    src="/images/logopluskwyrzeszow.png"
    alt="ZeroPluskiew.pl"
    className="h-full w-full object-contain"
  />
</div>

              <div>
                <div className="text-base font-semibold text-slate-900">
                  ZeroPluskiew.pl
                </div>

                <div className="text-xs text-slate-500">
                  Pluskwy • Prusaki • Karaluchy
                </div>
              </div>
            </a>

            {/* MENU */}
          <nav className="hidden lg:flex items-center gap-8 mr-auto ml-20 relative z-10">

              <a
                href="/"
                className="relative text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-500 after:transition-all hover:after:w-full"
              >
                Home
              </a>

              {/* PLUSKWY */}
              <div className="group relative">
                <button className="flex items-center gap-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600">
                  Pluskwy

                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div className="invisible absolute left-0 top-full mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  {pluskwyCities.map((city) => (
                    <a
                      key={city.name}
                      href={city.href}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                    >
                      {city.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* USŁUGI */}
              <div className="group relative">
                <button className="flex items-center gap-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600">
                  Usługi

                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div className="invisible absolute left-0 top-full mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  {services.map((service) => (
                    <a
                      key={service.name}
                      href={service.href}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                    >
                      {service.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* PORADNIK */}
              <div className="group relative">
                <button className="flex items-center gap-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600">
                  Poradnik

                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div className="invisible absolute left-0 top-full mt-2 max-h-[500px] w-96 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  {poradnik.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>

              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-500 after:transition-all hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
              <a
href="#cennik"
 className="ml-54 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
>
 ZOBACZ CENY
</a>
            </nav>

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Otwórz menu"
              aria-expanded={mobileMenuOpen}
              className="ml-auto flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE MENU PANEL */}
        <div
          className={`lg:hidden overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 ${
            mobileMenuOpen ? "max-h-[85vh] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-4 py-4">
            <a
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
            >
              Home
            </a>

            {/* PLUSKWY - MOBILE ACCORDION */}
            <div className="border-b border-slate-100">
              <button
                type="button"
                onClick={() => toggleMobileSection("pluskwy")}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
              >
                Pluskwy
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMobileSection === "pluskwy" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`flex flex-col overflow-hidden transition-all duration-200 ${
                  openMobileSection === "pluskwy" ? "max-h-[600px] pb-2" : "max-h-0"
                }`}
              >
                {pluskwyCities.map((city) => (
                  <a
                    key={city.name}
                    href={city.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-6 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                  >
                    {city.name}
                  </a>
                ))}
              </div>
            </div>

            {/* USŁUGI - MOBILE ACCORDION */}
            <div className="border-b border-slate-100">
              <button
                type="button"
                onClick={() => toggleMobileSection("uslugi")}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
              >
                Usługi
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMobileSection === "uslugi" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`flex flex-col overflow-hidden transition-all duration-200 ${
                  openMobileSection === "uslugi" ? "max-h-[400px] pb-2" : "max-h-0"
                }`}
              >
                {services.map((service) => (
                  <a
                    key={service.name}
                    href={service.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-6 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                  >
                    {service.name}
                  </a>
                ))}
              </div>
            </div>

            {/* PORADNIK - MOBILE ACCORDION */}
            <div className="border-b border-slate-100">
              <button
                type="button"
                onClick={() => toggleMobileSection("poradnik")}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
              >
                Poradnik
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMobileSection === "poradnik" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`flex flex-col overflow-hidden transition-all duration-200 ${
                  openMobileSection === "poradnik" ? "max-h-[600px] pb-2" : "max-h-0"
                }`}
              >
                {poradnik.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-6 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#cennik"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              ZOBACZ CENY
            </a>
          </nav>
        </div>
      </header>
    
    </>
  );
}