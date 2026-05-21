# Guide de Déploiement - Boutique E-commerce

## 📋 Prérequis

- Compte GitHub avec le projet connecté
- Compte Vercel (gratuit)
- Base de données PostgreSQL (Supabase, Neon, ou Railway)
- Compte Cloudinary (gratuit)

## 🚀 Étape 1: Configuration de la Base de Données

### Option A: Supabase (Recommandé - Gratuit)

1. Créez un compte sur https://supabase.com/
2. Créez un nouveau projet
3. Récupérez la chaîne de connexion depuis Settings > Database
4. Format: `postgresql://postgres:[password]@db.[project-id].supabase.co:5432/postgres`

### Option B: Neon (Gratuit)

1. Créez un compte sur https://neon.tech/
2. Créez un nouveau projet
3. Récupérez la chaîne de connexion

### Option C: Railway (Gratuit)

1. Créez un compte sur https://railway.app/
2. Créez une nouvelle base de données PostgreSQL
3. Récupérez la chaîne de connexion

## 🚀 Étape 2: Configuration Cloudinary

1. Créez un compte sur https://cloudinary.com/
2. Récupérez depuis le dashboard:
   - **Cloud Name** (dans le dashboard principal)
   - **API Key** (Settings > API Keys)
   - **API Secret** (Settings > API Keys)

## 🚀 Étape 3: Déploiement sur Vercel

### 3.1 Connecter le Repository

1. Connectez-vous sur https://vercel.com/
2. Cliquez sur "Add New Project"
3. Importez votre repository GitHub
4. Vercel détectera automatiquement Next.js

### 3.2 Configurer les Variables d'Environnement

Dans les settings du projet Vercel > Environment Variables, ajoutez:

```env
DATABASE_URL="postgresql://postgres:[password]@db.[project-id].supabase.co:5432/postgres"
NEXTAUTH_URL="https://votre-domaine.vercel.app"
NEXTAUTH_SECRET="XpxWmvT7s9k34GYqp5OGWprb9svvalLqVYVyvfB7Zto="
CLOUDINARY_CLOUD_NAME="votre-cloud-name"
CLOUDINARY_API_KEY="votre-api-key"
CLOUDINARY_API_SECRET="votre-api-secret"
JWT_SECRET="votre-jwt-secret"
```

### 3.3 Déployer

1. Cliquez sur "Deploy"
2. Attendez que le build se termine
3. Vercel vous donnera une URL: `https://votre-projet.vercel.app`

## 🚀 Étape 4: Initialiser la Base de Données

Après le déploiement, vous devez initialiser la base de données:

### Option A: Via Vercel CLI

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Lier le projet
vercel link

# Exécuter les migrations
vercel env pull .env.local
npx prisma db push
npm run db:seed
```

### Option B: Via SSH sur Vercel

1. Allez dans votre projet Vercel
2. Settings > General > Git > Redeploy
3. Cochez "Override Build Command" et ajoutez:
   ```
   npx prisma generate && npx prisma db push && npm run db:seed && next build
   ```

## 🚀 Étape 5: Configurer le Domaine Personnalisé

1. Allez dans Settings > Domains de votre projet Vercel
2. Cliquez "Add Domain"
3. Entrez votre domaine (ex: boutique.com)
4. Configurez les DNS selon les instructions Vercel:
   - Type: CNAME
   - Name: @
   - Value: cname.vercel-dns.com

5. Attendez la propagation DNS (5-30 minutes)
6. SSL sera configuré automatiquement

## 🔧 Étape 6: Monitoring et Logs

### Configuration des Logs

Vercel fournit des logs automatiques. Pour plus de détails:

1. Allez dans l'onglet "Logs" de votre projet
2. Configurez les alertes dans Settings > Alerts

### Analytics (Optionnel)

1. Créez un compte Google Analytics
2. Ajoutez le tracking ID dans `app/layout.tsx`:
```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

## ✅ Vérification Post-Déploiement

1. **Testez l'application**: Accédez à votre URL Vercel
2. **Testez l'authentification**: Connectez-vous avec admin@boutique.com
3. **Testez le panier**: Ajoutez des produits et passez une commande
4. **Testez le panel admin**: Vérifiez que le tableau de bord fonctionne
5. **Testez les images**: Vérifiez que les produits s'affichent correctement

## 🔄 Mises à Jour Futures

Pour déployer des mises à jour:

1. Pushez vos changements sur GitHub
2. Vercel déploiera automatiquement
3. Si des migrations DB sont nécessaires, utilisez la commande override build

## 🆘 Dépannage

### Erreur: Database connection failed

- Vérifiez que `DATABASE_URL` est correcte dans Vercel
- Vérifiez que votre base de données accepte les connexions externes
- Vérifiez que les règles firewall permettent l'accès

### Erreur: NextAuth configuration error

- Vérifiez que `NEXTAUTH_URL` correspond à votre domaine
- Vérifiez que `NEXTAUTH_SECRET` est identique en dev et prod

### Erreur: Images ne s'affichent pas

- Vérifiez les identifiants Cloudinary
- Vérifiez que les URLs images sont correctes dans la base de données

## 📞 Support

Pour toute question:
- Documentation Vercel: https://vercel.com/docs
- Documentation Prisma: https://www.prisma.io/docs
- Documentation NextAuth: https://next-auth.js.org/
