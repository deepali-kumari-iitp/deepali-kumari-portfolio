import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const formRef = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      alert("✅ Message sent successfully!");

      formRef.current.reset();
    } catch (error) {
      console.error(error);

      alert("❌ Failed to send message.");
    }

    setLoading(false);
  };

  return (
    <motion.form
      ref={formRef}
      onSubmit={sendEmail}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="space-y-6 rounded-[34px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-3xl"
    >
      <input
        type="text"
        name="from_name"
        placeholder="Your Name"
        required
        className="w-full rounded-2xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none transition-all duration-300 focus:border-violet-500"
      />

      <input
        type="email"
        name="from_email"
        placeholder="Your Email"
        required
        className="w-full rounded-2xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none transition-all duration-300 focus:border-violet-500"
      />

      <textarea
        rows="6"
        name="message"
        placeholder="Your Message"
        required
        className="w-full rounded-2xl border border-white/10 bg-transparent px-5 py-4 text-white outline-none transition-all duration-300 focus:border-violet-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </motion.form>
  );
};

export default ContactForm;