import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1" style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-destructive px-3 py-1 text-xs font-bold text-destructive-foreground">
            -{discount}%
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{product.brand}</p>
        <h3 className="mt-1 text-base font-bold text-foreground">{product.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{product.category} · Tailles {product.sizes[0]}–{product.sizes[product.sizes.length-1]}</p>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-extrabold text-foreground">€{product.price.toFixed(2)}</span>
          {product.oldPrice && <span className="text-sm text-muted-foreground line-through">€{product.oldPrice.toFixed(2)}</span>}
        </div>
        <button className="mt-4 w-full rounded-lg py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90" style={{ background: "var(--gradient-primary)" }}>
          Voir les détails
        </button>
      </div>
    </article>
  );
}
