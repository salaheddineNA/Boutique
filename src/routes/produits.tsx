import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/produits")({
  head: () => ({
    meta: [
      { title: "Tous les produits — ShoeStore" },
      { name: "description", content: "Parcourez notre catalogue complet de chaussures : running, basketball, lifestyle. Filtrez par marque, taille et couleur." },
      { property: "og:title", content: "Catalogue chaussures — ShoeStore" },
      { property: "og:description", content: "Parcourez notre catalogue complet de chaussures premium." },
    ],
  }),
  component: ProductsPage,
});

const brands = ["Nike", "Adidas", "ASICS", "Converse", "Reebok"];

function ProductsPage() {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState<string>("");
  const [sort, setSort] = useState("featured");

  const list = useMemo(() => {
    let r = products.filter((p) =>
      p.name.toLowerCase().includes(q.toLowerCase()) &&
      (brand ? p.brand === brand : true)
    );
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [q, brand, sort]);

  return (
    <div className="bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold text-foreground">Tous les produits</h1>
          <p className="mt-2 text-muted-foreground">{list.length} résultats · Notre collection complète</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Filters */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
            <h2 className="text-lg font-bold text-foreground">Filtres</h2>
            <div className="mt-5">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Recherche</label>
              <div className="mt-2 flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher..." className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
            <div className="mt-5">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Marque</label>
              <div className="mt-2 space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" name="brand" checked={brand === ""} onChange={() => setBrand("")} className="accent-primary" />
                  Toutes
                </label>
                {brands.map((b) => (
                  <label key={b} className="flex items-center gap-2 text-sm">
                    <input type="radio" name="brand" checked={brand === b} onChange={() => setBrand(b)} className="accent-primary" />
                    {b}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div>
            <div className="mb-6 flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3" style={{ boxShadow: "var(--shadow-card)" }}>
              <span className="text-sm font-medium text-foreground">{list.length} produits</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-md border border-input bg-background px-3 py-1.5 text-sm">
                <option value="featured">Recommandé</option>
                <option value="low">Prix croissant</option>
                <option value="high">Prix décroissant</option>
              </select>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
            {list.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border bg-card py-20 text-center text-muted-foreground">
                Aucun produit ne correspond à votre recherche.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
