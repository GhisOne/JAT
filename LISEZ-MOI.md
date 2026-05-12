# JAT – Journal Africain du Tourisme
## Guide de mise en ligne et configuration

---

## 📁 Structure du site

```
jat-website/
├── index.html                  ← Page d'accueil
├── hotels.html                 ← Infos Hôtels
├── reservation.html            ← Formulaire de réservation
├── actualites.html             ← Actualités tourisme
├── sponsors.html               ← Sponsors & partenaires
├── login.html                  ← Connexion
├── destination-gabon.html      ← Fiche Gabon
├── destination-kenya.html      ← Fiche Kenya
├── destination-maroc.html      ← Fiche Maroc
├── destination-afriquesud.html ← Fiche Afrique du Sud
├── article-makita.html         ← Article Makita & Babika
├── article-serengeti.html      ← Article Serengeti
├── article-faune.html          ← Article Faune africaine
├── sitemap.xml                 ← SEO Sitemap
├── robots.txt                  ← SEO Robots
└── assets/
    ├── css/style.css           ← Feuille de style
    ├── js/main.js              ← Scripts (langue, EmailJS, animations)
    └── images/                 ← Toutes les images
```

---

## 📧 Configuration EmailJS (formulaire de réservation + newsletter)

### Étape 1 — Créer un compte EmailJS
1. Allez sur **https://www.emailjs.com** → Sign Up (gratuit, 200 emails/mois)

### Étape 2 — Créer un Service
1. Dashboard → **Email Services** → Add New Service
2. Choisissez Gmail (ou autre) → connectez votre boîte mail
3. Notez votre **Service ID** (ex: `service_abc123`)

### Étape 3 — Créer les Templates

**Template Newsletter** (`YOUR_TEMPLATE_NEWSLETTER`) :
```
Sujet : Nouvelle inscription newsletter JAT
Corps :
  Nouvelle inscription : {{email}}
  Date : {{date}}
```

**Template Réservation** (`YOUR_TEMPLATE_RESERVATION`) :
```
Sujet : Nouvelle demande de réservation – JAT
Corps :
  Prénom : {{firstName}}
  Email : {{email}}
  Destination : {{destination}}
  Type séjour : {{stayType}}
  Arrivée : {{arrival}}
  Départ : {{departure}}
  Voyageurs : {{travelers}}
  Budget : {{budget}}
  Message : {{message}}
```

### Étape 4 — Récupérer votre clé publique
Dashboard → **Account** → **Public Key** (ex: `user_XYZabc123`)

### Étape 5 — Mettre à jour le code
Dans **assets/js/main.js**, remplacez :
```javascript
emailjs.init({ publicKey: "YOUR_PUBLIC_KEY" });
// → remplacez YOUR_PUBLIC_KEY par votre vraie clé

emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_NEWSLETTER', ...)
// → remplacez YOUR_SERVICE_ID et YOUR_TEMPLATE_NEWSLETTER

emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_RESERVATION', ...)
// → remplacez YOUR_SERVICE_ID et YOUR_TEMPLATE_RESERVATION
```

Dans **index.html** (ligne script EmailJS) :
```javascript
emailjs.init({ publicKey: "VOTRE_VRAIE_CLE" });
```

---

## 🌐 Mise en ligne (hébergement)

### Option A — Hébergeur classique (cPanel/FTP)
1. Décompressez le ZIP
2. Connectez-vous à votre FTP (FileZilla par exemple)
3. Uploadez TOUT le contenu du dossier `jat-website/` dans `public_html/`
4. Votre site est en ligne !

### Option B — Netlify (gratuit, recommandé)
1. Allez sur **https://netlify.com** → Sign Up gratuit
2. Glissez-déposez le dossier `jat-website/` sur le dashboard Netlify
3. Votre site est en ligne en 30 secondes avec une URL automatique

### Option C — GitHub Pages (gratuit)
1. Créez un repo GitHub public
2. Uploadez les fichiers
3. Settings → Pages → Branch: main → Save

---

## 🔍 SEO — Après mise en ligne

1. **Remplacez le domaine** dans `sitemap.xml` et `robots.txt` :
   - Cherchez `journal-africain-tourisme.com` et remplacez par votre vrai domaine

2. **Google Search Console** :
   - https://search.google.com/search-console
   - Ajoutez votre domaine → Soumettez le sitemap.xml

3. **Balises canoniques** : déjà en place dans chaque page HTML

---

## 🌍 Bouton FR / EN

Le switcher de langue est déjà fonctionnel sur toutes les pages.
- Il mémorise le choix de l'utilisateur via `localStorage`
- Tous les éléments avec `data-fr="..."` et `data-en="..."` basculent automatiquement

---

## 📞 Support
Pour toute question sur le code, contactez votre développeur ou consultez la documentation EmailJS sur https://www.emailjs.com/docs/
