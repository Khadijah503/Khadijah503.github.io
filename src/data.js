// Tout le contenu du portfolio est ici : modifiez ce fichier pour mettre à jour le site.

import triplegan from './snippets/triplegan.py.txt?raw'
import dogbreed from './snippets/dogbreed.py.txt?raw'
import gaz from './snippets/gaz.py.txt?raw'
import fagaaru from './snippets/fagaaru.ts.txt?raw'
import seriestemp from './snippets/seriestemp.R.txt?raw'
import meteo from './snippets/meteo.py.txt?raw'

export const profile = {
  firstName: 'Khadidiatou',
  lastName: 'Diome',
  role: 'Data Scientist · Ingénieure ML & IA',
  location: 'Paris · Université Paris Cité',
  // Photo : remplacez le fichier public/photo.jpg (format carré conseillé). Sans photo, les initiales s'affichent.
  photo: 'photo.jpg',
  cv: 'CV_Khadidiatou_DIOME.pdf',
  cvPreview: 'cv-apercu.jpg',
  email: 'khadidiatou.diome@etu.u-paris.fr',
  emailPerso: 'khadidiatou.diome503@gmail.com',
  phone: '+33 7 58 49 88 97',
  phoneHref: '+33758498897',
  linkedin: 'https://www.linkedin.com/in/khadidiatou-diome-146437229',
  github: 'https://github.com/Khadijah503',
  intro:
    'Je conçois des solutions de données et d’intelligence artificielle, du cadrage métier à la mise en production : détection d’anomalies, NLP, vision par ordinateur et systèmes temps réel.',
  availability: 'Ouverte aux opportunités en Data Science, Machine Learning et Data Engineering.',
}

// Statistiques et alertes (désactivées tant que les champs sont vides).
// goatcounter : le nom choisi à l'inscription sur goatcounter.com (ex. 'khadidiatou').
// notifyEndpoint : l'adresse d'un formulaire Formspree (https://formspree.io/f/xxxx) pour recevoir un e-mail à chaque téléchargement du CV.
export const site = {
  goatcounter: '',
  notifyEndpoint: '',
}

export const projectCats = ['Tous', 'IA & ML', 'Data temps réel', 'Santé & IoT', 'Web & Mobile']

