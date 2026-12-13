import { useState } from "react";
import Container from "../../common/Container";

const inputStyle = "w-full rounded-[20px] bg-[#F0F0F0] px-5 py-3.5 text-sm text-black";

const ContactUs = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-lg">
        <h1 className="text-center text-4xl font-extrabold uppercase text-black">Contact Us</h1>
        {sent ? (
          <p className="mt-8 text-center">Thanks! This is a demo, so your message was not actually sent.</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <input required placeholder="Your name" aria-label="Your name" className={inputStyle} />
            <input required type="email" placeholder="Your email" aria-label="Your email" className={inputStyle} />
            <textarea required rows={5} placeholder="Your message" aria-label="Your message" className={inputStyle} />
            <button type="submit" className="cursor-pointer rounded-full bg-black py-4 font-semibold text-white">Send Message</button>
          </form>
        )}
      </div>
    </Container>
  );
};

export default ContactUs;
