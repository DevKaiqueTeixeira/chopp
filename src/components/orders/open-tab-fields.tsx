type OpenTabFieldsProps = {
  keepOpen: boolean;
  customerName: string;
  onKeepOpenChange: (value: boolean) => void;
  onCustomerNameChange: (value: string) => void;
  error?: string;
};

export const OpenTabFields = ({
  keepOpen,
  customerName,
  onKeepOpenChange,
  onCustomerNameChange,
  error,
}: OpenTabFieldsProps) => {
  return (
    <section className="rounded-2xl border border-[#5a463a] bg-[var(--surface)] p-4">
      <label className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-[var(--text-main)]">Deixar conta em aberto?</span>
        <input
          type="checkbox"
          checked={keepOpen}
          onChange={(event) => onKeepOpenChange(event.target.checked)}
          className="h-5 w-5 accent-[var(--brand)]"
        />
      </label>

      {keepOpen ? (
        <div className="mt-3">
          <label htmlFor="customer-name" className="mb-1 block text-sm text-[var(--text-soft)]">
            Nome para identificacao
          </label>
          <input
            id="customer-name"
            type="text"
            value={customerName}
            onChange={(event) => onCustomerNameChange(event.target.value)}
            placeholder="Ex: Mesa do Carlos"
            className="w-full rounded-xl border border-[#6a5041] bg-[#1a1411] px-3 py-2 text-sm text-[var(--text-main)] outline-none placeholder:text-[#9e8570] focus:border-[var(--brand)]"
          />
          {error ? <p className="mt-2 text-xs font-medium text-[var(--danger)]">{error}</p> : null}
        </div>
      ) : null}
    </section>
  );
};
