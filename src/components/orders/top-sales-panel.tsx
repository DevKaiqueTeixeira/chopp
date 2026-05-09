"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/currency";
import Image from "next/image";
import logo from "@/assets/logo.png";

type TopSalesPanelProps = {
  totalRevenue: number;
  salesCount: number;
  showBalance: boolean;
  onToggleBalance: () => void;
};

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2">
    <path d="M1.5 12s3.5-6 10.5-6 10.5 6 10.5 6-3.5 6-10.5 6S1.5 12 1.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeClosedIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-2">
    <path d="m3 3 18 18" />
    <path d="M10.65 6.37A10.72 10.72 0 0 1 12 6c7 0 10.5 6 10.5 6a19.64 19.64 0 0 1-3.03 3.63" />
    <path d="M6.61 6.61A19.27 19.27 0 0 0 1.5 12s3.5 6 10.5 6a10.56 10.56 0 0 0 5.38-1.45" />
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
  </svg>
);

export const TopSalesPanel = ({
  totalRevenue,
  salesCount,
  showBalance,
  onToggleBalance,
}: TopSalesPanelProps) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#5b4335] bg-[linear-gradient(145deg,#30241f_0%,#241b17_100%)] p-4 text-[var(--text-main)] shadow-[0_16px_34px_rgba(0,0,0,0.35)]">
      <Image
        src={logo}
        alt="Logo"
        width={88}
        height={88}
        className="pointer-events-none absolute -right-4 -top-4 h-[88px] w-[88px] rotate-12 rounded-full opacity-20"
      />

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-soft)]">Painel de vendas</p>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-full border border-[#6b4f3c] bg-[#2f2420] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--text-main)]"
        >
          {isOpen ? "Fechar" : "Abrir"}
        </button>
      </div>

      {isOpen ? (
        <>
          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-[var(--text-soft)]">Saldo total</p>
              <p className="title-font mt-1 text-4xl leading-none">
                {showBalance ? formatCurrency(totalRevenue) : "R$ •••••"}
              </p>
            </div>

            <button
              type="button"
              onClick={onToggleBalance}
              className="rounded-full border border-[#6b4f3c] bg-[#2f2420] p-2 text-[var(--text-main)]"
              aria-label={showBalance ? "Esconder saldo" : "Mostrar saldo"}
            >
              {showBalance ? <EyeClosedIcon /> : <EyeIcon />}
            </button>
          </div>

          <p className="mt-4 inline-flex rounded-full bg-[var(--brand)] px-3 py-1 text-sm font-semibold text-[#2b1a0d]">
            Vendas: {salesCount}
          </p>
        </>
      ) : (
        <p className="mt-3 text-sm font-semibold text-[var(--text-soft)]">
          {showBalance ? formatCurrency(totalRevenue) : "R$ •••••"} | Vendas: {salesCount}
        </p>
      )}
    </section>
  );
};
