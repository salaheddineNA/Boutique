import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, ShoppingCart, Package, CreditCard, Shield, AlertCircle } from 'lucide-react'

export default function TermsPage() {
  const lastUpdated = "1er Janvier 2024"

  const sections = [
    {
      icon: FileText,
      title: "1. Acceptation des Conditions",
      content: [
        "L'accès et l'utilisation de notre site sont soumis aux présentes conditions générales",
        "En utilisant notre site, vous acceptez sans réserve ces conditions",
        "Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre site",
        "Nous nous réservons le droit de modifier ces conditions à tout moment",
        "Les modifications prendront effet dès leur publication sur le site"
      ]
    },
    {
      icon: ShoppingCart,
      title: "2. Produits et Services",
      content: [
        "Nous nous efforçons de fournir des descriptions de produits précises",
        "Les couleurs des produits peuvent varier légèrement selon votre écran",
        "Nous nous réservons le droit de modifier les produits sans préavis",
        "La disponibilité des produits n'est pas garantie",
        "Les prix sont indiqués en euros et incluent la TVA applicable",
        "Les offres promotionnelles sont soumises aux conditions spécifiques indiquées"
      ]
    },
    {
      icon: Package,
      title: "3. Commandes et Livraison",
      content: [
        "Toute commande constitue une offre d'achat ferme",
        "Nous confirmons votre commande par email après validation",
        "Les délais de livraison sont estimés et peuvent varier",
        "La livraison est effectuée à l'adresse que vous avez indiquée",
        "Vous devez vérifier l'état des produits à la réception",
        "En cas de dommage lors de la livraison, contactez-nous dans les 24h"
      ]
    },
    {
      icon: CreditCard,
      title: "4. Prix et Paiement",
      content: [
        "Les prix sont applicables au moment de la commande",
        "Nous acceptons les cartes bancaires, PayPal et le paiement à la livraison",
        "Le paiement doit être effectué au moment de la commande",
        "Toutes les transactions sont sécurisées et cryptées",
        "En cas d'erreur de prix, nous vous en informerons avant traitement",
        "Les frais de livraison sont indiqués avant validation de la commande"
      ]
    },
    {
      icon: Shield,
      title: "5. Droit de Rétractation et Retours",
      content: [
        "Vous disposez d'un délai de 30 jours pour retourner un produit",
        "Les produits doivent être retournés neufs, non utilisés et dans leur emballage d'origine",
        "Les frais de retour sont à notre charge pour les retours sous 30 jours",
        "Le remboursement sera effectué dans les 14 jours suivant réception du retour",
        "Certains produits personnalisés ne peuvent pas être retournés",
        "Les produits endommagés ou incomplets ne seront pas remboursés"
      ]
    },
    {
      icon: AlertCircle,
      title: "6. Propriété Intellectuelle",
      content: [
        "Tous les éléments de notre site sont protégés par le droit d'auteur",
        "La reproduction totale ou partielle est strictement interdite",
        "Les marques et logos sont la propriété de leurs détenteurs respectifs",
        "Toute utilisation non autorisée pourra faire l'objet de poursuites",
        "Le contenu client reste la propriété du client",
        "Nous accordons une licence d'utilisation limitée pour nos services"
      ]
    }
  ]

  const additionalSections = [
    {
      title: "7. Responsabilité",
      content: [
        "Notre responsabilité est limitée aux dommages directs prévisibles",
        "Nous ne sommes pas responsables des dommages indirects ou imprévisibles",
        "Nous ne garantissons pas la disponibilité continue du site",
        "Les liens externes ne relèvent pas de notre responsabilité",
        "Les utilisateurs sont responsables de la sécurité de leurs identifiants",
        "Nous ne sommes pas responsables des retards de livraison des transporteurs"
      ]
    },
    {
      title: "8. Protection des Données",
      content: [
        "Nous collectons et traitons vos données conformément au RGPD",
        "Vos données sont utilisées pour traiter vos commandes et améliorer nos services",
        "Nous ne partageons pas vos données avec des tiers sans votre consentement",
        "Vous disposez d'un droit d'accès, de modification et de suppression",
        "Nos mesures de sécurité garantissent la protection de vos informations",
        "Pour plus d'informations, consultez notre politique de confidentialité"
      ]
    },
    {
      title: "9. Litiges et Droit Applicable",
      content: [
        "Les présentes conditions sont régies par le droit français",
        "Tout litige sera soumis à la compétence des tribunaux français",
        "Nous privilégions une résolution amiable des conflits",
        "En cas de litige, contactez d'abord notre service client",
        "Le médiateur de la consommation peut être saisi si nécessaire",
        "Les clauses jugées nulles n'affectent pas la validité des autres conditions"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Conditions Générales de Vente</h1>
            <p className="text-xl text-gray-600 mb-4">
              Lisez attentivement nos conditions générales avant d'utiliser notre site 
              et de passer commande.
            </p>
            <Badge variant="secondary" className="text-sm">
              Dernière mise à jour : {lastUpdated}
            </Badge>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Préambule</CardTitle>
                <CardDescription>
                  Les présentes conditions générales de vente (CGV) régissent les relations 
                  contractuelles entre [Nom de votre boutique] et ses clients.
                </CardDescription>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  Bienvenue sur [Nom de votre boutique]. Ces conditions générales définissent 
                  les règles d'utilisation de notre site et les modalités de vente de nos produits. 
                  En passant commande sur notre site, vous reconnaissez avoir lu, compris et accepté 
                  ces conditions sans réserve.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Nous nous réservons le droit de modifier ces conditions à tout moment. 
                  Les modifications prendront effet dès leur publication sur notre site.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Sections */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {sections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <section.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {additionalSections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Informations Légales</CardTitle>
                <CardDescription>
                  Coordonnées et informations légales de notre entreprise.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Dénomination sociale</h4>
                    <p className="text-gray-600">[Nom de l'entreprise]</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Forme juridique</h4>
                    <p className="text-gray-600">SAS (Société par Actions Simplifiée)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Capital social</h4>
                    <p className="text-gray-600">10 000 €</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">SIRET</h4>
                    <p className="text-gray-600">123 456 789 00012</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Adresse du siège</h4>
                    <p className="text-gray-600">
                      123 Rue du Commerce<br />
                      75001 Paris, France
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Contact</h4>
                    <p className="text-gray-600">
                      Email : contact@boutique.com<br />
                      Téléphone : +33 1 23 45 67 89
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-semibold mb-2">Directeur de la publication</h4>
                  <p className="text-gray-600">Jean Dupont</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-8 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-600">
            <p>
              Pour toute question concernant ces conditions générales, 
              n'hésitez pas à contacter notre service client.
            </p>
            <p className="mt-2 text-sm">
              Version en vigueur depuis le {lastUpdated}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
