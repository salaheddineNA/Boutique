'use client'

import { ContactForm } from '@/components/contact-form'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageCircle,
  Package,
  Building,
  Globe,
  ArrowRight,
  Star,
  Shield
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ContactPage() {
  const faqs = [
    {
      question: 'Quels sont les délais de livraison ?',
      answer: 'Les délais de livraison standard sont de 3-5 jours ouvrés. La livraison express est disponible en 24-48h.'
    },
    {
      question: 'Puis-je retourner un produit ?',
      answer: 'Oui, vous disposez de 30 jours pour retourner un produit sous condition qu\'il soit en état neuf et dans son emballage d\'origine.'
    },
    {
      question: 'Comment suivre ma commande ?',
      answer: 'Vous recevrez un email avec un numéro de suivi dès que votre commande sera expédiée. Vous pouvez également suivre votre commande depuis votre compte.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 opacity-10" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-16 top-16 h-56 w-56 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-purple-400/15 blur-3xl" />
          <div className="absolute left-1/2 bottom-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-400/15 blur-3xl" />
        </div>
        <div className="relative z-10 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full border border-blue-200 bg-white/90 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm shadow-slate-900/5 backdrop-blur">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
                  Support disponible 24/7
                </div>
                <h1 className="text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
                  Contactez-nous pour une aide rapide et personnalisée
                </h1>
                <p className="max-w-2xl text-xl leading-8 text-slate-700">
                  Notre équipe est prête à répondre à vos questions sur les commandes, retours, livraison et assistance produit.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-slate-900/5">
                    <div className="flex items-center gap-3">
                      <Mail className="w-6 h-6 text-blue-600" />
                      <span className="text-sm font-semibold text-slate-900">Réponse par email</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">contact@boutique.com</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-lg shadow-slate-900/5">
                    <div className="flex items-center gap-3">
                      <Phone className="w-6 h-6 text-green-600" />
                      <span className="text-sm font-semibold text-slate-900">Assistance téléphonique</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">+33 1 23 45 67 89</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
                <div className="space-y-5">
                  <div className="flex items-center justify-between rounded-3xl bg-blue-50 px-5 py-4">
                    <div>
                      <p className="text-sm text-blue-700 uppercase tracking-[0.18em]">Prise de contact</p>
                      <p className="mt-1 text-lg font-semibold text-slate-900">Support premium</p>
                    </div>
                    <Shield className="w-7 h-7 text-blue-600" />
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm font-medium text-slate-900">Livraison express</p>
                      <p className="text-sm text-slate-600">3-5 jours ouvrés ou 24-48h en express</p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm font-medium text-slate-900">Assistance sécurisée</p>
                      <p className="text-sm text-slate-600">Protégez vos données avec un support chiffré</p>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-indigo-600" />
                      <p className="text-sm font-medium text-slate-900">123 Rue du Commerce · 75001 Paris</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Contact Info */}
      <section className="py-20 bg-white">
        <div className="w-4/5 mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Informations de contact</h2>
            <p className="text-gray-600 mb-8">Plusieurs moyens pour nous joindre</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-700 font-medium mb-1">contact@boutique.com</p>
                <p className="text-sm text-blue-600">Réponse sous 24h</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Téléphone</h3>
                <p className="text-gray-700 font-medium mb-1">+33 1 23 45 67 89</p>
                <p className="text-sm text-green-600">Lun-Ven: 9h-18h</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Adresse</h3>
                <p className="text-gray-700 font-medium mb-1">123 Rue du Commerce</p>
                <p className="text-gray-600">75001 Paris, France</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-orange-100">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Horaires</h3>
                <p className="text-gray-700 font-medium mb-1">Lun-Ven: 9h-18h</p>
                <p className="text-gray-600">Sam: 10h-16h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & FAQ */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="w-4/5 mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Contact Form */}
            <div id="contact-form">
              <ContactForm className="shadow-2xl border-0 hover:shadow-3xl transition-all duration-500" />
            </div>

            {/* FAQ + Quick Links */}
            <div className="space-y-8">
              <Card id="faq" className="overflow-hidden">
                <CardHeader className="rounded-t-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                  <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                    <MessageCircle className="w-5 h-5" />
                    Questions fréquemment posées
                  </CardTitle>
                  <CardDescription className="text-blue-100">
                    Retrouvez rapidement des réponses aux préoccupations les plus courantes.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 bg-white p-6">
                  {faqs.map((faq, index) => (
                    <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                      <h4 className="font-semibold text-slate-900">{faq.question}</h4>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-10">
            <Card className="overflow-hidden rounded-[2rem] bg-white/90 shadow-2xl border-0 hover:shadow-3xl transition-all duration-500">
              <CardHeader className="rounded-t-[2rem] bg-gradient-to-r from-orange-500 to-fuchsia-500 text-white">
                <CardTitle className="flex items-center gap-3 text-xl font-semibold">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/15 text-white shadow-lg">
                    <Globe className="w-6 h-6" />
                  </div>
                  Liens rapides
                </CardTitle>
                <CardDescription className="text-orange-100">
                  Accédez aux pages clés en un clic.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <a href="/products" className="group rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-600 text-white">
                        <Package className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Tous les produits</p>
                        <p className="text-sm text-slate-500">Parcourez notre catalogue complet.</p>
                      </div>
                    </div>
                  </a>

                  <a href="/categories" className="group rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:bg-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-green-600 text-white">
                        <Building className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Catégories</p>
                        <p className="text-sm text-slate-500">Trouvez rapidement ce que vous cherchez.</p>
                      </div>
                    </div>
                  </a>

                  <a href="/search" className="group rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:bg-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-purple-600 text-white">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Recherche</p>
                        <p className="text-sm text-slate-500">Trouvez un produit en un instant.</p>
                      </div>
                    </div>
                  </a>

                  <a href="/about" className="group rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:bg-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-orange-600 text-white">
                        <Star className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">À propos</p>
                        <p className="text-sm text-slate-500">En savoir plus sur notre boutique.</p>
                      </div>
                    </div>
                  </a>

                  <a href="/admin/login" className="group rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:bg-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-600 text-white">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Admin</p>
                        <p className="text-sm text-slate-500">Accès sécurisé pour les administrateurs.</p>
                      </div>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-16 bg-slate-50">
        <div className="w-4/5 mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.8fr] lg:items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-900/5">
                <MapPin className="w-4 h-4 text-indigo-600" />
                Localisation en temps réel
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Retrouvez-nous facilement sur Google Maps</h2>
              <p className="max-w-xl text-base leading-7 text-slate-600">
                Consultez notre emplacement exact, obtenez un itinéraire instantané et voyez notre boutique depuis votre téléphone ou votre ordinateur.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold text-slate-900">Adresse</p>
                  <p className="mt-2 text-sm text-slate-600">123 Rue du Commerce, 75001 Paris</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm font-semibold text-slate-900">Mode d'accès</p>
                  <p className="mt-2 text-sm text-slate-600">En voiture, transport en commun ou à pied</p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
              <iframe
                title="Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9994921129802!2d2.3333333156741177!3d48.85661407928732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fc7c6f7e8f7%3A0x9a6f0c8f1de0cf0!2sParis%2C%20France!5e0!3m2!1sfr!2sus!4v1710000000000"
                width="100%"
                height="420"
                className="min-h-[420px] w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
