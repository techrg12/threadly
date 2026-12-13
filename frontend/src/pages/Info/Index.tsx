import { useLocation } from "react-router-dom";
import Container from "../../common/Container";

// One component for all the simple text pages
const PAGES: Record<string, { title: string; text: string }> = {
  "/about": { title: "About", text: "Threadly is a portfolio project: a clothing store front-end built with React, TypeScript, Tailwind CSS and Zustand." },
  "/delivery-details": { title: "Delivery Details", text: "Delivery costs $15 and is free on orders of $200 or more. This is a demo, so nothing is actually shipped." },
  "/terms": { title: "Terms & Conditions", text: "This is a demo store. No real products are sold and no payments are taken." },
  "/privacy": { title: "Privacy Policy", text: "Your cart, login name, email and orders are saved only in your own browser. Nothing is sent to a server." },
};

const Info = () => {
  const { pathname } = useLocation();
  const page = PAGES[pathname];

  return (
    <Container className="min-h-[350px] py-16 text-center">
      <h1 className="text-4xl font-extrabold text-black">{page.title}</h1>
      <p className="mx-auto mt-4 max-w-xl text-neutral-500">{page.text}</p>
    </Container>
  );
};

export default Info;
