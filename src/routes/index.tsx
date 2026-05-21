import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, Truck, ShieldCheck, Star, ArrowRight } from "lucide-react";
import heroShoe from "@/assets/hero-shoe.jpg";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShoeStore — Chaussures Premium en ligne" },
      { name: "description", content: "Boutique de chaussures premium : running, basketball, lifestyle. Livraison gratuite dès 100€, paiement à la livraison." },
      { property: "og:title", content: "ShoeStore — Chaussures Premium" },
      { property: "og:description", content: "Découvrez notre collection exclusive de chaussures de qualité supérieure." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = products.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroShoe} alt="Chaussure premium" width={1920} height={1024} className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
        <div className="container relative mx-auto px-4 py-24 md:py-36">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            <Star className="h-3.5 w-3.5 fill-current" /> Collection 2026 · Jusqu'à -60%
          </span>
          <h1 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[1.05] text-white md:text-7xl">
            Chaussures
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}>Premium</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Découvrez notre collection exclusive de chaussures de qualité supérieure. Conçues pour le confort, le style et la performance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/produits" className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elegant)" }}>
              <ShoppingBag className="h-4 w-4" /> Voir les produits
            </Link>
            <Link to="/promotions" className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20">
              Promotions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 text-white">
            <Stat label="Avis clients" value="4.9/5" icon={<Star className="h-5 w-5 fill-current" />} />
            <Stat label="Livraison" value="Express 48h" icon={<Truck className="h-5 w-5" />} />
            <Stat label="Satisfait" value="10 000+ clients" icon={<ShieldCheck className="h-5 w-5" />} />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-b border-border bg-muted/40 py-12">
        <div className="container mx-auto grid gap-8 px-4 md:grid-cols-3">
          {[
            { icon: Truck, title: "Livraison Gratuite", desc: "À partir de 100€ d'achat" },
            { icon: ShieldCheck, title: "Qualité Garantie", desc: "Produits sélectionnés" },
            { icon: ShoppingBag, title: "Paiement Sécurisé", desc: "Paiement à la livraison" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-4 rounded-xl bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="rounded-full bg-primary/10 p-3 text-primary"><f.icon className="h-6 w-6" /></div>
              <div>
                <h3 className="font-bold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">Nos coups de cœur</h2>
            <p className="mt-2 text-muted-foreground">Une sélection des modèles les plus appréciés</p>
          </div>
          <Link to="/produits" className="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline md:inline-flex">
            Tout voir <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="py-16 text-primary-foreground" style={{ background: "var(--gradient-cta)" }}>
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-xs font-bold uppercase tracking-wider">Offre limitée</span>
          <h2 className="mt-5 text-4xl font-extrabold md:text-5xl">Soldes Exceptionnelles</h2>
          <p className="mt-3 text-2xl font-bold text-white">Jusqu'à -60% sur toute la collection</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm opacity-90">
            Profitez des meilleures réductions de l'année sur les plus grandes marques de chaussures. Stock limité, premier arrivé premier servi !
          </p>
          <Link to="/promotions" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-bold text-primary transition-transform hover:scale-105">
            Profiter des soldes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-center text-3xl font-extrabold text-foreground md:text-4xl">Témoignages Clients</h2>
        <p className="mt-2 text-center text-muted-foreground">Découvrez ce que nos clients pensent de nos produits phares</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { name: "Marie Dubois", text: "Les Nike Air Max 270 sont incroyables ! Le confort est exceptionnel, parfait pour mes courses quotidiennes. La qualité est vraiment au rendez-vous." },
            { name: "Thomas Martin", text: "J'ai reçu mes chaussures depuis 2 mois et je suis toujours autant satisfait. L'envoi a été rapide et les chaussures sont conformes à la description." },
            { name: "Lucas Bernard", text: "Les Jordan 1 Retro sont une véritable œuvre d'art. Le design et le confort sont au top, je recommande vivement cette boutique !" },
          ].map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full text-base font-bold text-primary-foreground" style={{ background: "var(--gradient-primary)" }}>
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-foreground">{t.name}</p>
                  <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-full bg-white/15 p-2 backdrop-blur-sm">{icon}</div>
      <div>
        <p className="text-lg font-bold leading-tight">{value}</p>
        <p className="text-xs opacity-80">{label}</p>
      </div>
    </div>
  );
}
