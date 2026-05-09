type QuantityStepperProps = {
  value: number;
  onChange: (nextValue: number) => void;
};

export const QuantityStepper = ({ value, onChange }: QuantityStepperProps) => {
  const decrement = () => onChange(Math.max(0, value - 1));
  const increment = () => onChange(Math.min(99, value + 1));

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={decrement}
        className="h-9 w-9 rounded-full border border-[#6b4f3b] bg-[#3a2d27] text-lg font-bold text-[var(--text-main)]"
        aria-label="Diminuir quantidade"
      >
        -
      </button>

      <span className="w-8 text-center text-base font-bold text-[var(--text-main)]">{value}</span>

      <button
        type="button"
        onClick={increment}
        className="h-9 w-9 rounded-full bg-[var(--brand)] text-lg font-bold text-[#2b1a0d]"
        aria-label="Aumentar quantidade"
      >
        +
      </button>
    </div>
  );
};
