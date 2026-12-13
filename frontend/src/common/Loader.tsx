const Loader = ({ label = "Loading..." }: { label?: string }) => (
  <div className="flex h-64 w-full items-center justify-center gap-3">
    <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-black" />
    <span className="font-medium text-neutral-500">{label}</span>
  </div>
);

export default Loader;