export const projects = [
  {
    id: 'cdc',
    team: 'Équipe SheNexus, 4 personnes',
    date: '2026-11',
    featured: true,
    title: 'Pricing obligataire par comparables',
    short: 'Agent IA qui estime le Z-spread d’obligations peu liquides.',
    cats: ['IA & ML'],
    year: 'Nov. 2026',
    org: 'Hackathon Caisse des Dépôts × Mistral AI · Paris · équipe SheNexus (4)',
    award: '1er Prix Valeur Métier',
    context:
      'Cas d’usage Front-Office : estimer le prix d’obligations peu liquides, dont le prix n’est pas observable sur le marché, à partir d’obligations comparables.',
    built: [
      'Un agent IA qui prédit le Z-spread en points de base.',
      'Un arbre de comparables (émetteur, séniorité, secteur) et l’interpolation de courbes de taux et de spread.',
      'Trois cas de difficulté croissante, jusqu’à l’absence de courbe émetteur, un label ESG ou un call atypique.',
      'Une interface web : import d’une fiche obligation, assistant conversationnel, carte interactive des comparables, onglets Résultats et Historique.',
    ],
    result: 'Premier prix Valeur Métier. L’agent documente le choix du panel et les données utilisées, pour une décision traçable.',
    stack: ['Python', 'LLM', 'Agents IA', 'Finance de marché'],
  },
  {
    id: 'aiops',
    team: 'Binôme',
    date: '2026-08',
    featured: true,
    title: 'Moteur AIOps temps réel',
    short: 'Détection d’anomalies et analyse de cause racine sur les flux télécoms.',
    cats: ['IA & ML', 'Data temps réel'],
    year: 'Fév. à août 2026',
    org: 'Sonatel · projet de fin d’études · Dakar',
    context:
      'Les flux critiques de la médiation télécom (Orange Money, OCS, GGSN…) étaient supervisés par lots, environ toutes les 15 minutes : les incidents étaient détectés en retard.',
    built: [
      'Ingestion temps réel avec Kafka, Debezium (capture des changements PostgreSQL) et Faust.',
      'Détection d’anomalies : Isolation Forest et LSTM Autoencoder, combinés par vote avec un seuil adaptatif.',
      'Analyse de cause racine : causalité de Granger et corrélation audit, infrastructure et APM.',
      'Un modèle de données générique, pensé pour survivre à la fin de vie de la plateforme de médiation.',
    ],
    result: 'Le moteur est en production et utilisé par les équipes. Le projet a fait l’objet du mémoire de fin d’études.',
    stack: ['Python', 'Kafka', 'Debezium', 'Faust', 'scikit-learn', 'PyTorch', 'Elasticsearch', 'Kibana', 'Docker', 'Détection d’anomalies', 'Séries temporelles', 'AIOps', 'Deep learning'],
    confidential: 'Code confidentiel (Sonatel) : seule l’architecture est présentée ici.',
  },
  {
    id: 'senelec',
    date: '2026-08',
    featured: true,
    title: 'IA pour la relation client',
    short: 'Agent Facebook, chatbot, app mobile et dashboard NLP.',
    cats: ['IA & ML', 'Web & Mobile'],
    year: 'Juil. 2025 à août 2026',
    org: 'Senelec · hackathon puis contrat d’incubation · Dakar',
    award: '1er Prix Hackathon Senelec',
    context:
      'Après le 1er prix du hackathon Senelec (7 équipes finalistes), un contrat d’incubation pour outiller tout le parcours client du fournisseur d’électricité.',
    built: [
      'Un agent IA Facebook qui extrait le lieu, le sentiment et le nom des commentaires, puis répond en redirigeant vers l’application.',
      'Un chatbot d’assistance (français, wolof prévu) qui recueille le problème et crée un ticket, affecté à un agent de terrain.',
      'Une application mobile et un dashboard d’analyse des retours clients (NLP, text analytics), corrélés aux KPI internes.',
      'Le cadrage fonctionnel, la feuille de route et l’alignement entre équipes métier et technique.',
    ],
    result: 'Des outils en production, utilisés par les équipes métier.',
    stack: ['NLP', 'LLM', 'Chatbot', 'Agents IA', 'Mobile', 'Power BI', 'React', 'TypeScript'],
    repo: 'https://github.com/Khadijah503/senelec-assistant-relation-client',
    repoLabel: 'Maquette du hackathon',
  },
  {
    id: 'fagaaru',
    date: '2025-12',
    featured: true,
    title: 'Fagaaru Vital',
    short: 'Bracelet connecté de télésanté pour les zones rurales.',
    cats: ['Santé & IoT', 'IA & ML'],
    year: 'Depuis 2025',
    org: 'Projet personnel · concours POESAM (Orange)',
    context: 'Le suivi médical est difficile dans les zones rurales du Sénégal, loin des structures de santé.',
    built: [
      'Un bracelet low-cost qui mesure la température, la SpO2 et la fréquence cardiaque (capteurs MLX90614 et MAX30102, écran OLED).',
      'La transmission Bluetooth vers une application mobile.',
      'Une détection d’anomalies par deep learning : fièvre, hypoxie, tachycardie, avec alertes et pré-diagnostic.',
      'Une version PRO en Flutter : carnet de santé numérique et téléconsultation.',
    ],
    result: 'Prototype fonctionnel présenté au concours POESAM d’Orange, base de la candidature au Gov’athon 2025.',
    stack: ['IoT', 'Deep learning', 'React Native', 'Expo', 'Flutter', 'Bluetooth', 'TensorFlow', 'Détection d’anomalies', 'Node.js', 'Next.js'],
    repo: 'https://github.com/Khadijah503/fagaaru-vital-telesante',
  },
  {
    id: 'triplegan',
    team: 'Équipe de 3 personnes',
    date: '2026-12',
    featured: true,
    title: 'MNIST avec 100 labels : Triple-GAN',
    short: 'Apprentissage semi-supervisé : 97,55 % de précision avec 100 images étiquetées.',
    cats: ['IA & ML'],
    year: 'Déc. 2026',
    org: 'Master 2 · Université Paris Cité · projet en équipe de 3',
    context: 'Classer les chiffres de MNIST quand on ne connaît le label que de 100 images sur 60 000. Un CNN appris sur ces 100 images plafonne autour de 84 %.',
    built: [
      'Triple-GAN (Li et al., NIPS 2017) : un classifieur, un générateur et un discriminateur appris ensemble, en PyTorch.',
      'Une baseline sur 5 graines, une ablation du terme de pseudo-labels et un diagnostic du générateur.',
      'Une version améliorée : classifieur plus profond, discriminateur qui rejette aussi les vraies images mal étiquetées.',
      'Une démo en ligne : dessiner un chiffre pour le faire classer, ou générer des chiffres.',
    ],
    result: '97,55 % ± 0,22 de précision sur 3 graines, contre 83,89 % pour la baseline ; 2,45 % d’erreur avec la version améliorée.',
    stack: ['Python', 'PyTorch', 'Keras', 'GAN', 'Deep learning', 'Apprentissage semi-supervisé', 'Gradio'],
    steps: ['100 labels', 'Classifieur C', 'Générateur G', 'Discriminateur D', '97,55 %'],
    repo: 'https://github.com/Khadijah503/mnist-triple-gan',
    demo: 'https://huggingface.co/spaces/8sylla/mnist-100-labels-triple-gan',
  },
  {
    id: 'dogbreed',
    team: 'Binôme',
    date: '2026-06',
    featured: true,
    title: 'Dog Breed Detection, MLOps de bout en bout',
    short: 'Reconnaître la race d’un chien, avec toute la chaîne MLOps autour du modèle.',
    cats: ['IA & ML'],
    year: 'Avr. à juin 2026',
    org: 'Projet MLOps · en binôme',
    context: 'Aider des bénévoles d’une association de protection animale à identifier la race d’un chien à partir d’une photo, avec un modèle suivi, reproductible et déployé.',
    built: [
      'Un pipeline DVC (préparation, exploration, entraînement, évaluation) sur le jeu Stanford Dogs.',
      'Le fine-tuning progressif de ResNet50, comparé à EfficientNet-B3 et MobileNetV3, avec recherche Optuna.',
      'Le suivi des expériences avec MLflow et un contrôle de la dérive des données (PSI).',
      'Une API FastAPI avec explication Grad-CAM, un dashboard Streamlit, Docker, tests et CI GitHub Actions.',
    ],
    result: '94,84 % de précision sur le test (25 races), API et dashboard déployés sur Render.',
    stack: ['Python', 'PyTorch', 'Computer Vision', 'MLOps', 'MLflow', 'DVC', 'Optuna', 'FastAPI', 'Streamlit', 'Docker', 'Deep learning'],
    steps: ['DVC · Stanford Dogs', 'PyTorch · ResNet50', 'MLflow · Optuna', 'FastAPI · Grad-CAM', 'Streamlit · Docker'],
    repo: 'https://github.com/Khadijah503/dog-breed-detection-mlops',
  },
  {
    id: 'gaz',
    team: 'Équipe BrainX, 5 personnes',
    date: '2024-12',
    title: 'Détection de fuites de gaz',
    short: 'Localiser en temps réel les fuites sur les pipelines.',
    cats: ['IA & ML', 'Data temps réel', 'Santé & IoT'],
    year: 'Déc. 2024',
    org: 'P.A.S. Challenge · SALTIS · équipe BrainX',
    award: '1er Prix & solution IA innovante',
    context: 'Les fuites sur les pipelines de gaz causent des pertes importantes, et leur détection est souvent manuelle et lente.',
    built: [
      'La collecte en temps réel des pressions mesurées par les capteurs le long du pipeline (MQTT, InfluxDB), complétée par des données simulées.',
      'L’analyse des données : distribution des pressions et corrélations entre capteurs.',
      'La comparaison de huit modèles de prédiction de la pression : régression linéaire, Ridge, Lasso, Random Forest, Gradient Boosting, SVR, réseau de neurones et XGBoost.',
      'Le choix du meilleur modèle pour chaque capteur, avec un R² de 0,92 à 0,99.',
      'Une API Django et une interface qui comparent pression mesurée et pression prédite, et lèvent une alerte de fuite quand l’écart devient anormal.',
    ],
    result: 'Premier prix et prix de la solution IA innovante, en équipe de cinq (BrainX).',
    stack: ['Python', 'Django', 'Angular', 'InfluxDB', 'MQTT', 'Grafana', 'Docker', 'scikit-learn'],
    repo: 'https://github.com/Khadijah503/detection-fuites-gaz',
  },
  {
    id: 'seriestemp',
    team: 'Binôme',
    date: '2026-12',
    title: 'Prévision de séries temporelles',
    short: 'Six séries, un horizon imposé, le meilleur modèle pour chacune.',
    cats: ['IA & ML'],
    year: 'Déc. 2026',
    org: 'Master 2 · Université Paris Cité · en binôme',
    context: 'Pour six séries du package R fpp2 (tourisme, production, paiements, bourse…), trouver le modèle qui prévoit le mieux sur un horizon donné.',
    built: [
      'L’analyse de chaque série : tendance, saisonnalité, stationnarité, autocorrélations.',
      'La comparaison de modèles : Holt, Holt-Winters, ETS, STL, ARIMA et méthodes de référence.',
      'Le choix par validation croisée temporelle et le contrôle des résidus.',
      'Un rapport entièrement généré en R, avec des vérifications de reproductibilité.',
    ],
    result: 'Un modèle retenu et justifié pour chaque série, avec ses erreurs de prévision.',
    stack: ['R', 'Séries temporelles', 'ARIMA', 'Statistiques'],
    repo: 'https://github.com/Khadijah503/series-temporelles-r',
  },
  {
    id: 'metrologie',
    date: '2026-06',
    title: 'Suivi métrologique industriel',
    short: 'Gestion des instruments de mesure et de leurs étalonnages.',
    cats: ['Web & Mobile', 'Data temps réel'],
    year: 'Juin 2026',
    org: 'Client industriel · application interne',
    context: 'Une entreprise industrielle suivait sur des tableurs près de 500 instruments de mesure et leurs dates d’étalonnage.',
    built: [
      'Une application web qui recense les instruments et alerte quand un étalonnage arrive à échéance.',
      'Des inventaires terrain par zone et l’export des données en CSV.',
      'Des comptes avec des droits par rôle, et une protection contre les attaques par force brute.',
      'Un import des données Excel existantes et un fonctionnement 100 % local, sans abonnement cloud.',
    ],
    result: 'Une application livrée au client pour un usage interne.',
    stack: ['Node.js', 'Express', 'SQLite', 'JavaScript', 'Base de données'],
    confidential: 'Code privé : application interne d’un client.',
  },
  {
    id: 'raffinerie',
    date: '2025-06',
    title: 'Supervision d’une raffinerie',
    short: 'Indicateurs, saisie journalière et alertes pour les équipes d’exploitation.',
    cats: ['Web & Mobile', 'Data temps réel'],
    year: '2025',
    org: 'Projet web · industrie',
    context: 'Centraliser le suivi quotidien d’une raffinerie : traitement des eaux, qualité des produits, équipements, arrêts et démarrages.',
    built: [
      'Un tableau de bord des indicateurs clés et des alertes en cas de dépassement de seuil.',
      'Des modules de saisie et de suivi par domaine, avec tableaux et formulaires.',
      'Quatre rôles (administrateur, superviseur, opérateur, visualiseur) avec des droits par module, et des tables protégées par la Row-Level Security de Supabase.',
    ],
    result: 'Une plateforme complète, du modèle de données à l’interface.',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Dashboard'],
    repo: 'https://github.com/Khadijah503/plateforme-suivi-raffinerie',
  },
  {
    id: 'medifinder',
    date: '2025-05',
    title: 'MediFinder',
    short: 'Trouver ses médicaments dans les pharmacies proches.',
    cats: ['Santé & IoT', 'Web & Mobile'],
    year: '2025',
    org: 'Projet e-santé',
    context: 'Au Sénégal, trouver une pharmacie qui a un médicament précis peut prendre des heures.',
    built: [
      'La recherche d’un médicament et des pharmacies proches qui l’ont, sur une carte.',
      'Le scan d’une ordonnance pour retrouver les médicaments prescrits.',
      'Le suivi des traitements, un assistant de santé et des fiches sur la médecine traditionnelle.',
    ],
    result: 'Une application web mobile complète, avec authentification.',
    stack: ['React', 'TypeScript', 'Supabase', 'Mobile'],
    repo: 'https://github.com/Khadijah503/medifinder',
  },
  {
    id: 'elk',
    date: '2025-11',
    title: 'Supervision des flux ELK',
    short: 'Alertes et dashboards temps réel sur les pipelines ETL.',
    cats: ['Data temps réel'],
    year: 'Juil. à nov. 2025',
    org: 'Sonatel · alternance Data/IA · Dakar',
    context: 'Suivre de bout en bout la collecte, la transformation et le dépôt des flux de données.',
    built: [
      'Un système de supervision mis en production avec Elasticsearch, Logstash et Kibana.',
      'Des alertes automatiques sur les flux manquants, les erreurs et les retards.',
      'Des dashboards de suivi des tendances pour la décision opérationnelle.',
    ],
    result: 'Un temps de détection et de résolution des incidents réduit.',
    stack: ['Elasticsearch', 'Logstash', 'Kibana', 'ETL', 'Dashboard'],
  },
  {
    id: 'embeddings',
    date: '2026-10',
    title: 'Embeddings contextuels',
    short: 'BERT, MiniLM et Instructor comparés sur BBC News.',
    cats: ['IA & ML'],
    year: 'Oct. 2026',
    org: 'Master 2 · Université Paris Cité',
    context: 'Comparer des encodeurs de phrases sur des tâches de ranking, de clustering et de classification.',
    built: [
      'Évaluation du ranking, du clustering (NMI, ARI) et de la classification.',
      'Fine-tuning contrastif de BERT.',
      'Analyse des représentations couche par couche.',
    ],
    result: 'Une comparaison chiffrée des trois encodeurs.',
    stack: ['PyTorch', 'Hugging Face', 'NLP', 'scikit-learn', 'Deep learning'],
  },
  {
    id: 'mime',
    date: '2025-09',
    title: 'Monitoring agricole intelligent',
    short: 'Suivi des plantations et alertes d’irrigation.',
    cats: ['Data temps réel', 'Santé & IoT'],
    year: '2025',
    org: 'Hackathon MIME · AUF',
    award: 'Finaliste',
    context: 'Aider les agriculteurs à mieux gérer l’eau et les engrais.',
    built: ['Un dashboard IoT et IA de suivi des plantations en temps réel.', 'Des alertes automatiques pour l’irrigation et la fertilisation.'],
    result: 'Finaliste du hackathon MIME.',
    stack: ['IoT', 'Dashboard', 'Python'],
  },
  {
    id: 'govathon',
    date: '2025-08',
    title: 'Télémédecine connectée',
    short: 'Application e-santé reliée au bracelet Fagaaru Vital.',
    cats: ['Santé & IoT', 'Web & Mobile'],
    year: '2025',
    org: 'Gov’athon · Gouvernement du Sénégal',
    award: 'Présélectionnée',
    context: 'Rapprocher les soins des zones rurales.',
    built: ['Pré-diagnostic par IA.', 'Alertes en temps réel.', 'Géolocalisation des structures de soins.'],
    result: 'Présélectionnée au Gov’athon.',
    stack: ['Mobile', 'IoT', 'IA'],
  },
  {
    id: 'qrcode',
    date: '2025-01',
    title: 'Application QR-Code scolaire',
    short: 'Pointage et accès au restaurant par QR-Code.',
    cats: ['Web & Mobile'],
    year: '2025',
    org: 'Établissement scolaire',
    context: 'Remplacer la feuille de présence et simplifier l’accès au restaurant.',
    built: ['Pointage des élèves par scan d’un QR-Code.', 'Achat de tickets en ligne, génération de QR-Codes et accès au restaurant par scan.'],
    result: 'Une application mobile reliée à la base de données des élèves.',
    stack: ['Flutter', 'Dart', 'Mobile', 'Base de données'],
    repo: 'https://github.com/Khadijah503/smartqr-pointage-scolaire',
  },
  {
    id: 'vitrines',
    date: '2026-04',
    title: 'Sites vitrines pour plusieurs entreprises',
    short: 'Des sites sur mesure pour des clients de secteurs variés.',
    cats: ['Web & Mobile'],
    year: '2025 à 2026',
    org: 'Réalisations pour des clients',
    context: 'Des petites entreprises qui avaient besoin d’une présence en ligne claire, dans l’agriculture, la mode ou l’ingénierie.',
    built: ['Des sites d’une ou plusieurs pages : présentation, services, produits, contact.', 'Un design responsive, des animations au défilement et un menu mobile.', 'Des formulaires de contact reliés à l’e-mail.'],
    result: 'Des sites livrés aux clients.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ios',
    date: '2026-04',
    title: 'Application iOS + Spring Boot',
    short: 'Projet full stack mobile et back-end.',
    cats: ['Web & Mobile'],
    year: 'Avr. 2026',
    org: 'Projet de développement',
    context: 'Développer une application mobile complète, du back-end à l’interface.',
    built: ['Back-end Spring Boot développé sous IntelliJ.', 'Application iOS développée sous Xcode.'],
    result: 'Une application full stack fonctionnelle.',
    stack: ['Spring Boot', 'Java', 'iOS', 'Mobile'],
  },
  {
    id: 'diabete',
    date: '2023-06',
    title: 'Prédiction du risque de diabète',
    short: 'Modèle de ML sur des données cliniques.',
    cats: ['IA & ML', 'Santé & IoT'],
    year: '2023',
    org: 'Projet de machine learning',
    context: 'Identifier plus tôt les patients à risque.',
    built: ['Préparation et analyse de données cliniques.', 'Entraînement et évaluation d’un modèle de classification.'],
    result: 'Un modèle de prédiction du risque de diabète.',
    stack: ['Python', 'scikit-learn', 'pandas'],
  },
  {
    id: 'meteo',
    date: '2025-06',
    title: 'Dashboard météo prédictif',
    short: 'Collecte, visualisation et prévision météo.',
    cats: ['Data temps réel', 'IA & ML'],
    year: '2025',
    org: 'Projet personnel',
    context: 'Suivre la météo de plusieurs villes en temps réel et anticiper la température des heures suivantes.',
    built: ['Une base TimescaleDB (PostgreSQL) qui stocke les mesures : température, humidité, vent, pression.', 'Une API Flask : conditions actuelles, moyennes horaires et journalières, prévisions, supervision.', 'Une prévision de la température par régression sur l’historique récent.', 'Un dashboard React avec graphiques, données brutes et journaux de la collecte.'],
    result: 'Un dashboard temps réel et prédictif, de la base de données à l’interface.',
    stack: ['Python', 'Flask', 'scikit-learn', 'PostgreSQL', 'TimescaleDB', 'Docker', 'React', 'Séries temporelles', 'Dashboard'],
    repo: 'https://github.com/Khadijah503/dashboard-meteo-predictif',
  },
]


