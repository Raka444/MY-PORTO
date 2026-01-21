"use client";

import { Mail, MapPin, Phone, Github, Linkedin, Instagram, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="container-max">
        <div className="grid gap-7 lg:grid-cols-[1.05fr_.95fr]">
          {/* FORM */}
          <div className="card p-7">
            <h3 className="text-2xl font-extrabold">Send Me a Message</h3>

            <div className="mt-6 space-y-5">
              <Field label="Your Name" placeholder="John Doe" />
              <Field label="Email Address" placeholder="john@example.com" />
              <Field label="Subject" placeholder="Project Inquiry" />
              <Field label="Message" placeholder="Tell me about your project..." textarea />
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-[rgb(var(--p1))] to-[rgb(var(--p2))] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(91,95,230,.22)] transition hover:-translate-y-0.5"
            >
              Send Message
            </button>
          </div>

          {/* INFO */}
          <div className="flex flex-col gap-5">
            <InfoCard
              icon={<Mail className="h-5 w-5" />}
              title="Email"
              lines={["yourname@email.com", "student@university.ac.id"]}
              bg="bg-violet-500/15"
              color="text-violet-700"
            />
            <InfoCard
              icon={<Phone className="h-5 w-5" />}
              title="Phone"
              lines={["+62 812 3456 7890", "Available Mon-Fri, 9AM-5PM"]}
              bg="bg-violet-500/15"
              color="text-violet-700"
            />
            <InfoCard
              icon={<MapPin className="h-5 w-5" />}
              title="Location"
              lines={["Jakarta, Indonesia", "Open to remote opportunities"]}
              bg="bg-emerald-500/15"
              color="text-emerald-700"
            />

            {/* FOLLOW ME (ungu seperti screenshot terakhir) */}
            <div className="rounded-2xl bg-gradient-to-r from-[rgb(var(--p1))] to-[rgb(var(--p2))] p-7 text-white shadow-[0_18px_40px_rgba(91,95,230,.25)]">
              <h4 className="text-2xl font-extrabold">Follow Me</h4>
              <p className="mt-2 text-white/90">Stay connected on social media</p>

              <div className="mt-5 flex gap-4">
                <FollowBtn icon={<Github className="h-5 w-5" />} />
                <FollowBtn icon={<Linkedin className="h-5 w-5" />} />
                <FollowBtn icon={<Instagram className="h-5 w-5" />} />
                <FollowBtn icon={<Twitter className="h-5 w-5" />} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  textarea,
}: {
  label: string;
  placeholder: string;
  textarea?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-900">{label}</label>
      {textarea ? (
        <textarea
          placeholder={placeholder}
          className="mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/10 min-h-[160px]"
        />
      ) : (
        <input
          placeholder={placeholder}
          className="mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/10"
        />
      )}
    </div>
  );
}

function InfoCard({
  icon,
  title,
  lines,
  bg,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  lines: string[];
  bg: string;
  color: string;
}) {
  return (
    <div className="card flex items-start gap-4 p-6">
      <div className={`grid h-14 w-14 place-items-center rounded-2xl border border-black/5 ${bg} ${color}`}>
        {icon}
      </div>
      <div>
        <div className="text-lg font-extrabold">{title}</div>
        <div className="mt-2 space-y-1 text-sm leading-6 text-slate-600">
          {lines.map((x) => (
            <div key={x}>{x}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FollowBtn({ icon }: { icon: React.ReactNode }) {
  return (
    <a
      href="#"
      className="grid h-12 w-12 place-items-center rounded-xl border border-white/20 bg-white/15 transition hover:-translate-y-0.5 hover:bg-white/20"
      aria-label="social"
    >
      {icon}
    </a>
  );
}
