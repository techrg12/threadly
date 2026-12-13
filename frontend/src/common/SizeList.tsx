import type { Size } from "../types/Common";

const SizeList = ({ size, selected, onClick }: Size) => (
  <button
    type="button"
    onClick={onClick}
    className={`h-[46px] w-full cursor-pointer rounded-full px-4 text-sm ${selected ? "bg-black text-white" : "bg-[#F0F0F0] text-black"}`}
  >
    {size}
  </button>
);

export default SizeList;
