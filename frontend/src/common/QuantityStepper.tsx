const QuantityStepper = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => (
  <div className="flex h-[46px] w-[130px] shrink-0 items-center justify-between rounded-full bg-[#F0F0F0] px-5 text-black">
    <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)} className="cursor-pointer text-2xl disabled:opacity-30">
      -
    </button>
    <span>{value}</span>
    <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)} className="cursor-pointer text-2xl">
      +
    </button>
  </div>
);

export default QuantityStepper;
