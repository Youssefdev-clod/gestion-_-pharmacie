# RxPharm - Frontend React

## Configuration du Frontend

### 1. Installation des dépendances

```bash
npm install
```

### 2. Configuration de l'environnement

Créez un fichier `.env` basé sur `.env.example` :

```bash
VITE_API_URL=http://localhost:8000/api
```

### 3. Développement

Lancez le serveur de développement Vite :

```bash
npm run dev
```

Le frontend sera accessible à : `http://localhost:5173`

### 4. Build pour production

```bash
npm run build
```

## Structure du projet

```
resources/
├── css/
│   └── app.css          # CSS global avec Tailwind
├── js/
│   ├── App.jsx          # Composant principal
│   ├── app.js           # Point d'entrée
│   ├── bootstrap.js     # Configuration Axios
│   ├── index.css        # Styles supplémentaires
│   ├── components/
│   │   ├── Layout.jsx       # Layout principal
│   │   ├── Navbar.jsx       # Barre de navigation
│   │   ├── Sidebar.jsx      # Menu latéral
│   │   └── PrivateRoute.jsx # Route protégée
│   ├── pages/
│   │   ├── Login.jsx        # Page de connexion
│   │   └── Dashboard.jsx    # Tableau de bord
│   └── services/
│       ├── api.js           # Configuration Axios
│       └── index.js         # Services API
├── views/
│   └── app.blade.php    # Vue Blade principale
```

## Technologies utilisées

- **React 18** - Framework UI
- **React Router 6** - Routage
- **Axios** - Client HTTP
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Routes disponibles

| Route | Description | Authentification |
|-------|-------------|-----------------|
| `/login` | Page de connexion | Non |
| `/dashboard` | Tableau de bord | Oui |
| `/medicaments` | Gestion des médicaments | Oui |
| `/achats` | Gestion des achats | Oui |
| `/ventes` | Gestion des ventes | Oui |
| `/stock` | Gestion du stock | Oui |

## Authentification

L'authentification est gérée par :
- **Token JWT** stocké dans `localStorage`
- **Headers Axios** automatiquement configurés
- **Routes protégées** via `PrivateRoute`

### Intercepteurs Axios

- Ajoute le token aux requêtes
- Redirige vers `/login` si le token expire (401)

## Composants principaux

### Navbar
- Logo et navigation
- Menu utilisateur
- Bouton de déconnexion

### Sidebar
- Menu de navigation principal
- Liens vers les modules
- Collapsible en mobile

### Layout
- Combine Navbar et Sidebar
- Responsive
- Zone de contenu flexible

### Dashboard
- Statistiques des médicaments
- Alertes de stock faible
- Médicaments expirés
- Valeur du stock

## Services API

### `authService`
- `login(email, password)` - Connexion
- `logout()` - Déconnexion
- `getMe()` - Informations utilisateur

### `medicamentService`
- `getAll(params)` - Liste paginée
- `getById(id)` - Détail
- `create(data)` - Créer
- `update(id, data)` - Modifier
- `delete(id)` - Supprimer
- `search(term)` - Recherche
- `getLowStock()` - Stock faible
- `getExpired()` - Expirés
- `getStatistics()` - Statistiques

## Développement futur

Pages à ajouter :
- [ ] Liste des médicaments
- [ ] Créer/Modifier médicament
- [ ] Gestion des achats
- [ ] Gestion des ventes
- [ ] Gestion du stock
- [ ] Profil utilisateur
- [ ] Paramètres
- [ ] Rapports

## Conventions de code

- Composants fonctionnels avec hooks
- Noms de fichiers en PascalCase (composants) et camelCase (utilitaires)
- Utilisation de `useState` pour l'état local
- Services API centralisés
- Tailwind CSS pour tous les styles

## Troubleshooting

### CORS Error
Vérifiez que le backend accepte les requêtes du frontend.
Mettez à jour `config/cors.php` :

```php
'allowed_origins' => ['http://localhost:5173'],
```

### Token invalide
Supprimez le token expiré :
```javascript
localStorage.removeItem('token');
localStorage.removeItem('user');
```

### Vite ne démarre pas
Supprimez et réinstallez les dépendances :
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```