export const engagements = [
  { period: '2024 à 2026', title: 'Déléguée de promotion', org: 'École Polytechnique de Thiès', text: 'Représentation de 25 étudiants auprès de l’administration.' },
  { period: '2024 à 2026', title: 'Animatrice, Conseil municipal des enfants', org: 'Sénégal', text: 'Organisation et animation d’ateliers.' },
  { period: 'Depuis 2024', title: 'Conseillère bénévole en santé mentale', org: 'Engagement associatif', text: 'Écoute, soutien psychosocial et orientation de jeunes.' },
  { period: '2023', title: 'Présidente, sous-commission Campus Pédagogique', org: 'École Polytechnique de Thiès', text: 'Suivi des infrastructures et des ressources numériques de l’école.' },
]

export const experiences = [
  {
    period: 'Fév. 2026 à août 2026', title: 'Alternance Data/IA · AIOps & Streaming Analytics', org: 'Sonatel (Groupe Orange)', place: 'Dakar', note: 'Projet de fin d’études', project: 'aiops',
    points: [
      'Conception et mise en production d’un moteur d’observabilité temps réel des flux de médiation télécom, adopté par les équipes.',
      'Module de détection d’anomalies (Isolation Forest, LSTM Autoencoder) et d’analyse de cause racine sur des flux massifs.',
      'Fiabilisation des pipelines ETL par une supervision proactive, avec un temps de résolution des incidents réduit.',
    ],
  },
  {
    period: 'Nov. 2025 à août 2026', title: 'Contrat d’incubation · Data/IA & NLP', org: 'Senelec', place: 'Dakar', note: 'Après le 1er prix du hackathon', project: 'senelec',
    points: [
      'Chatbot d’assistance client : création de ticket, affectation à un agent de terrain, suivi du feedback.',
      'Agent IA Facebook qui extrait le lieu, le sentiment et le nom des commentaires et répond automatiquement.',
      'Application mobile et dashboard d’analyse des retours clients (NLP) corrélés aux KPI.',
    ],
  },
  {
    period: 'Juil. 2025 à nov. 2025', title: 'Alternance Data/IA · Supervision & Monitoring', org: 'Sonatel (Groupe Orange)', place: 'Dakar', project: 'elk',
    points: [
      'Mise en production d’un système de supervision des flux avec la stack ELK (Elasticsearch, Logstash, Kibana).',
      'Détection automatique des erreurs et des retards, avec alertes et dashboards.',
    ],
  },
  {
    period: 'Août 2024 à déc. 2024', title: 'Alternance · Audit & Cybersécurité', org: 'Sonatel (Groupe Orange)', place: 'Dakar',
    points: ['POC DevSecOps sur Sonatype, formation des équipes à Qualys, enrichissement de la base de connaissances en cybersécurité.'],
  },
  {
    period: 'Depuis nov. 2026', title: 'Intervenante en mathématiques', org: 'Complétude', place: 'Paris',
    points: ['Cours de soutien et accompagnement d’élèves de collège et de lycée.'],
  },
]

