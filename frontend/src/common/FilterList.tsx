interface FilterListProps {
  options: string[];
  selected: string | null;
  onSelect: (value: string) => void;
}

const FilterList = ({ options, selected, onSelect }: FilterListProps) => (
  <ul className="flex flex-col gap-4">
    {options.map((option) => (
      <li key={option}>
        <button
          type="button"
          onClick={() => onSelect(option)}
          className={`cursor-pointer text-sm hover:text-black ${selected === option ? "font-bold text-black" : "text-black/60"}`}
        >
          {option}
        </button>
      </li>
    ))}
  </ul>
);

export default FilterList;
