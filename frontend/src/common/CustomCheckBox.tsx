import type { CheckBoxProps } from "../types/Common";

const CustomCheckBox = ({
  checked,
  onChange,
  name,
  error
}: CheckBoxProps
) => {
  return (
    <>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </>
  );

};

export default CustomCheckBox;
