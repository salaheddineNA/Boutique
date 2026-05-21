import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="text-primary-foreground" style={{ background: "var(--gradient-cta)" }}>
      <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <h3 className="text-2xl font-extrabold">ShoeStore</h3>
          <p className="mt-3 text-sm opacity-90">
            Votre boutique de chaussures en ligne avec paiement à la livraison. Découvrez notre collection de chaussures de qualité.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Twitter, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="rounded-full bg-white/15 p-2 transition-colors hover:bg-white/25" aria-label="social">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-base font-semibold">Liens rapides</h4>
          <ul className="mt-4 space-y-2 text-sm opacity-90">
            <li><Link to="/" className="hover:underline">Accueil</Link></li>
            <li><Link to="/produits" className="hover:underline">Produits</Link></li>
            <li><Link to="/promotions" className="hover:underline">Promotions</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm opacity-90">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> contact@shoestore.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +33 1 23 45 67 89</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Paris, France</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20">
        <p className="container mx-auto px-4 py-5 text-center text-xs opacity-90">
          © 2026 ShoeStore. Tous droits réservés. | Mentions légales | Politique de confidentialité
        </p>
      </div>
    </footer>
  );
}
