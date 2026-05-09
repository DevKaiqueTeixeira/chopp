"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.png";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/resumo", label: "Resumo" },
  { href: "/historico", label: "Historico" },
  { href: "/pedidos-abertos", label: "Pedidos Abertos" },
  { href: "/produtos", label: "Cadastrar Produtos" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[rgba(15,12,10,0.94)] backdrop-blur">
      <div className="mx-auto w-full max-w-5xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image
            src={logo}
            alt="Logo da chopperia"
            width={52}
            height={52}
            className="h-[52px] w-[52px] rounded-full border border-[#6a4a36] object-cover shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
            priority
          />
            <div>
              <p className="title-font text-3xl text-[var(--text-main)]">Chopperia</p>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-soft)]">Cerveja e Churrasco</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-[#4d3a31] bg-[var(--surface)] text-[var(--text-main)] md:hidden"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
          >
            <span className="text-2xl leading-none">⋯</span>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-11 rounded-xl px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide transition ${
                    isActive
                      ? "bg-[var(--brand)] text-[#2b1a0d]"
                      : "border border-[#4d3a30] bg-[var(--surface)] text-[var(--text-main)] hover:bg-[var(--surface-strong)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <nav className={`${isOpen ? "mt-3 grid" : "hidden"} grid-cols-2 gap-2 md:hidden`}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`min-h-11 rounded-xl px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-wide transition active:scale-[0.98] ${
                  isActive
                    ? "bg-[var(--brand)] text-[#2b1a0d]"
                    : "border border-[#4d3a30] bg-[var(--surface)] text-[var(--text-main)] hover:bg-[var(--surface-strong)]"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
