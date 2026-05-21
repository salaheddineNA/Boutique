# Boutique E-commerce - Next.js + Prisma

Une boutique e-commerce moderne et professionnelle construite avec Next.js, Prisma, et MySQL.

## 🚀 Fonctionnalités

### Côté Client
- 📱 **Design Responsive** - Interface adaptative pour tous les appareils
- 🔍 **Recherche de produits** - Recherche par nom et description
- 🛒 **Panier d'achat** - Gestion du panier avec Zustand
- 🎨 **Variants de produits** - Choix de taille et couleur
- ⭐ **Système d'évaluation** - Notes et avis clients
- 💳 **Paiement à la livraison (COD)** - Systeme de paiement sécurisé

### Côté Administrateur
- 👥 **Gestion des utilisateurs** - Rôles et permissions
- 📦 **Gestion des produits** - CRUD complet avec variants
- 📊 **Tableau de bord** - Statistiques et ventes
- 📋 **Gestion des commandes** - Suivi et mise à jour du statut
- 🖼️ **Upload d'images** - Integration avec Cloudinary

## 🛠️ Technologies Utilisées

| Domaine | Technologie |
|---------|-------------|
| **Frontend** | Next.js App Router |
| **Backend** | API Routes Next.js |
| **ORM** | Prisma |
| **Base de données** | MySQL |
| **Authentification** | NextAuth.js |
| **Styling** | Tailwind CSS |
| **Gestion d'état** | Zustand |
| **Validation** | Zod |
| **Formulaires** | React Hook Form |
| **Images** | Cloudinary |
| **Déploiement** | Vercel |

## 📋 Prérequis

- Node.js 18+
- Un compte Cloudinary (pour les images)

## 🚀 Installation

1. **Cloner le projet**
   ```bash
   git clone <repository-url>
   cd ecommerce-boutique
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou avec yarn
   yarn install
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp .env.example .env.local
   ```
   
   Éditez `.env.local` avec vos configurations:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"
   
   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME="your-cloud-name"
   CLOUDINARY_API_KEY="your-api-key"
   CLOUDINARY_API_SECRET="your-api-secret"
   ```

4. **Configurer la base de données**
   ```bash
   # Générer le client Prisma
   npx prisma generate
   
   # Pousser le schéma vers la base de données SQLite
   npx prisma db push
   
   # (Optionnel) Ajouter des données de test
   npm run db:seed
   ```

5. **Démarrer l'application**
   ```bash
   npm run dev
   ```
   
   L'application sera disponible sur `http://localhost:3000`

## 📁 Structure du Projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── api/               # API Routes
│   │   ├── products/      # API produits
│   │   ├── orders/        # API commandes
│   │   └── auth/          # API authentification
│   ├── products/          # Page catalogue
│   ├── cart/              # Page panier
│   ├── checkout/          # Page commande
│   └── admin/             # Tableau de bord admin
├── components/            # Composants React
│   └── ui/                # Composants UI réutilisables
├── lib/                   # Utilitaires
│   ├── prisma.ts          # Client Prisma
│   └── utils.ts           # Fonctions utilitaires
├── store/                 # Gestion d'état Zustand
│   └── cart.ts            # Store du panier
├── prisma/                # Schéma Prisma
│   ├── schema.prisma      # Modèle de données
│   └── seed.ts            # Données de test
└── public/                # Fichiers statiques
```

## 🗄️ Schéma de la Base de Données

Le projet utilise les modèles suivants:

- **User** - Utilisateurs et rôles
- **Product** - Produits avec images et variants
- **ProductVariant** - Variants (taille, couleur, stock)
- **Order** - Commandes avec statuts
- **OrderItem** - Articles de commandes
- **Review** - Évaluations clients
- **Cart/CartItem** - Panier d'achat
- **Address** - Adresses de livraison

## 🎯 Utilisation

### Pour les Clients

1. **Parcourir les produits**: Accédez à `/products`
2. **Rechercher**: Utilisez la barre de recherche
3. **Filtrer**: Filtrez par catégorie
4. **Ajouter au panier**: Cliquez sur "Ajouter" sur les produits
5. **Voir le panier**: Accédez à `/cart`
6. **Commander**: Finalisez votre commande à `/checkout`

### Pour les Administrateurs

1. **Accès admin**: Les utilisateurs avec rôle `ADMIN` ont accès à `/admin`
2. **Gestion des produits**: Ajout, modification, suppression de produits
3. **Gestion des commandes**: Suivi et mise à jour des statuts
4. **Statistiques**: Vue d'ensemble des ventes et performances

## 🔧 Scripts Disponibles

```bash
npm run dev          # Démarrer en développement
npm run build        # Construire pour la production
npm run start        # Démarrer le serveur de production
npm run lint         # Linter le code
npm run db:push      # Pousser le schéma Prisma
npm run db:migrate   # Exécuter les migrations
npm run db:studio    # Ouvrir Prisma Studio
npm run db:seed      # Ajouter des données de test
```

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connectez votre repository GitHub à Vercel
2. Configurez les variables d'environnement dans Vercel
3. Déployez automatiquement à chaque push

### Autres Plateformes

Le projet peut être déployé sur n'importe quelle plateforme supportant Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/amazing-feature`)
3. Commit vos changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🆘 Support

Pour toute question ou problème:

1. Vérifiez les [issues](../../issues) existantes
2. Créez une nouvelle issue avec tous les détails
3. Contactez l'équipe de développement

---

**Développé avec ❤️ par votre équipe**
