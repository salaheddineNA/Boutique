import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ShoeStore" },
      { name: "description", content: "Contactez l'équipe ShoeStore. Nous répondons à toutes vos questions sur nos chaussures, livraisons et commandes." },
      { property: "og:title", content: "Contact — ShoeStore" },
      { property: "og:description", content: "Une question ? Notre équipe est à votre écoute." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-foreground md:text-5xl">Contactez-nous</h1>
        <p className="mt-3 text-muted-foreground">Une question, un conseil ou une demande spéciale ? Notre équipe est à votre écoute.</p>
      </header>

      <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {[
            { icon: Mail, title: "Email", value: "contact@shoestore.com" },
            { icon: Phone, title: "Téléphone", value: "+33 1 23 45 67 89" },
            { icon: MapPin, title: "Adresse", value: "12 rue de la Mode, 75002 Paris" },
          ].map((c) => (
            <div key={c.title} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="rounded-full p-3 text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-foreground">{c.title}</p>
                <p className="text-sm text-muted-foreground">{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-2xl border border-border bg-card p-7"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nom" name="name" />
            <Field label="Email" name="email" type="email" />
          </div>
          <div className="mt-4">
            <Field label="Sujet" name="subject" />
          </div>
          <div className="mt-4">
            <label className="text-sm font-semibold text-foreground">Message</label>
            <textarea required rows={5} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
          </div>
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01]" style={{ background: "var(--gradient-primary)" }}>
            <Send className="h-4 w-4" /> Envoyer le message
          </button>
          {sent && <p className="mt-3 text-center text-sm font-medium text-emerald-600">Merci ! Nous vous répondrons rapidement.</p>}
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="text-sm font-semibold text-foreground">{label}</label>
      <input required name={name} type={type} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
    </div>
  );
}
