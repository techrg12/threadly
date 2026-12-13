import type { colorProps } from "../types/Common";

// A round color button with a tick when selected
const ColorList = ({ color, selected, onClick }: colorProps) => (
  <button
    type="button"
    aria-label={`Color ${color}`}
    onClick={onClick}
    className="h-8 w-8 cursor-pointer rounded-full border-2 border-gray-300"
    style={{ backgroundColor: color }}
  >
    {selected && <span className={color === "#F5F5F5" ? "text-black" : "text-white"}>✓</span>}
  </button>
);

export default ColorList;
