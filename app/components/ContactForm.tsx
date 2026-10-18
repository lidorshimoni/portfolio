"use client";
import React, { useState } from "react";
import { SITE } from "../data/site";

// Contact form backed by Formspree (static-export friendly: no server code).
// To activate: create a free form at https://formspree.io, then set
// NEXT_PUBLIC_FORMSPREE_FORM_ID=<form-id> in the build environment.
// Until then the form falls back to opening the visitor's mail client.
const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
const ENDPOINT = FORM_ID ? `https://formspree.io/f/${FORM_ID}` : null;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!ENDPOINT) {
      const subject = encodeURIComponent(`Site contact: ${data.get("name") || ""}`);
      const body = encodeURIComponent(`${data.get("message") || ""}\n\n- ${data.get("name") || ""} (${data.get("email") || ""})`);
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-[10px] tracking-widest uppercase text-white/50">NAME</span>
          <input
            type="text"
            name="name"
            required
            className="bg-black border border-white/20 px-3 py-2.5 text-sm text-white placeholder-white/25 focus:border-white outline-none transition-colors"
            placeholder="YOUR_NAME"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-[10px] tracking-widest uppercase text-white/50">EMAIL</span>
          <input
            type="email"
            name="email"
            required
            className="bg-black border border-white/20 px-3 py-2.5 text-sm text-white placeholder-white/25 focus:border-white outline-none transition-colors"
            placeholder="YOU@DOMAIN.COM"
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="text-[10px] tracking-widest uppercase text-white/50">MESSAGE</span>
        <textarea
          name="message"
          required
          rows={5}
          className="bg-black border border-white/20 px-3 py-2.5 text-sm text-white placeholder-white/25 focus:border-white outline-none transition-colors resize-y"
          placeholder="TRANSMISSION_BODY"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="px-6 py-3 border border-white bg-white text-black text-[10px] tracking-widest uppercase font-bold hover:bg-neutral-200 transition-colors disabled:opacity-50"
        >
          {status === "sending" ? "TRANSMITTING..." : "SEND_MESSAGE →"}
        </button>
        {status === "sent" && (
          <span className="text-[10px] tracking-widest uppercase text-emerald-400">MESSAGE_RECEIVED // TALK_SOON</span>
        )}
        {status === "error" && (
          <span className="text-[10px] tracking-widest uppercase text-red-400">
            SEND_FAILED // TRY <a className="underline" href={`mailto:${SITE.email}`}>EMAIL</a> OR WHATSAPP
          </span>
        )}
      </div>
    </form>
  );
}
