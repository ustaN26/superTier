// superTier/server/src/index.js
const express = require('express');
const cors = require('cors');

const app = express();

// --- CONFIGURATION ---
// Utiliser le middleware CORS pour autoriser les requêtes depuis notre client (qui est sur le port 3000)
app.use(cors()); 
// Permet de parser le JSON des requêtes entrantes
app.use(express.json()); 

// --- MOCK DATA (Données Simulées) ---
// Normalement, ces données viendraient de vos bases de données MongoDB et Neo4j
const MOCK_TIERLIST_TEMPLATE = {
  id: 'anime-op-characters',
  templateData: {
    creator: 'AdminUser',
    mainTheme: 'Personnages de One Piece',
    tags: ['anime', 'one piece'],
    type: 'character',
  },
  tiers: [
    { id: 'tier-s', name: 'S', color: '#ff7f7f' },
    { id: 'tier-a', name: 'A', color: '#ffbf7f' },
    { id: 'tier-b', name: 'B', color: '#ffff7f' },
    { id: 'tier-c', name: 'C', color: '#7fff7f' },
    { id: 'tier-d', name: 'D', color: '#7fbfff' },
  ],
  subThemes: [
    { id: 'sub-design', name: 'Apparence / Design', weight: 1.0 },
    { id: 'sub-power', name: 'Puissance / Haki', weight: 1.5 },
    { id: 'sub-story', name: 'Importance Scénaristique', weight: 1.2 },
  ],
  items: [
    { id: 'item-1', name: 'Monkey D. Luffy', image: 'https://placehold.co/150x150/E84545/white?text=Luffy', info: 'Capitaine des Mugiwaras. Fruit du Gomu Gomu no Mi.' },
    { id: 'item-2', name: 'Roronoa Zoro', image: 'https://placehold.co/150x150/2B3467/white?text=Zoro', info: 'Second de l\'équipage. Style à 3 sabres.' },
    { id: 'item-3', name: 'Nami', image: 'https://placehold.co/150x150/F97B22/white?text=Nami', info: 'Navigatrice de l\'équipage. Experte en météorologie.' },
    { id: 'item-4', name: 'Sanji', image: 'https://placehold.co/150x150/F2BE22/white?text=Sanji', info: 'Cuisinier de l\'équipage. Style de la Jambe Noire.' },
    { id: 'item-5', name: 'Trafalgar D. Water Law', image: 'https://placehold.co/150x150/5C4B99/white?text=Law', info: 'Capitaine de l\'équipage du Heart.' },
    { id: 'item-6', name: 'Eustass Kid', image: 'https://placehold.co/150x150/913175/white?text=Kid', info: 'Capitaine de l\'équipage de Kid.' },
    { id: 'item-7', name: 'Shanks', image: 'https://placehold.co/150x150/CD1818/white?text=Shanks', info: 'Un des 4 Empereurs.' },
    { id: 'item-8', name: 'Boa Hancock', image: 'https://placehold.co/150x150/FF69B4/white?text=Hancock', info: 'Une des 7 Grands Corsaires.' },
  ]
};

// --- API ROUTES ---

// Route de base pour vérifier que l'API est en ligne
app.get('/', (req, res) => {
  res.send('<h1>API SuperTier est bien en marche !</h1>');
});

// Route pour récupérer les données d'un template de TierList
app.get('/api/tierlist/:id', (req, res) => {
  console.log(`[API] Requête reçue pour la tierlist ID: ${req.params.id}`);
  // Pour l'instant, on renvoie toujours nos données simulées
  res.json(MOCK_TIERLIST_TEMPLATE);
});

// --- DÉMARRAGE DU SERVEUR ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[API] Le serveur écoute sur le port ${PORT}`);
});