import { Link } from "react-router-dom";

const SectionHeading = ({ title, link }: { title: string; link?: string }) => (
  <div className="mb-7 flex w-full items-end justify-between gap-4">
    <h2 className="stitch text-2xl font-extrabold md:text-4xl">{title}</h2>
    {link && <Link to={link} className="shrink-0 text-sm font-semibold underline underline-offset-4">View all</Link>}
  </div>
);

export default SectionHeading;