export const education = [
  { period: '2026 à 2027', title: 'Master 2 Machine Learning pour la Science des Données', org: 'Université Paris Cité' },
  { period: '2022 à 2026', title: 'Diplôme d’ingénieur en Informatique et Télécommunications', org: 'École Polytechnique de Thiès, Sénégal', note: 'Mention Très Bien' },
  { period: '2021', title: 'Baccalauréat scientifique, série S2', org: 'Lycée El Hadj Mamadou Lamine Faye, Diofior', note: 'Mention Bien' },
]

export const awards = [
  { year: '2026', title: '1er Prix Valeur Métier', event: 'Hackathon Gestion d’Actifs, Caisse des Dépôts × Mistral AI', text: 'Agent IA de pricing d’obligations peu liquides par comparables.', project: 'cdc', gold: true },
  { year: '2025', title: '1er Prix', event: 'Hackathon Senelec', text: 'Solution IA de relation client : agent sur les réseaux sociaux, chatbot, dashboard.', project: 'senelec', gold: true },
  { year: '2025', title: 'Finaliste', event: 'Hackathon MIME', text: 'Dashboard d’analyse de données agricoles et alertes d’irrigation.', project: 'mime' },
  { year: '2025', title: 'Présélectionnée', event: 'Gov’athon', text: 'Solution e-santé IoT et mobile : pré-diagnostic, alertes, géolocalisation des soins.', project: 'govathon' },
  { year: '2024', title: '1er Prix et Prix de la solution IA innovante', event: 'P.A.S. Challenge', text: 'Détection et localisation de fuites sur les pipelines de gaz.', project: 'gaz', gold: true },
]

