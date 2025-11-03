# miniTPMongoDB — API Express TypeScript + MongoDB (MVC)

Petite API REST en TypeScript avec Express et MongoDB (Mongoose) suivant une architecture MVC orientée objet.

Thème: Voitures. L'entité principale est `Car` (make, model, year, fuelType, transmission, description, tags).

## Architecture

- Model (Mongoose + types): `src/models/Car.ts`
- Service (POO): `src/services/CarService.ts`
- Controller (fin): `src/controllers/CarController.ts`
- Router (routes HTTP): `src/routes/index.ts`
- Config (connexion DB): `src/config/db.ts`
- Server (bootstrap): `src/server.ts`

## Prérequis

- Node.js 18+
- MongoDB (local ou Atlas)

## Installation

1. Cloner ce dépôt et installer les dépendances:

```bash
npm install
```

2. Créer un fichier `.env` (facultatif si vous gardez les valeurs par défaut):

```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/miniTPMongoDB
```

3. Démarrer en développement (auto-reload):

```bash
npm run dev
```

4. Build + run en prod:

```bash
npm run build
npm start
```

## Endpoints

- POST `/items` — créer une voiture
- GET `/items/:id` — récupérer une voiture par id
- GET `/items` — lister les voitures (pagination `page`, `limit`)
- GET `/search?keyword=...&fuelType=...&maxYear=...&transmission=...&tag=...` — recherche texte (make, model, description) + filtres

### Exemples (curl)

Créer:
```bash
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{
    "make": "Toyota",
    "model": "Corolla",
    "year": 2018,
    "fuelType": "Essence",
    "transmission": "Automatique",
    "description": "Compacte fiable",
    "tags": ["compacte", "urbaine"]
  }'
```

Lire par id:
```bash
curl http://localhost:3000/items/<ID>
```

Lister (page 2, 5 par page):
```bash
curl "http://localhost:3000/items?page=2&limit=5"
```

Rechercher (keyword + filtre année <= 2019 + fuelType):
```bash
curl "http://localhost:3000/search?keyword=Corolla&maxYear=2019&fuelType=Essence"
```

## Step-by-step MongoDB (Windows + Atlas)

### Option A — MongoDB local (Windows)

1. Téléchargez et installez MongoDB Community Server:
   - https://www.mongodb.com/try/download/community
2. Pendant l'installation, cochez "Install MongoDB as a Service".
3. Par défaut, le service écoute sur `mongodb://127.0.0.1:27017`.
4. (Optionnel) Installez MongoDB Compass pour visualiser vos données.
5. Lancez le service. La base `miniTPMongoDB` sera créée automatiquement à la première insertion (POST /items).

Créer manuellement la base/collection (optionnel):

Avec mongosh:
```bash
mongosh
use miniTPMongoDB
db.cars.insertOne({ make: "Peugeot", model: "208", year: 2020, fuelType: "Essence" })
db.cars.find().pretty()
```

Avec MongoDB Compass:
- Ouvrez Compass, connectez-vous à `mongodb://127.0.0.1:27017`
- Cliquez sur "Create database": Database Name: `miniTPMongoDB`, Collection Name: `cars`
- Insérez un document d'exemple (make, model, year, fuelType, ...)

### Option B — MongoDB Atlas (Cloud)

1. Créez un compte gratuit sur https://www.mongodb.com/atlas/database
2. Créez un cluster gratuit (M0) et un utilisateur de base de données avec mot de passe.
3. Ajoutez votre IP à la whitelist (0.0.0.0/0 pour tests).
4. Récupérez l'URI de connexion (format `mongodb+srv://<user>:<pass>@<cluster>/`), puis définissez `MONGODB_URI` dans `.env`.

### Vérifier la connexion

- Lancer `npm run dev`, vous devriez voir "Connecté à MongoDB" dans la console.

## UI de test (Frontend minimal)

Une petite interface statique est servie sous `http://localhost:3000/ui`.

- Créer une voiture via POST /items
- Lire par ID: GET /items/:id
- Lister: GET /items (page, limit)
- Rechercher: GET /search (keyword + filtres)

Tout se fait via `fetch` côté navigateur, aucune config supplémentaire.

## Notes de conception

- Recherche via `$regex` insensible à la casse sur `make`, `model` et `description`.
- Filtres additionnels pris en charge: `fuelType`, `maxYear` (<=), `transmission`, `tag`.
- Service orienté objet: `CarService` encapsule la logique métier. Les Controllers sont fins.

## Dépannage

- Erreur de connexion MongoDB: vérifiez `MONGODB_URI` et que le service MongoDB est démarré.
- Port déjà utilisé: changez `PORT` dans `.env`.
