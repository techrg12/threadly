import type { InputProps } from "../types/Common";

const CustomInput = (props: InputProps) => {
  const { name, type, className, onChange, placeholder, hasPreIcon, value, error } = props;
  return (
    <div className="inputfield relative">
      {hasPreIcon && (
        <span className="pre-icon absolute top-1/2 -translate-y-1/2 left-3 text-(--text) pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
        </span>
      )}
      <input
        name={name}
        type={type}
        className={
          className
            ? className
            : "border border-(--border) rounded-md px-3 py-2 w-full text-(--text) focus:outline-none focus:ring-2 focus:ring-(--accent) focus:border-(--accent)"
        }
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default CustomInput;
