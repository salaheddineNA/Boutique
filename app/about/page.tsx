import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Users, 
  Package, 
  Truck, 
  Shield, 
  Heart, 
  Award,
  Mail,
  Phone,
  MapPin,
  Target,
  Eye,
  TrendingUp,
  Clock,
  CheckCircle2,
  Star,
  Quote
} from 'lucide-react'

export default function AboutPage() {
  const mission = {
    icon: Target,
    title: 'Notre Mission',
    description: 'Offrir à chaque client une expérience d\'achat exceptionnelle avec des produits de qualité supérieure, des prix compétitifs et un service client irréprochable.'
  }

  const vision = {
    icon: Eye,
    title: 'Notre Vision',
    description: 'Devenir la référence en matière d\'e-commerce en innovant constamment et en créant des relations durables avec nos clients.'
  }

  const milestones = [
    { year: '2019', title: 'Création', description: 'Lancement de notre boutique avec 3 fondateurs' },
    { year: '2020', title: 'Expansion', description: 'Ouverture de notre premier entrepôt' },
    { year: '2021', title: 'Croissance', description: '10,000 clients satisfaits atteints' },
    { year: '2023', title: 'Innovation', description: 'Lancement de notre nouvelle plateforme' },
    { year: '2024', title: 'International', description: 'Expansion vers de nouveaux marchés' }
  ]

  const testimonials = [
    {
      name: 'Marie L.',
      role: 'Cliente fidèle',
      content: 'Une boutique exceptionnelle ! La qualité des produits est au rendez-vous et le service client est toujours réactif et professionnel.',
      rating: 5
    },
    {
      name: 'Thomas R.',
      role: 'Client régulier',
      content: 'J\'ai commandé plusieurs fois et je n\'ai jamais été déçu. Les livraisons sont rapides et les produits correspondent parfaitement aux descriptions.',
      rating: 5
    },
    {
      name: 'Sophie M.',
      role: 'Nouvelle cliente',
      content: 'Ma première commande a été une excellente expérience. Je recommande vivement cette boutique à tous mes amis !',
      rating: 5
    }
  ]

  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Nous sommes passionnés par les produits que nous proposons et nous sélectionnons uniquement les meilleurs articles pour nos clients.'
    },
    {
      icon: Shield,
      title: 'Qualité',
      description: 'Chaque produit est rigoureusement testé et sélectionné pour garantir une qualité exceptionnelle et une durabilité maximale.'
    },
    {
      icon: Users,
      title: 'Service Client',
      description: 'Notre équipe dédiée est là pour vous accompagner et répondre à toutes vos questions avec professionnalisme et bienveillance.'
    },
    {
      icon: Truck,
      title: 'Livraison Rapide',
      description: 'Nous nous engageons à livrer vos commandes dans les meilleurs délais avec un suivi en temps réel.'
    }
  ]

  const stats = [
    { label: 'Clients satisfaits', value: '10,000+', icon: Users },
    { label: 'Produits disponibles', value: '500+', icon: Package },
    { label: 'Commandes expédiées', value: '25,000+', icon: Truck },
    { label: 'Années d\'expérience', value: '5+', icon: Award }
  ]

  const team = [
    {
      name: 'Jean Dupont',
      role: 'Fondateur & CEO',
      description: 'Passionné par l\'e-commerce et l\'expérience client.',
      avatar: '👨‍💼'
    },
    {
      name: 'Marie Martin',
      role: 'Directrice Marketing',
      description: 'Spécialiste du marketing digital et de la communication.',
      avatar: '👩‍💼'
    },
    {
      name: 'Pierre Durand',
      role: 'Responsable Logistique',
      description: 'Expert en optimisation de la chaîne d\'approvisionnement.',
      avatar: '👨‍💼'
    },
    {
      name: 'Sophie Bernard',
      role: 'Responsable Client',
      description: 'Dedicée à offrir la meilleure expérience client.',
      avatar: '👩‍💼'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/80 to-primary/60 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
            <Award className="w-3 h-3 mr-1" />
            5+ ans d'excellence
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            À Propos de <span className="text-white/90">Notre Boutique</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            Depuis plus de 5 ans, nous nous engageons à vous offrir les meilleurs produits 
            avec une qualité irréprochable et un service client exceptionnel.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Découvrir nos produits
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-primary hover:bg-white/10 hover:text-white">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <mission.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{mission.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{mission.description}</p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <vision.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{vision.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{vision.description}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-4">Notre Histoire</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Notre Parcours</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Fondée en 2019, notre boutique est née d'une simple idée : rendre les produits de qualité 
                accessibles à tous. Tout a commencé lorsque notre fondateur, Jean Dupont, a remarqué un manque 
                dans le marché des produits fiables à des prix raisonnables.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Au fil des années, nous avons grandi d'une petite équipe de 3 personnes à une entreprise de plus 
                de 20 employés passionnés. Notre mission reste la même : vous offrir une expérience d'achat 
                exceptionnelle avec des produits soigneusement sélectionnés.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                Aujourd'hui, nous sommes fiers de servir des milliers de clients à travers le pays et de continuer 
                à grandir tout en restant fidèles à nos valeurs fondamentales : qualité, intégrité et service client.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Badge className="mb-4">Timeline</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Nos Moments Clés</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-primary/20" />
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <Badge className="w-fit mb-2">{milestone.year}</Badge>
                          <CardTitle className="text-xl">{milestone.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600">{milestone.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center z-10">
                      <Clock className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Badge className="mb-4">Ce qui nous distingue</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/30">
                <CardHeader>
                  <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mb-4">
                    <value.icon className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Badge className="mb-4">Notre Force</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Notre Équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/30 overflow-hidden">
                <CardHeader>
                  <div className="relative mx-auto w-24 h-24 mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full" />
                    <div className="relative w-full h-full flex items-center justify-center text-5xl">
                      {member.avatar}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <Badge className="w-fit mx-auto bg-primary/10 text-primary hover:bg-primary/20">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {member.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Badge className="mb-4">Témoignages</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Ce Que Disent Nos Clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/30">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-primary/20 mb-2" />
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Rejoignez-nous aujourd'hui</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Prêt à Découvrir Nos Produits ?
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Rejoignez des milliers de clients satisfaits et découvrez pourquoi nous sommes 
            le choix numéro un pour vos achats en ligne.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8">
                Commencer mes achats
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-primary hover:bg-white/10 hover:text-white text-lg px-8">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Badge className="mb-4">Contact</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Contactez-nous</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/30">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Email</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-1">contact@boutique.com</p>
                <p className="text-gray-600">support@boutique.com</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/30">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Téléphone</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-1">+33 1 23 45 67 89</p>
                <p className="text-gray-600 text-sm">Lun-Ven: 9h-18h</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/30">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Adresse</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-1">123 Rue du Commerce</p>
                <p className="text-gray-600">75001 Paris, France</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
