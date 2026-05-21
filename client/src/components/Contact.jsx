import { useState } from "react";
import { Send } from "lucide-react";
import { api } from "../lib/api";

const initialForm = {
  name: "",
  email: "",
  message: ""
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      await api.sendMessage(form);
      setForm(initialForm);
      setStatus({ type: "success", message: "Message sent successfully. I will get back to you soon." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Unable to send message right now." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container-shell">
        <div className="grid gap-10 rounded-[2rem] border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950 md:grid-cols-2 md:p-10">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-neutral-950 dark:text-white md:text-5xl">
              Let’s build something useful.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-neutral-500 dark:text-neutral-400">
              Send a quick message for software development, MERN stack, GenAI, AI/ML, or project collaboration work.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your name"
              className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:focus:border-white"
            />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Email address"
              className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:focus:border-white"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Tell me about your project..."
              className="w-full resize-none rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:focus:border-white"
            />

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-neutral-950 px-5 py-3 text-sm font-medium text-white transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-neutral-950"
            >
              <Send size={16} />
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status.message && (
              <p className={`text-sm ${status.type === "success" ? "text-green-600" : "text-red-600"}`}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
