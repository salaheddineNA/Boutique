import { createFileRoute } from "@tanstack/react-router";
import { Flame, Percent, Tag } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/promotions")({
  head: () => ({
    meta: [
      { title: "Promotions Exclusives — ShoeStore" },
      { name: "description", content: "Découvrez nos meilleures offres et réductions exceptionnelles sur les chaussures premium. Jusqu'à -60%." },
      { property: "og:title", content: "Promotions — ShoeStore" },
      { property: "og:description", content: "Profitez de réductions exclusives jusqu'à -60% sur notre collection." },
    ],
  }),
  component: PromotionsPage,
});

function PromotionsPage() {
  const promos = products.filter((p) => p.oldPrice);
  const avg = promos.length
    ? Math.round(promos.reduce((s, p) => s + (1 - p.price / (p.oldPrice ?? 1)) * 100, 0) / promos.length)
    : 0;
  const best = promos.length
    ? Math.max(...promos.map((p) => Math.round((1 - p.price / (p.oldPrice ?? 1)) * 100)))
    : 0;

  return (
    <>
      <section className="relative py-20 text-primary-foreground" style={{ background: "var(--gradient-cta)" }}>
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <Flame className="h-7 w-7" />
          </div>
          <h1 className="mt-5 text-5xl font-extrabold md:text-6xl">Promotions Exclusives</h1>
          <p className="mt-4 text-lg opacity-95">Découvrez nos meilleures offres et réductions exceptionnelles</p>
        </div>
      </section>

      <section className="container mx-auto -mt-10 px-4">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { label: "Produits en promotion", value: promos.length, color: "text-primary" },
            { label: "Remise moyenne", value: `${avg}%`, color: "text-emerald-600" },
            { label: "Meilleure remise", value: `${best}%`, color: "text-violet-600" },
            { label: "Total produits", value: products.length, color: "text-blue-600" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-6 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
              <p className={`text-4xl font-extrabold ${s.color}`}>{s.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="mb-8 flex items-center gap-3">
          <Tag className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-extrabold text-foreground">Articles en promotion</h2>
        </div>
        {promos.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {promos.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card py-20 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
            <Percent className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-4 text-lg font-semibold text-foreground">Aucune promotion disponible</p>
            <p className="mt-1 text-sm text-muted-foreground">Revenez bientôt pour découvrir nos nouvelles offres !</p>
          </div>
        )}
      </section>
    </>
  );
}
