"use client";

import { FormEvent, useState } from "react";
import { Product } from "@/types/product";

type ProductFormProps = {
  editingProduct: Product | null;
  onCreate: (name: string, price: number) => void;
  onUpdate: (id: string, name: string, price: number) => void;
  onCancelEdit: () => void;
};

export const ProductForm = ({
  editingProduct,
  onCreate,
  onUpdate,
  onCancelEdit,
}: ProductFormProps) => {
  const [name, setName] = useState(editingProduct?.name ?? "");
  const [price, setPrice] = useState(editingProduct ? String(editingProduct.price) : "");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedPrice = Number(price.replace(",", "."));

    if (!normalizedName || Number.isNaN(normalizedPrice) || normalizedPrice <= 0) {
      return;
    }

    if (editingProduct) {
      onUpdate(editingProduct.id, normalizedName, normalizedPrice);
      return;
    }

    onCreate(normalizedName, normalizedPrice);
    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
      <h2 className="title-font text-3xl text-[var(--text-main)]">
        {editingProduct ? "Editar produto" : "Cadastrar produto"}
      </h2>

      <div>
        <label htmlFor="product-name" className="mb-1 block text-sm text-[var(--text-soft)]">
          Nome do chopp
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ex: Chopp Red Ale"
          className="w-full rounded-xl border border-[#6a5041] bg-[#1a1411] px-3 py-2 text-sm text-[var(--text-main)] outline-none placeholder:text-[#9e8570] focus:border-[var(--brand)]"
          required
        />
      </div>

      <div>
        <label htmlFor="product-price" className="mb-1 block text-sm text-[var(--text-soft)]">
          Preco
        </label>
        <input
          id="product-price"
          type="number"
          min="0.1"
          step="0.1"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          placeholder="0,00"
          className="w-full rounded-xl border border-[#6a5041] bg-[#1a1411] px-3 py-2 text-sm text-[var(--text-main)] outline-none placeholder:text-[#9e8570] focus:border-[var(--brand)]"
          required
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-xl bg-[var(--brand)] px-4 py-3 text-sm font-bold uppercase tracking-wide text-[#2b1a0d] transition hover:bg-[var(--brand-strong)] hover:text-[#f8ead2]"
        >
          {editingProduct ? "Salvar" : "Adicionar"}
        </button>

        {editingProduct ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-xl border border-[#6a5041] bg-[#1f1815] px-4 py-3 text-sm font-semibold text-[var(--text-main)]"
          >
            Cancelar
          </button>
        ) : null}
      </div>
    </form>
  );
};