export const skillGroups = [
  { title: 'Machine Learning & IA', items: ['Deep learning', 'Détection d’anomalies', 'Séries temporelles', 'NLP', 'LLM', 'Agents IA', 'RAG', 'MCP', 'Computer Vision', 'GAN', 'Apprentissage semi-supervisé', 'AIOps', 'MLOps'] },
  { title: 'Bibliothèques', items: ['scikit-learn', 'PyTorch', 'TensorFlow', 'Keras', 'Hugging Face', 'Optuna', 'pandas', 'NumPy', 'Matplotlib'] },
  { title: 'Data Engineering', items: ['Kafka', 'Debezium', 'Faust', 'ETL', 'Apache Spark', 'Elasticsearch', 'Logstash', 'Kibana'] },
  { title: 'Langages & BDD', items: ['Python', 'SQL', 'PL/SQL', 'R', 'Java', 'JavaScript', 'TypeScript', 'C / C++', 'PostgreSQL', 'MongoDB', 'Oracle', 'InfluxDB', 'TimescaleDB'] },
  { title: 'Développement', items: ['Django', 'FastAPI', 'Flask', 'Streamlit', 'Spring Boot', 'Angular', 'React', 'React Native', 'Node.js', 'Supabase', 'Flutter', 'iOS', 'Mobile', 'IoT', 'MQTT', 'HTML', 'CSS'] },
  { title: 'Cloud, DevOps & BI', items: ['AWS', 'Docker', 'Git', 'GitLab CI/CD', 'GitHub Actions', 'MLflow', 'DVC', 'Linux', 'Power BI', 'Grafana', 'Dashboard'] },
  { title: 'Sécurité & méthodes', items: ['DevSecOps', 'Sonatype', 'Qualys', 'Cryptographie', 'Agile / Scrum', 'UML / Merise', 'Product management'] },
]

