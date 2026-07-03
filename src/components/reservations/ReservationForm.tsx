"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Calendar, Clock, Users } from "lucide-react";

const guestOptions = ["1", "2", "3", "4", "5", "6", "7+"];
const timeOptions = ["5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"];

export function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    requests: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center py-16 max-w-lg mx-auto"
      >
        <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center mx-auto mb-8">
          <Check className="text-gold" size={26} />
        </div>
        <h3 className="text-display-md mb-4">Request received</h3>
        <p className="text-muted leading-relaxed mb-2">
          A table for {form.guests} on {form.date || "your selected date"} at{" "}
          {form.time || "your selected time"} is being confirmed.
        </p>
        <p className="text-muted leading-relaxed mb-10">
          We&apos;ll email {form.email || "you"} within two hours to confirm.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn-ghost"
        >
          Make Another Request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
      <div className="md:col-span-1">
        <label htmlFor="name" className="eyebrow block mb-3">
          Full Name
        </label>
        <input
          id="name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Jordan Ellis"
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream placeholder:text-muted/50 focus:border-gold outline-none transition-colors"
        />
      </div>

      <div className="md:col-span-1">
        <label htmlFor="email" className="eyebrow block mb-3">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="jordan@email.com"
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream placeholder:text-muted/50 focus:border-gold outline-none transition-colors"
        />
      </div>

      <div className="md:col-span-1">
        <label htmlFor="date" className="eyebrow flex items-center gap-2 mb-3">
          <Calendar size={13} /> Date
        </label>
        <input
          id="date"
          type="date"
          required
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream focus:border-gold outline-none transition-colors [color-scheme:dark]"
        />
      </div>

      <div className="md:col-span-1">
        <label htmlFor="time" className="eyebrow flex items-center gap-2 mb-3">
          <Clock size={13} /> Time
        </label>
        <select
          id="time"
          required
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream focus:border-gold outline-none transition-colors"
        >
          <option value="" disabled className="bg-ink">
            Select a time
          </option>
          {timeOptions.map((t) => (
            <option key={t} value={t} className="bg-ink">
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-2">
        <label className="eyebrow flex items-center gap-2 mb-4">
          <Users size={13} /> Guests
        </label>
        <div className="flex flex-wrap gap-3">
          {guestOptions.map((g) => (
            <button
              type="button"
              key={g}
              onClick={() => setForm({ ...form, guests: g })}
              className={`w-12 h-12 flex items-center justify-center text-sm border transition-colors duration-300 ${
                form.guests === g
                  ? "border-gold text-gold"
                  : "border-cream/20 text-muted hover:border-cream/40 hover:text-cream"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="md:col-span-2">
        <label htmlFor="requests" className="eyebrow block mb-3">
          Special Requests (optional)
        </label>
        <textarea
          id="requests"
          rows={4}
          value={form.requests}
          onChange={(e) => setForm({ ...form, requests: e.target.value })}
          placeholder="Anniversary, dietary needs, seating preference…"
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream placeholder:text-muted/50 focus:border-gold outline-none transition-colors resize-none"
        />
      </div>

      <div className="md:col-span-2 pt-4">
        <button type="submit" className="btn-gold w-full sm:w-auto">
          Request Reservation
        </button>
      </div>
    </form>
  );
}
