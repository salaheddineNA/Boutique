import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, Eye, Database, UserCheck, Lock, Globe } from 'lucide-react'

export default function PrivacyPolicyPage() {
  const lastUpdated = "1er Janvier 2024"

  const sections = [
    {
      icon: Eye,
      title: "1. Informations Collectées",
      content: [
        "Informations personnelles : nom, prénom, adresse email, numéro de téléphone",
        "Adresse de livraison et de facturation",
        "Informations de paiement (traitées par nos partenaires sécurisés)",
        "Historique des commandes et préférences d'achat",
        "Données de navigation et cookies (avec votre consentement)",
        "Adresse IP et informations de connexion"
      ]
    },
    {
      icon: Database,
      title: "2. Utilisation des Données",
      content: [
        "Traitement et expédition de vos commandes",
        "Communication concernant votre commande et service client",
        "Personnalisation de votre expérience sur notre site",
        "Amélioration de nos produits et services",
        "Envoi d'offres promotionnelles (avec votre consentement)",
        "Analyse des tendances et comportements d'achat"
      ]
    },
    {
      icon: UserCheck,
      title: "3. Partage des Données",
      content: [
        "Nous ne vendons pas vos données personnelles à des tiers",
        "Partage avec les transporteurs pour la livraison des commandes",
        "Partage avec les prestataires de paiement sécurisés",
        "Communication avec les autorités légales si requis par la loi",
        "Sous-traitants pour l'hébergement et l'analyse de données"
      ]
    },
    {
      icon: Lock,
      title: "4. Sécurité des Données",
      content: [
        "Chiffrement SSL/TLS pour toutes les transactions",
        "Serveurs sécurisés avec pare-feu et monitoring 24/7",
        "Accès limité aux données personnelles autorisées uniquement",
        "Sauvegardes régulières et plans de récupération",
        "Conformité RGPD et régulations européennes",
        "Audits de sécurité réguliers"
      ]
    },
    {
      icon: Globe,
      title: "5. Cookies et Tracking",
      content: [
        "Cookies essentiels pour le fonctionnement du site",
        "Cookies de performance et d'analyse (optionnels)",
        "Cookies de personnalisation (optionnels)",
        "Cookies publicitaires (avec consentement)",
        "Gestion des préférences via notre panneau de configuration",
        "Possibilité de refuser les cookies non essentiels"
      ]
    },
    {
      icon: Shield,
      title: "6. Vos Droits",
      content: [
        "Droit d'accès à vos données personnelles",
        "Droit de rectification des informations inexactes",
        "Droit à l'oubli (suppression des données)",
        "Droit à la portabilité des données",
        "Droit d'opposition au traitement",
        "Droit de retirer votre consentement à tout moment"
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
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Politique de Confidentialité</h1>
            <p className="text-xl text-gray-600 mb-4">
              Votre confidentialité est notre priorité. Découvrez comment nous protégeons 
              et utilisons vos données personnelles.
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
                <CardTitle>Notre Engagement</CardTitle>
                <CardDescription>
                  Chez [Nom de votre boutique], nous nous engageons à protéger votre vie privée 
                  et à assurer la sécurité de vos données personnelles.
                </CardDescription>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  Cette politique de confidentialité explique quelles informations nous collectons, 
                  comment nous les utilisons, avec qui nous les partageons, et comment nous les protégeons. 
                  En utilisant notre site, vous acceptez les pratiques décrites dans cette politique.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Nous sommes conformes au RGPD (Règlement Général sur la Protection des Données) 
                  et aux autres régulations applicables en matière de protection des données personnelles.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Policy Sections */}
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

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Contactez-nous</CardTitle>
                <CardDescription>
                  Pour toute question concernant notre politique de confidentialité ou l'exercice 
                  de vos droits, n'hésitez pas à nous contacter.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Email de contact</h4>
                    <p className="text-gray-600">privacy@boutique.com</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Délégué à la protection des données</h4>
                    <p className="text-gray-600">dpo@boutique.com</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Adresse postale</h4>
                    <p className="text-gray-600">
                      123 Rue du Commerce<br />
                      75001 Paris, France
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Téléphone</h4>
                    <p className="text-gray-600">+33 1 23 45 67 89</p>
                  </div>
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
              Cette politique peut être mise à jour périodiquement. Nous vous informerons 
              de tout changement important par email ou via notre site.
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