export const about = {
  paragraphs: [
    'Ingénieure en Informatique et Télécommunications diplômée de l’École Polytechnique de Thiès, je poursuis un Master 2 Machine Learning pour la Science des Données à l’Université Paris Cité.',
    'Expériences en alternance chez Sonatel (moteur AIOps de détection d’anomalies sur les flux télécoms, supervision des flux avec ELK) et en incubation chez Senelec (outils d’IA pour la relation client, du chatbot au dashboard d’analyse des retours clients).',
  ],
  languages: [
    { name: 'Français', level: 'Courant' },
    { name: 'Wolof', level: 'Courant' },
    { name: 'Sérère', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Intermédiaire' },
  ],
  certifications: ['AWS Certified Cloud Practitioner', 'Certified Cyber Forensics Specialist (CCFS)'],
}

// Captures, figures et extraits de code de chaque projet.
// La première image sert de couverture. fit: 'contain' pour les écrans de téléphone ; wide: pleine largeur dans la galerie.

const img = (id, name, caption, opts = {}) => ({ src: `${import.meta.env.BASE_URL}projets/${id}/${name}.jpg`, caption, ...opts })

const media = {
  cdc: {
    galleryTitle: 'Démarche',
    images: [img('cdc', 'demarche', 'La démarche de l’agent, de la fiche obligation au Z-spread estimé.', { wide: true })],
  },
  aiops: {
    galleryTitle: 'Architecture',
    images: [img('aiops', 'architecture', 'Architecture générale du moteur, de la capture des changements à l’analyse de cause racine.', { wide: true })],
  },
  senelec: {
    images: [
      img('senelec', 'cover', 'Maquette mobile présentée au hackathon : connexion, assistant et suivi des réclamations.'),
      img('senelec', '1-connexion', 'Connexion par numéro de téléphone et code reçu par SMS.'),
      img('senelec', '2-accueil', 'Accueil : dépôt d’une réclamation en un geste, accès à l’assistant.'),
      img('senelec', '3-assistant', 'Assistant multilingue (français, wolof, anglais). Dans la maquette, les réponses sont simulées.'),
      img('senelec', '4-reclamation', 'Formulaire de réclamation : type de problème et description.'),
      img('senelec', '5-suivi', 'Suivi des réclamations avec priorité et statut (données de démonstration).'),
    ],
  },
  fagaaru: {
    images: [
      img('fagaaru', 'cover', 'Application mobile : accueil du patient, signes vitaux transmis par le bracelet, assistant MediBot.'),
      img('fagaaru', 'm0-index', 'Connexion par numéro de téléphone.'),
      img('fagaaru', 'm1-accueil', 'Accueil : constantes du jour et alertes sanitaires de la région.'),
      img('fagaaru', 'm2-signes-vitaux', 'Signes vitaux en direct, analyse des constantes et boutons d’urgence.'),
      img('fagaaru', 'm3-diagnostic', 'MediBot, assistant de pré-diagnostic en français, anglais et wolof.'),
      img('fagaaru', 'm5-carnet', 'Carnet médical : allergies, antécédents, historique des consultations.'),
      img('fagaaru', 'd1-accueil', 'Prototype de dashboard web de surveillance sanitaire : accueil et vue d’ensemble. Les chiffres du dashboard sont des données de démonstration.', { wide: true }),
      img('fagaaru', 'd2-surveillance', 'Surveillance épidémiologique : carte des cas et alertes actives.', { wide: true }),
      img('fagaaru', 'd3-analytics', 'Analytics de la population : statistiques par région et signes vitaux sur 30 jours.', { wide: true }),
      img('fagaaru', 'd4-epidemies', 'Statistiques par maladie et tendances.', { wide: true }),
      img('fagaaru', 'd5-prevention', 'Gestion des fiches de prévention envoyées aux patients.', { wide: true }),
    ],
    code: {
      file: 'backend/src/analyzer.ts',
      note: 'Côté serveur, chaque mesure du bracelet est classée en Normal, Attention ou Critique selon des seuils cliniques, avant l’envoi des alertes.',
      snippet: fagaaru,
    },
  },
  triplegan: {
    galleryTitle: 'Figures et démo',
    images: [
      img('triplegan', 'generes', 'Chiffres produits par le générateur, une ligne par classe demandée.', { fit: 'contain' }),
      img('triplegan', 'exemples', 'Les images de MNIST : seules 100 d’entre elles (10 par chiffre) ont un label.'),
      img('triplegan', 'courbes', 'Entraînement : précision du classifieur et pertes adversariales au fil des époques.', { wide: true }),
      img('triplegan', 'diagnostic', 'Diagnostic du générateur : part de ses chiffres reconnus par le classifieur, 43,6 % avec la version initiale contre 89 % avec la version améliorée.', { wide: true }),
      img('triplegan', 'demo', 'La démo en ligne sur Hugging Face : dessiner un chiffre pour le faire classer.', { wide: true }),
    ],
    code: {
      file: 'src/triple_gan.py',
      note: 'Les pertes du discriminateur et du classifieur. Le label prédit étant discret, le classifieur apprend avec un gradient de type REINFORCE.',
      snippet: triplegan,
    },
  },
  dogbreed: {
    galleryTitle: 'Interfaces et figures',
    images: [
      img('dogbreed', 'streamlit_result1', 'Dashboard Streamlit : on dépose la photo d’un chien et l’API renvoie les races les plus probables.'),
      img('dogbreed', 'api_swagger_routes', 'API FastAPI : routes de santé, de prédiction et d’explication.'),
      img('dogbreed', 'api_explain_gradcam', 'Route d’explication : prédictions et carte Grad-CAM des zones regardées par le modèle.'),
      img('dogbreed', 'training_curves', 'Courbes d’entraînement de ResNet50 : phase 1 tête seule, phase 2 dernier bloc dégelé.', { wide: true }),
      img('dogbreed', 'compare_architectures', 'Comparaison de ResNet50, EfficientNet-B3 et MobileNetV3.', { wide: true }),
      img('dogbreed', 'confusion_matrix', 'Matrice de confusion sur le jeu de test.'),
      img('dogbreed', 'optuna_results', 'Recherche d’hyperparamètres avec Optuna (15 essais).'),
      img('dogbreed', 'mlflow_all_runs', 'Toutes les expériences suivies dans MLflow.', { wide: true }),
      img('dogbreed', '11_data_drift_psi', 'Contrôle de la dérive des données par race (PSI).', { wide: true }),
      img('dogbreed', '01_class_distribution', 'Exploration : répartition des images par race.', { wide: true }),
      img('dogbreed', 'github_actions_ci', 'Intégration continue avec GitHub Actions : tests et lint à chaque push.'),
      img('dogbreed', 'render_api_live', 'Déploiement de l’API sur Render.'),
    ],
    code: {
      file: 'src/models/train_model.py',
      note: 'Le fine-tuning progressif : on entraîne d’abord la tête seule, puis on dégèle le dernier bloc du réseau avec un taux d’apprentissage réduit.',
      snippet: dogbreed,
    },
  },
  gaz: {
    galleryTitle: 'Étapes en images',
    images: [
      img('gaz', 'slide-11', 'L’interface de détection : pression mesurée, pression prédite et alerte de fuite.', { wide: true }),
      img('gaz', 'slide-07', 'Étape 1 : analyse des données, corrélations entre capteurs et distribution des pressions.', { wide: true }),
      img('gaz', 'slide-08', 'Étape 2 : choix du modèle et R² obtenu pour chaque capteur.', { wide: true }),
      img('gaz', 'slide-09', 'Étape 3 : données réelles et données simulées.', { wide: true }),
      img('gaz', 'slide-10', 'Étape 4 : le détail d’un capteur, avec l’écart de pression et l’avertissement de fuite.', { wide: true }),
      img('gaz', 'slide-12', 'Le tracé du pipeline et l’emplacement des capteurs.', { wide: true }),
    ],
    code: {
      file: 'MyAPI/views.py',
      note: 'L’API Django lit dans InfluxDB, pour un capteur donné, la pression mesurée et la pression prédite par le modèle.',
      snippet: gaz,
    },
  },
  seriestemp: {
    galleryTitle: 'Figures',
    images: [
      img('seriestemp', 'elecequip_07_prevision', 'Prévision finale de la production d’équipements électriques, avec ses intervalles.', { wide: true }),
      img('seriestemp', 'elecequip_03_stl', 'Décomposition STL : tendance, saisonnalité et reste.'),
      img('seriestemp', 'elecequip_08_cv', 'Validation croisée temporelle : erreur des modèles selon la date d’origine.'),
      img('seriestemp', 'debitcards_02_saison', 'Saisonnalité des paiements par carte, une courbe par année.'),
      img('seriestemp', 'austa_06_residus', 'Contrôle des résidus du modèle retenu : autocorrélation et distribution.'),
      img('seriestemp', 'qcement_07_prevision', 'Prévision de la production de ciment.'),
      img('seriestemp', 'wmurders_07_prevision', 'Prévision d’une série annuelle sans saisonnalité.'),
    ],
    code: {
      file: 'TP2/code/01_analyse.R',
      note: 'Chaque modèle candidat est évalué sur le test puis en validation croisée temporelle ; le modèle retenu est celui qui a le meilleur rang sur les deux.',
      snippet: seriestemp,
    },
  },
  raffinerie: {
    images: [
      img('raffinerie', '7-roles', 'Configuration du système : rôles, seuils d’alerte et sécurité.', { wide: true }),
      img('raffinerie', '2-traitement-eaux', 'Saisie d’une mesure du traitement des eaux.', { wide: true }),
      img('raffinerie', '3-qualite', 'Suivi de la qualité des produits.', { wide: true }),
      img('raffinerie', '4-equipements', 'Gestion des équipements : problèmes, incidents, disponibilité.', { wide: true }),
      img('raffinerie', '6-arret-technique', 'Travaux d’arrêt technique.', { wide: true }),
      img('raffinerie', '0-connexion', 'Connexion. Les captures sont faites sans base connectée, les tableaux sont donc vides.', { wide: true }),
    ],
  },
  medifinder: {
    images: [
      img('medifinder', 'cover', 'Application mobile : accueil, pharmacies proches et suivi des traitements.'),
      img('medifinder', '1-accueil', 'Accueil et accès rapide aux fonctions.'),
      img('medifinder', '2-recherche', 'Recherche de médicaments par catégorie (données de démonstration).'),
      img('medifinder', '4-pharmacies', 'Pharmacies à proximité sur la carte, ouvertes ou de garde.'),
      img('medifinder', '5-traitements', 'Suivi des traitements : prises du jour et rappels.'),
      img('medifinder', '6-assistant', 'Discussion avec un pharmacien.'),
      img('medifinder', '7-remedes', 'Fiches sur la médecine traditionnelle.'),
    ],
  },
  elk: {
    galleryTitle: 'Architecture',
    images: [img('elk', 'architecture', 'De la collecte des journaux aux alertes et dashboards Kibana.', { wide: true })],
  },
  meteo: {
    images: [
      img('meteo', '1-dashboard', 'Dashboard : supervision de la collecte et conditions actuelles par ville.', { wide: true }),
      img('meteo', '2-temps-reel', 'Évolution des températures et conditions actuelles (mode démonstration).', { wide: true }),
    ],
    code: {
      file: 'backend/app.py',
      note: 'La route de prévision : moyenne horaire des 7 derniers jours dans TimescaleDB, puis une régression pour les 4 prochaines heures.',
      snippet: meteo,
    },
  },
}

for (const p of projects) Object.assign(p, media[p.id] || {})
