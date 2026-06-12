# RxPharm - Guide de démarrage complet

## Configuration initiale

### Prérequis
- PHP 8.1+
- Node.js 16+
- Composer
- SQL Server 2019+

### 1. Cloner le projet

```bash
git clone <votre-repo>
cd laravel-backend
```

### 2. Configuration Backend (Laravel)

#### 2.1 Installer les dépendances
```bash
composer install
```

#### 2.2 Configurer l'environnement
```bash
cp .env.example .env
php artisan key:generate
```

#### 2.3 Éditer `.env` pour SQL Server
```env
DB_CONNECTION=sqlsrv
DB_HOST=127.0.0.1
DB_PORT=1433
DB_DATABASE=GestionPharmacie
DB_USERNAME=sa
DB_PASSWORD=votre_password

VITE_API_URL=http://localhost:8000/api

SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,localhost:5173
```

#### 2.4 Exécuter les migrations
```bash
php artisan migrate:fresh --seed
```

#### 2.5 Créer un utilisateur de test (optionnel)
```bash
php artisan tinker
# Dans le shell Tinker:
User::create([
    'name' => 'Admin',
    'email' => 'admin@test.com',
    'password' => bcrypt('password'),
    'role_id' => 1,
]);
```

### 3. Configuration Frontend (React)

#### 3.1 Installer les dépendances
```bash
npm install
```

#### 3.2 Démarrer le serveur Vite
```bash
npm run dev
```

Le frontend sera accessible à : `http://localhost:5173`

## Démarrage du projet

### Terminal 1 - Backend Laravel
```bash
cd laravel-backend
php artisan serve
```
Backend sur : `http://localhost:8000`

### Terminal 2 - Frontend React
```bash
cd laravel-backend
npm run dev
```
Frontend sur : `http://localhost:5173`

## Accès à l'application

1. Ouvrez `http://localhost:5173` dans votre navigateur
2. Connectez-vous avec les identifiants de test :
   - **Email** : `admin@test.com`
   - **Mot de passe** : `password`

## Architecture du projet

```
laravel-backend/
├── app/                      # Code PHP (Models, Controllers, Services)
├── database/
│   ├── migrations/           # Migrations SQL
│   └── seeders/              # Seeders
├── routes/
│   └── api.php               # Routes API
├── resources/
│   ├── css/                  # Styles (Tailwind)
│   ├── js/                   # Code React
│   │   ├── components/       # Composants réutilisables
│   │   ├── pages/            # Pages de l'app
│   │   ├── services/         # Services API
│   │   └── App.jsx           # Composant racine
│   └── views/
│       └── app.blade.php     # Vue Blade (charge React)
├── config/                   # Configuration Laravel
├── storage/                  # Fichiers uploadés, logs, cache
├── public/                   # Fichiers publics
├── vite.config.js            # Config Vite
├── tailwind.config.js        # Config Tailwind
└── package.json              # Dépendances Node

```

## Modules disponibles

- **Dashboard** - Tableau de bord avec statistiques
- **Médicaments** - Gestion complète des médicaments
- **Achats** - Gestion des achats auprès de fournisseurs
- **Ventes** - Gestion des ventes aux clients
- **Stock** - Suivi des mouvements de stock
- **Fournisseurs** - Gestion des fournisseurs
- **Clients** - Gestion des clients

## Commandes utiles

### Backend
```bash
# Créer une migration
php artisan make:migration create_table_name

# Créer un Model
php artisan make:model ModelName

# Créer un Controller
php artisan make:controller API/ControllerName

# Lancer une migration
php artisan migrate

# Annuler les migrations
php artisan migrate:rollback

# Réinitialiser la BD
php artisan migrate:fresh

# Tinker (shell PHP)
php artisan tinker
```

### Frontend
```bash
# Démarrer en développement
npm run dev

# Build pour production
npm run build

# Linter (ajouter ESLint si nécessaire)
npm run lint
```

## Structure des dossiers Frontend

```
resources/js/
├── components/               # Composants réutilisables
│   ├── Layout.jsx           # Layout principal
│   ├── Navbar.jsx           # Barre de navigation
│   ├── Sidebar.jsx          # Menu latéral
│   └── PrivateRoute.jsx     # Route protégée
├── pages/                    # Pages de l'application
│   ├── Login.jsx            # Authentification
│   ├── Dashboard.jsx        # Tableau de bord
│   └── Medicaments.jsx      # Liste des médicaments
├── services/                 # Services API
│   ├── api.js               # Configuration Axios
│   └── index.js             # Services métier
├── App.jsx                   # Routeur principal
├── app.js                    # Point d'entrée
├── bootstrap.js             # Configuration globale
└── index.css                # Styles globaux
```

## Points importants

### CORS
Si vous avez des erreurs CORS, vérifiez `config/cors.php` :

```php
'allowed_origins' => [
    'http://localhost:5173',
    'http://localhost:3000',
],
```

### Authentification
- Utilise **Laravel Sanctum** pour l'authentification
- Tokens JWT stockés dans `localStorage`
- Headers Axios configurés automatiquement
- Redirection auto vers `/login` si token expiré

### Stockage des fichiers
- Images des médicaments : `storage/app/public/medicaments/`
- Assurez-vous que `php artisan storage:link` est exécuté

```bash
php artisan storage:link
```

## Troubleshooting

### Erreur SQLSRV : "Driver not found"
- Installez PHP SQLSRV extension
- Sous Windows : ajouter `php_sqlsrv.dll` à PHP
- Sous Linux : `sudo apt-get install php-sqlsrv`

### Erreur de connexion API
- Vérifiez que le backend tourne sur `http://localhost:8000`
- Vérifiez `VITE_API_URL` dans `.env`
- Vérifiez les CORS dans `config/cors.php`

### Vite ne démarre pas
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Base de données vide après migration
```bash
php artisan migrate:fresh --seed
```

## Ressources

- [Documentation Laravel](https://laravel.com/docs)
- [Documentation React](https://react.dev)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Documentation React Router](https://reactrouter.com)
- [Documentation Axios](https://axios-http.com)

## Support

Pour toute question ou problème, consultez :
- Logs Laravel : `storage/logs/`
- Console navigateur : F12 dans le navigateur
- Outils Vite : Voir les messages en terminal

## Production

### Build Frontend
```bash
npm run build
```

Le dossier `public/build` contient les assets compilés.

### Déploiement
Suivez les guides de déploiement Laravel standard pour votre serveur.

---

**Version** : 1.0  
**Dernière mise à jour** : 2026-06-09
