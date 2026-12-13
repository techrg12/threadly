import { Link } from "react-router-dom";

const Breadcrumbs = ({ current }: { current: string }) => (
  <nav className="mb-4 flex gap-2 text-sm font-medium text-neutral-500">
    <Link to="/" className="transition-colors hover:text-black">Home</Link>
    <span>/</span>
    <span className="font-semibold text-black">{current}</span>
  </nav>
);

export default Breadcrumbs;
