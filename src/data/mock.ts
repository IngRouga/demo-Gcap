import type {
  AccessRequest, ActivationCode, AdminMember, Consultant, Course, Instructor, Member, Participant, Post, Profile, Resource,
} from '../types'

/* Toutes les personnes, entreprises, adresses et contacts ci-dessous sont FICTIFS (domaines en .example). */

export const SECTORS = ['Agro-industrie', 'Numérique & Tech', 'Finance & Impact', 'Commerce & Export', 'Santé & Bien-être', 'Éducation & Formation', 'Énergie & Environnement', 'Mode & Artisanat', 'Conseil & Services']
export const COUNTRIES = ['Bénin', 'Cameroun', 'Canada', 'Côte d’Ivoire', 'France', 'Gabon', 'Maroc', 'RD Congo', 'Sénégal', 'Togo']

export const DEMO_PROFILE: Profile = {
  fullName: 'Amina Koné',
  bio: 'Fondatrice d’un studio digital à Abidjan. J’accompagne les PME d’Afrique de l’Ouest dans leur transformation numérique. Passionnée de formation et de partenariats Sud-Sud.',
  country: 'Côte d’Ivoire', city: 'Abidjan', company: 'Koné Digital Studio', title: 'Fondatrice & directrice générale',
  sector: 'Numérique & Tech', website: 'https://www.kone-digital.example',
  linkedin: 'linkedin.com/in/amina-kone-demo', twitter: '@aminakone_demo', instagram: '@kone.digital.demo',
  photo: null, hue: 38,
}

export const INSTRUCTORS: Instructor[] = [
  { id: 'i1', name: 'Dr Mariam Sylla', title: 'Économiste & coach d’entrepreneurs', country: 'Sénégal', hue: 215, bio: 'Docteure en économie du développement, Mariam a accompagné plus de 400 porteurs de projets en Afrique de l’Ouest. Elle intervient dans plusieurs programmes d’incubation.' },
  { id: 'i2', name: 'Jean-Baptiste Mensah', title: 'Directeur marketing, ex-agence internationale', country: 'Bénin', hue: 160, bio: 'Vingt ans d’expérience en stratégie de marque et marketing digital pour des groupes panafricains. Il enseigne l’acquisition client à l’ère du mobile.' },
  { id: 'i3', name: 'Nadia El Fassi', title: 'Experte en financement & levée de fonds', country: 'Maroc', hue: 340, bio: 'Ancienne analyste en capital-investissement, Nadia a structuré plus de 60 dossiers de financement pour des PME et startups africaines.' },
  { id: 'i4', name: 'Patrick Onana', title: 'Consultant export & négociation', country: 'Cameroun', hue: 25, bio: 'Spécialiste du commerce international, il guide les exportateurs dans la négociation, la logistique et la conformité douanière.' },
  { id: 'i5', name: 'Claire Dubois', title: 'Coach en leadership & dirigeante RH', country: 'France', hue: 280, bio: 'Dirigeante RH et coach certifiée, Claire forme les dirigeants à manager des équipes multiculturelles et à piloter le changement.' },
]

export const COURSES: Course[] = [
  { id: 'c1', title: 'Lancer son entreprise en 90 jours', instructorId: 'i1', access: 'free', duration: '6 h 30', level: 'Débutant', category: 'Entrepreneuriat', hue: 215, students: 1284, published: true,
    description: 'Un parcours pas à pas pour passer de l’idée à une entreprise structurée : validation du marché, offre, statut juridique et premiers clients en trois mois.',
    objectives: ['Valider son idée auprès de vrais clients', 'Construire une offre claire et un premier modèle économique', 'Choisir le statut juridique adapté à son pays', 'Définir un plan d’action sur 90 jours'],
    program: [{ title: 'De l’idée à l’opportunité', lessons: 4, duration: '45 min' }, { title: 'Étudier son marché', lessons: 5, duration: '1 h' }, { title: 'Construire son offre', lessons: 4, duration: '50 min' }, { title: 'Modèle économique', lessons: 5, duration: '1 h' }, { title: 'Cadre juridique et administratif', lessons: 4, duration: '45 min' }, { title: 'Premiers clients', lessons: 5, duration: '1 h' }, { title: 'Organisation et outils', lessons: 3, duration: '40 min' }, { title: 'Plan d’action 90 jours', lessons: 3, duration: '30 min' }] },
  { id: 'c2', title: 'Les fondamentaux du business plan', instructorId: 'i1', access: 'free', duration: '4 h 15', level: 'Débutant', category: 'Entrepreneuriat', hue: 195, students: 962, published: true,
    description: 'Apprenez à rédiger un business plan crédible, lisible par un banquier comme par un investisseur, avec des modèles prêts à l’emploi.',
    objectives: ['Structurer un business plan en 10 sections', 'Construire des prévisions financières réalistes', 'Présenter son projet en 5 minutes'],
    program: [{ title: 'Anatomie d’un business plan', lessons: 3, duration: '35 min' }, { title: 'Marché et concurrence', lessons: 4, duration: '45 min' }, { title: 'Prévisions financières', lessons: 6, duration: '1 h 20' }, { title: 'Le pitch', lessons: 4, duration: '40 min' }, { title: 'Atelier de relecture', lessons: 2, duration: '55 min' }] },
  { id: 'c3', title: 'Marketing digital pour PME africaines', instructorId: 'i2', access: 'free', duration: '5 h 40', level: 'Intermédiaire', category: 'Marketing', hue: 330, students: 1105, published: true,
    description: 'Réseaux sociaux, WhatsApp Business, publicité mobile et mesure : construisez une présence digitale efficace avec un petit budget.',
    objectives: ['Définir sa cible et sa promesse', 'Animer ses réseaux sans y passer sa vie', 'Lancer une première campagne payante rentable', 'Suivre les bons indicateurs'],
    program: [{ title: 'Stratégie digitale', lessons: 4, duration: '50 min' }, { title: 'Contenu et réseaux sociaux', lessons: 6, duration: '1 h 20' }, { title: 'WhatsApp Business & vente conversationnelle', lessons: 4, duration: '55 min' }, { title: 'Publicité en ligne', lessons: 5, duration: '1 h 10' }, { title: 'Mesurer et optimiser', lessons: 4, duration: '45 min' }, { title: 'Plan éditorial', lessons: 3, duration: '40 min' }, { title: 'Études de cas', lessons: 2, duration: '30 min' }] },
  { id: 'c4', title: 'Financer sa croissance : subventions, capital et dette', instructorId: 'i3', access: 'premium', price: '49 €', duration: '7 h', level: 'Intermédiaire', category: 'Finance', hue: 150, students: 486, published: true,
    description: 'Cartographie des sources de financement disponibles en Afrique et dans la diaspora, et méthode pour monter des dossiers qui aboutissent.',
    objectives: ['Identifier le financement adapté à son stade', 'Préparer une data room et un dossier investisseur', 'Négocier les termes d’un financement', 'Réduire le coût du capital'],
    program: [{ title: 'Panorama du financement', lessons: 4, duration: '55 min' }, { title: 'Subventions et appels à projets', lessons: 5, duration: '1 h 10' }, { title: 'Dette et microfinance', lessons: 4, duration: '50 min' }, { title: 'Levée de fonds', lessons: 6, duration: '1 h 30' }, { title: 'Valorisation', lessons: 4, duration: '55 min' }, { title: 'Négociation', lessons: 4, duration: '50 min' }, { title: 'Atelier dossier', lessons: 3, duration: '50 min' }] },
  { id: 'c5', title: 'Négociation commerciale & export', instructorId: 'i4', access: 'premium', price: '39 €', duration: '5 h 20', level: 'Intermédiaire', category: 'Commerce', hue: 25, students: 391, published: true,
    description: 'Techniques de négociation, contrats, Incoterms et logistique pour développer vos ventes hors de vos frontières.',
    objectives: ['Préparer et mener une négociation', 'Comprendre les Incoterms et la logistique', 'Sécuriser ses paiements à l’export'],
    program: [{ title: 'Préparer sa négociation', lessons: 4, duration: '50 min' }, { title: 'Techniques et posture', lessons: 5, duration: '1 h' }, { title: 'Contrats et Incoterms', lessons: 5, duration: '1 h 10' }, { title: 'Logistique et douane', lessons: 4, duration: '55 min' }, { title: 'Moyens de paiement', lessons: 3, duration: '45 min' }, { title: 'Simulation', lessons: 2, duration: '40 min' }] },
  { id: 'c6', title: 'Leadership et management d’équipes multiculturelles', instructorId: 'i5', access: 'premium', price: '45 €', duration: '6 h', level: 'Avancé', category: 'Leadership', hue: 280, students: 322, published: true,
    description: 'Fédérez des équipes diverses, déléguez efficacement et conduisez le changement avec posture et méthode.',
    objectives: ['Clarifier sa posture de dirigeant', 'Déléguer et motiver', 'Conduire un changement d’organisation', 'Gérer les conflits'],
    program: [{ title: 'Posture de leader', lessons: 4, duration: '55 min' }, { title: 'Communication managériale', lessons: 5, duration: '1 h' }, { title: 'Déléguer et suivre', lessons: 4, duration: '50 min' }, { title: 'Équipes multiculturelles', lessons: 4, duration: '55 min' }, { title: 'Conduite du changement', lessons: 5, duration: '1 h 10' }, { title: 'Conflits', lessons: 3, duration: '40 min' }] },
  { id: 'c7', title: 'Piloter sa PME : comptabilité et trésorerie', instructorId: 'i3', access: 'premium', price: '35 €', duration: '4 h 50', level: 'Débutant', category: 'Finance', hue: 175, students: 540, published: true,
    description: 'Lire ses comptes, suivre sa trésorerie et anticiper les tensions : les bases financières que tout dirigeant doit maîtriser.',
    objectives: ['Lire un compte de résultat et un bilan', 'Construire un plan de trésorerie', 'Fixer ses prix en connaissant ses marges'],
    program: [{ title: 'Les états financiers', lessons: 5, duration: '1 h' }, { title: 'Marges et seuil de rentabilité', lessons: 4, duration: '50 min' }, { title: 'Trésorerie', lessons: 5, duration: '1 h 10' }, { title: 'Fiscalité simplifiée', lessons: 3, duration: '45 min' }, { title: 'Tableau de bord', lessons: 3, duration: '45 min' }] },
  { id: 'c8', title: 'Masterclass investisseurs : préparer sa levée de fonds', instructorId: 'i3', access: 'vip', price: '149 €', duration: '9 h', level: 'Avancé', category: 'Finance', hue: 45, students: 98, published: true,
    description: 'Un programme exclusif avec des investisseurs en activité : pitch, due diligence, term sheet et relations post-levée.',
    objectives: ['Construire un pitch deck qui convainc', 'Anticiper la due diligence', 'Comprendre et négocier une term sheet', 'Gérer ses investisseurs après la levée'],
    program: [{ title: 'Ce que cherchent les investisseurs', lessons: 4, duration: '1 h' }, { title: 'Pitch deck', lessons: 5, duration: '1 h 20' }, { title: 'Due diligence', lessons: 4, duration: '1 h' }, { title: 'Term sheet', lessons: 5, duration: '1 h 30' }, { title: 'Pitch en direct avec feedback', lessons: 3, duration: '2 h' }, { title: 'Après la levée', lessons: 3, duration: '1 h 10' }] },
  { id: 'c9', title: 'Programme d’accélération internationale', instructorId: 'i4', access: 'vip', price: '199 €', duration: '12 h', level: 'Avancé', category: 'Croissance', hue: 5, students: 64, published: true,
    description: 'Douze semaines pour structurer votre expansion régionale : choix des marchés, partenaires locaux, organisation et financement.',
    objectives: ['Sélectionner ses marchés prioritaires', 'Bâtir un réseau de partenaires locaux', 'Adapter son offre et son organisation', 'Piloter la croissance multi-pays'],
    program: [{ title: 'Diagnostic de maturité', lessons: 3, duration: '1 h' }, { title: 'Choix des marchés', lessons: 4, duration: '1 h 30' }, { title: 'Partenaires et distribution', lessons: 5, duration: '2 h' }, { title: 'Organisation multi-pays', lessons: 5, duration: '2 h' }, { title: 'Financement de l’expansion', lessons: 4, duration: '1 h 30' }, { title: 'Plan de déploiement', lessons: 4, duration: '2 h' }] },
  { id: 'c10', title: 'Mentorat stratégique : cohorte GCAP11', instructorId: 'i1', access: 'vip', price: '249 €', duration: '10 h', level: 'Tous niveaux', category: 'Mentorat', hue: 255, students: 40, published: true,
    description: 'Un accompagnement en petit groupe avec suivi individuel, sessions de co-développement et accès à un réseau de mentors.',
    objectives: ['Clarifier sa vision à 3 ans', 'Résoudre ses blocages stratégiques en groupe', 'Bénéficier d’un mentor dédié', 'Construire des alliances au sein de la cohorte'],
    program: [{ title: 'Lancement et objectifs', lessons: 2, duration: '1 h' }, { title: 'Vision et stratégie', lessons: 4, duration: '2 h' }, { title: 'Co-développement', lessons: 4, duration: '3 h' }, { title: 'Sessions mentors', lessons: 4, duration: '2 h' }, { title: 'Bilan et suite', lessons: 2, duration: '2 h' }] },
]

export const RESOURCES: Resource[] = [
  { id: 'r1', title: 'Guide de bienvenue GCAP11', type: 'guide', access: 'free', author: 'Équipe GCAP', date: '2026-10-02', meta: '24 pages', tags: ['Intégration', 'Communauté'], views: 2310, published: true, hue: 215, description: 'Tout ce qu’il faut savoir pour tirer le meilleur de la plateforme : fonctionnement, règles de la communauté, bonnes pratiques de réseautage.' },
  { id: 'r2', title: 'Modèle de business plan (Word + Excel)', type: 'pdf', access: 'free', author: 'Dr Mariam Sylla', date: '2026-10-14', meta: 'PDF · 18 pages', tags: ['Entrepreneuriat', 'Modèles'], views: 1840, published: true, hue: 195, description: 'Un modèle complet et commenté pour rédiger votre business plan, accompagné d’un tableur de prévisions financières sur 3 ans.' },
  { id: 'r3', title: 'Conférence d’ouverture GCAP11 — replay', type: 'replay', access: 'free', author: 'Comité GCAP11', date: '2026-09-20', meta: '1 h 42 · Vidéo', tags: ['Conférence', 'Vision'], views: 3120, published: true, hue: 255, description: 'Replay de la conférence d’ouverture : vision du programme, témoignages d’anciens participants et annonce de la feuille de route 2026-2027.' },
  { id: 'r4', title: 'Réussir sa première vente B2B', type: 'video', access: 'free', author: 'Patrick Onana', date: '2026-11-05', meta: '28 min · Vidéo', tags: ['Vente', 'B2B'], views: 954, published: true, hue: 25, description: 'Une méthode simple en cinq étapes pour décrocher votre premier contrat entreprise, avec des scripts de prospection.' },
  { id: 'r5', title: 'Checklist de création d’entreprise par pays', type: 'edu', access: 'free', author: 'Équipe GCAP', date: '2026-11-18', meta: 'Fiches interactives', tags: ['Juridique', 'Création'], views: 1432, published: true, hue: 160, description: 'Des fiches pays synthétiques : étapes, délais, coûts indicatifs et organismes de référence pour immatriculer son entreprise.' },
  { id: 'r6', title: 'Boîte à outils du pitch investisseur', type: 'pdf', access: 'premium', author: 'Nadia El Fassi', date: '2026-11-22', meta: 'PDF · 32 pages', tags: ['Financement', 'Pitch'], views: 612, published: true, hue: 340, description: 'Trame de pitch deck, exemples annotés, questions types d’investisseurs et grille d’auto-évaluation de votre dossier.' },
  { id: 'r7', title: 'Atelier : fixer ses prix sans perdre ses clients', type: 'video', access: 'premium', author: 'Jean-Baptiste Mensah', date: '2026-11-27', meta: '54 min · Vidéo', tags: ['Prix', 'Marketing'], views: 488, published: true, hue: 330, description: 'Comment choisir un positionnement prix, justifier sa valeur et gérer la négociation tarifaire avec vos clients.' },
  { id: 'r8', title: 'Panorama des financements 2026 en Afrique', type: 'guide', access: 'premium', author: 'Nadia El Fassi', date: '2026-12-01', meta: '46 pages', tags: ['Financement', 'Étude'], views: 701, published: true, hue: 150, description: 'Étude actualisée : fonds, programmes, banques de développement et dispositifs de la diaspora, avec critères d’éligibilité.' },
  { id: 'r9', title: 'Table ronde : entreprendre depuis la diaspora — replay', type: 'replay', access: 'premium', author: 'Comité GCAP11', date: '2026-10-28', meta: '1 h 15 · Vidéo', tags: ['Diaspora', 'Table ronde'], views: 877, published: true, hue: 280, description: 'Quatre entrepreneurs partagent leur expérience de création d’activité entre l’Europe, l’Amérique du Nord et l’Afrique.' },
  { id: 'r10', title: 'Pack de contrats types pour PME', type: 'pdf', access: 'premium', author: 'Cabinet partenaire GCAP', date: '2026-11-10', meta: 'PDF · 40 pages', tags: ['Juridique', 'Contrats'], views: 530, published: true, hue: 175, description: 'Contrat de prestation, CGV, accord de confidentialité, contrat d’agent commercial : modèles adaptables et commentés.' },
  { id: 'r11', title: 'Étude exclusive : les 50 PME qui montent', type: 'guide', access: 'vip', author: 'Observatoire GCAP', date: '2026-12-03', meta: '68 pages', tags: ['Étude', 'Tendances'], views: 214, published: true, hue: 45, description: 'Analyse approfondie de 50 PME à forte croissance du réseau, leurs leviers, leurs erreurs et leurs indicateurs clés.' },
  { id: 'r12', title: 'Session privée avec des investisseurs — replay', type: 'replay', access: 'vip', author: 'Comité GCAP11', date: '2026-11-30', meta: '2 h 05 · Vidéo', tags: ['Investisseurs', 'Q&R'], views: 176, published: true, hue: 5, description: 'Enregistrement d’une session de questions-réponses réservée aux membres VIP avec trois investisseurs en activité.' },
  { id: 'r13', title: 'Playbook d’expansion régionale', type: 'edu', access: 'vip', author: 'Patrick Onana', date: '2026-11-15', meta: '12 modules interactifs', tags: ['Expansion', 'Stratégie'], views: 142, published: true, hue: 20, description: 'Un parcours interactif pour planifier votre entrée sur un nouveau marché : checklists, matrices de décision et études de cas.' },
  { id: 'r14', title: 'Notes de travail : tendances 2027 (brouillon)', type: 'guide', access: 'premium', author: 'Observatoire GCAP', date: '2026-12-06', meta: '15 pages', tags: ['Tendances'], views: 0, published: false, hue: 100, description: 'Document en préparation, non encore publié aux membres.' },
]

export const MEMBERS: Member[] = [
  { id: 'm1', name: 'Fatoumata Diop', country: 'Sénégal', city: 'Dakar', title: 'Directrice générale', company: 'Teranga Foods', sector: 'Agro-industrie', hue: 28, since: 'Mars 2026', email: 'f.diop@teranga-foods.example', website: 'https://www.teranga-foods.example',
    project: 'Transformation et export de produits locaux (bissap, fonio, baobab) vers l’Europe et l’Amérique du Nord, avec un réseau de 300 productrices.', bio: 'Fatoumata a bâti Teranga Foods autour de coopératives de femmes. Elle cherche des distributeurs en Europe.' },
  { id: 'm2', name: 'Kwame Asante', country: 'Togo', city: 'Lomé', title: 'Fondateur', company: 'SolarKit Afrique', sector: 'Énergie & Environnement', hue: 48, since: 'Avril 2026', email: 'k.asante@solarkit.example', website: 'https://www.solarkit.example',
    project: 'Kits solaires domestiques en pay-as-you-go pour les zones rurales, avec paiement par mobile money.', bio: 'Ingénieur de formation, Kwame déploie des kits solaires dans 4 pays et cherche des financements de croissance.' },
  { id: 'm3', name: 'Estelle Nguema', country: 'Gabon', city: 'Libreville', title: 'Cheffe de projet digital', company: 'Nguema Conseil', sector: 'Conseil & Services', hue: 330, since: 'Mars 2026', email: 'e.nguema@nguema-conseil.example', website: 'https://www.nguema-conseil.example',
    project: 'Conseil en organisation et digitalisation des administrations et PME d’Afrique centrale.', bio: 'Dix ans d’expérience dans la transformation digitale. Disponible pour des missions de conseil.' },
  { id: 'm4', name: 'Moussa Traoré', country: 'Côte d’Ivoire', city: 'Abidjan', title: 'CEO', company: 'PayLagune', sector: 'Finance & Impact', hue: 200, since: 'Février 2026', email: 'm.traore@paylagune.example', website: 'https://www.paylagune.example',
    project: 'Solution de paiement mobile et d’encaissement pour les commerçants informels, avec crédit de trésorerie intégré.', bio: 'Fintech en phase d’amorçage, 12 000 commerçants actifs. Recherche partenaires bancaires et investisseurs.' },
  { id: 'm5', name: 'Léa Mbarga', country: 'Cameroun', city: 'Douala', title: 'Fondatrice', company: 'Atelier Mbarga', sector: 'Mode & Artisanat', hue: 350, since: 'Mai 2026', email: 'l.mbarga@atelier-mbarga.example', website: 'https://www.atelier-mbarga.example',
    project: 'Maison de mode utilisant des tissus tissés localement, vendue en ligne et en boutiques partenaires à Paris et Bruxelles.', bio: 'Créatrice de mode engagée pour un artisanat durable, elle cherche un partenaire logistique en Europe.' },
  { id: 'm6', name: 'Dr Idriss Benali', country: 'Maroc', city: 'Casablanca', title: 'Médecin & entrepreneur', company: 'MediLink Maghreb', sector: 'Santé & Bien-être', hue: 170, since: 'Mars 2026', email: 'i.benali@medilink.example', website: 'https://www.medilink.example',
    project: 'Plateforme de téléconsultation reliant patients et spécialistes entre le Maghreb et l’Afrique subsaharienne.', bio: 'Médecin urgentiste devenu entrepreneur, Idriss construit un réseau de téléconsultation.' },
  { id: 'm7', name: 'Sandrine Kabasele', country: 'RD Congo', city: 'Kinshasa', title: 'Directrice pédagogique', company: 'Académie Lisanga', sector: 'Éducation & Formation', hue: 262, since: 'Juin 2026', email: 's.kabasele@lisanga.example', website: 'https://www.lisanga.example',
    project: 'Centre de formation professionnelle en ligne et en présentiel pour jeunes entrepreneurs et artisans.', bio: 'Formatrice passionnée, elle développe des parcours certifiants en lien avec les entreprises locales.' },
  { id: 'm8', name: 'Yann Adjovi', country: 'Bénin', city: 'Cotonou', title: 'Cofondateur', company: 'Agri-Drone Bénin', sector: 'Numérique & Tech', hue: 130, since: 'Avril 2026', email: 'y.adjovi@agridrone.example', website: 'https://www.agridrone.example',
    project: 'Cartographie par drones et conseils agronomiques pour optimiser les rendements des exploitations cotonnières.', bio: 'Ingénieur agronome et pilote de drone, Yann lève son premier tour de financement.' },
  { id: 'm9', name: 'Camille Rousseau', country: 'France', city: 'Lyon', title: 'Consultante export', company: 'Cap Afrique Export', sector: 'Commerce & Export', hue: 222, since: 'Mars 2026', email: 'c.rousseau@capafrique.example', website: 'https://www.capafrique.example',
    project: 'Accompagnement de PME françaises et africaines pour structurer leurs échanges commerciaux transcontinentaux.', bio: 'Dix ans en banque de financement du commerce international, désormais consultante indépendante.' },
  { id: 'm10', name: 'Oumar Ndiaye', country: 'Sénégal', city: 'Saint-Louis', title: 'Gérant', company: 'Fleuve Pêche & Co', sector: 'Agro-industrie', hue: 190, since: 'Mai 2026', email: 'o.ndiaye@fleuvepeche.example', website: 'https://www.fleuvepeche.example',
    project: 'Chaîne du froid et valorisation de la pêche artisanale, avec traçabilité numérique pour l’export.', bio: 'Il cherche des partenaires équipementiers et des acheteurs institutionnels.' },
  { id: 'm11', name: 'Aïcha Bouzid', country: 'Canada', city: 'Montréal', title: 'Directrice des partenariats', company: 'Diaspora Invest Montréal', sector: 'Finance & Impact', hue: 300, since: 'Février 2026', email: 'a.bouzid@diasporainvest.example', website: 'https://www.diasporainvest.example',
    project: 'Réseau d’investisseurs de la diaspora canadienne finançant des PME africaines en amorçage.', bio: 'Elle met en relation investisseurs diaspora et entrepreneurs, et cherche des projets prêts à lever.' },
  { id: 'm12', name: 'Christian Eyenga', country: 'Cameroun', city: 'Yaoundé', title: 'Responsable innovation', company: 'EyeTech Solutions', sector: 'Numérique & Tech', hue: 85, since: 'Juillet 2026', email: 'c.eyenga@eyetech.example', website: 'https://www.eyetech.example',
    project: 'Développement d’applications mobiles légères pour la gestion de stocks et la facturation des petits commerces.', bio: 'Développeur full-stack, il recherche des partenaires de distribution pour son application.' },
  { id: 'm13', name: 'Mariama Camara', country: 'Côte d’Ivoire', city: 'Bouaké', title: 'Directrice', company: 'Cacao Équitable CI', sector: 'Agro-industrie', hue: 15, since: 'Mars 2026', email: 'm.camara@cacao-equitable.example', website: 'https://www.cacao-equitable.example',
    project: 'Coopérative de cacao biologique avec chocolaterie locale et vente directe à des artisans chocolatiers en Europe.', bio: 'Elle structure une filière cacao équitable et recherche des acheteurs engagés.' },
  { id: 'm14', name: 'Thomas Lefèvre', country: 'France', city: 'Paris', title: 'Associé', company: 'Lefèvre & Associés', sector: 'Conseil & Services', hue: 240, since: 'Avril 2026', email: 't.lefevre@lefevre-associes.example', website: 'https://www.lefevre-associes.example',
    project: 'Cabinet d’avocats d’affaires spécialisé dans l’accompagnement juridique des investissements France–Afrique.', bio: 'Avocat en droit des affaires, il propose des permanences juridiques aux membres.' },
]

export const POSTS: Post[] = [
  { id: 'p1', authorName: 'Comité GCAP11', authorTitle: 'Équipe organisatrice', authorHue: 215, kind: 'announcement', when: 'Il y a 2 h', likes: 86, liked: false, pinned: true,
    content: '📣 Rendez-vous le 18 décembre à 18 h (GMT) pour la grande rencontre en ligne de fin d’année : bilan de la cohorte, annonce des projets à l’honneur et ouverture des inscriptions au programme de mentorat 2027. Le lien de connexion sera partagé 48 h avant.',
    comments: [{ id: 'c1', author: 'Fatoumata Diop', text: 'Hâte d’y être ! Merci à toute l’équipe.', when: 'Il y a 1 h' }, { id: 'c2', author: 'Kwame Asante', text: 'Y aura-t-il un replay pour ceux qui ne peuvent pas se connecter ?', when: 'Il y a 45 min' }] },
  { id: 'p2', authorName: 'Aïcha Bouzid', authorTitle: 'Diaspora Invest Montréal', authorHue: 300, kind: 'opportunity', when: 'Il y a 5 h', likes: 41, liked: false,
    content: 'Opportunité : notre réseau d’investisseurs ouvre un appel à candidatures pour 5 PME africaines en phase d’amorçage (tickets de 20 à 80 k€). Secteurs prioritaires : agro-industrie, énergie, santé. Dossier simplifié en 3 pages, réponse sous 30 jours.',
    comments: [{ id: 'c3', author: 'Yann Adjovi', text: 'Très intéressé pour Agri-Drone, je vous écris en message privé.', when: 'Il y a 3 h' }] },
  { id: 'p3', authorName: 'Moussa Traoré', authorTitle: 'PayLagune', authorHue: 200, kind: 'partnership', when: 'Hier', likes: 27, liked: false,
    content: 'Recherche de partenaires : nous cherchons une banque ou une institution de microfinance en Guinée et au Mali pour déployer notre solution d’encaissement mobile. Intégration technique simple, modèle de revenus partagés.',
    comments: [] },
  { id: 'p4', authorName: 'Léa Mbarga', authorTitle: 'Atelier Mbarga', authorHue: 350, kind: 'post', when: 'Hier', likes: 63, liked: true,
    content: 'Petite victoire : notre collection capsule vient d’être sélectionnée par une boutique concept store à Bruxelles 🎉 Merci à celles et ceux qui m’ont conseillée sur la logistique lors de la dernière session de réseautage. Cette communauté est précieuse !',
    comments: [{ id: 'c4', author: 'Camille Rousseau', text: 'Bravo Léa ! Je peux t’aider sur les formalités douanières si besoin.', when: 'Hier' }, { id: 'c5', author: 'Estelle Nguema', text: 'Félicitations, très belle nouvelle 👏', when: 'Hier' }] },
  { id: 'p5', authorName: 'Dr Idriss Benali', authorTitle: 'MediLink Maghreb', authorHue: 170, kind: 'post', when: 'Il y a 2 jours', likes: 34, liked: false,
    content: 'Question à la communauté : quelles solutions utilisez-vous pour sécuriser les données de vos clients (conformité RGPD et lois locales) ? Je prépare l’architecture de notre plateforme et j’aimerais profiter de vos retours d’expérience.',
    comments: [{ id: 'c6', author: 'Christian Eyenga', text: 'Nous utilisons un hébergement régional avec chiffrement de bout en bout. Je t’envoie notre checklist.', when: 'Il y a 2 jours' }] },
  { id: 'p6', authorName: 'Comité GCAP11', authorTitle: 'Équipe organisatrice', authorHue: 215, kind: 'announcement', when: 'Il y a 3 jours', likes: 52, liked: false,
    content: 'Nouvelle formation disponible : « Financer sa croissance : subventions, capital et dette », par Nadia El Fassi. Accessible aux membres Premium et VIP. Les 20 premiers inscrits profiteront d’une séance de questions-réponses en direct.',
    comments: [] },
]

export const CONSULTANTS: Consultant[] = [
  { id: 'k1', name: 'Me Fatou Ndiaye', title: 'Avocate d’affaires', hue: 280, rating: 4.9, sessions: 212, duration: '45 min', price: '60 €', active: true,
    expertise: ['Droit des sociétés', 'Contrats', 'Investissements'], bio: 'Spécialiste du droit des affaires OHADA, elle sécurise la création et le financement de votre entreprise.',
    slots: [{ id: 's1', label: 'Ven. 11 déc. · 10:00' }, { id: 's2', label: 'Ven. 11 déc. · 15:30' }, { id: 's3', label: 'Lun. 14 déc. · 09:00' }, { id: 's4', label: 'Mar. 15 déc. · 17:00', vip: true }] },
  { id: 'k2', name: 'Jean-Baptiste Mensah', title: 'Stratégie marketing & marque', hue: 160, rating: 4.8, sessions: 187, duration: '60 min', price: '75 €', active: true,
    expertise: ['Marketing digital', 'Branding', 'Acquisition client'], bio: 'Il audite votre positionnement et construit avec vous un plan marketing réaliste et mesurable.',
    slots: [{ id: 's1', label: 'Jeu. 10 déc. · 14:00' }, { id: 's2', label: 'Sam. 12 déc. · 11:00' }, { id: 's3', label: 'Lun. 14 déc. · 16:00' }] },
  { id: 'k3', name: 'Nadia El Fassi', title: 'Financement & levée de fonds', hue: 340, rating: 5.0, sessions: 134, duration: '60 min', price: '120 €', active: true,
    expertise: ['Levée de fonds', 'Business plan', 'Valorisation'], bio: 'Elle relit votre dossier investisseur, challenge vos hypothèses financières et prépare votre pitch.',
    slots: [{ id: 's1', label: 'Mer. 16 déc. · 10:00', vip: true }, { id: 's2', label: 'Jeu. 17 déc. · 15:00' }, { id: 's3', label: 'Ven. 18 déc. · 09:30', vip: true }] },
  { id: 'k4', name: 'Patrick Onana', title: 'Export & développement commercial', hue: 25, rating: 4.7, sessions: 158, duration: '45 min', price: '65 €', active: true,
    expertise: ['Export', 'Négociation', 'Logistique'], bio: 'Il vous aide à ouvrir de nouveaux marchés et à sécuriser vos opérations d’export de bout en bout.',
    slots: [{ id: 's1', label: 'Ven. 11 déc. · 12:00' }, { id: 's2', label: 'Mar. 15 déc. · 10:30' }, { id: 's3', label: 'Mer. 16 déc. · 14:30' }] },
  { id: 'k5', name: 'Claire Dubois', title: 'Coaching dirigeants & RH', hue: 300, rating: 4.9, sessions: 96, duration: '50 min', price: '80 €', active: true,
    expertise: ['Leadership', 'Recrutement', 'Management'], bio: 'Coach certifiée, elle accompagne les dirigeants dans la structuration et la motivation de leurs équipes.',
    slots: [{ id: 's1', label: 'Jeu. 10 déc. · 18:00' }, { id: 's2', label: 'Sam. 12 déc. · 09:30' }, { id: 's3', label: 'Mer. 16 déc. · 18:30' }] },
  { id: 'k6', name: 'Samuel Okafor', title: 'Transformation digitale & Tech', hue: 195, rating: 4.8, sessions: 121, duration: '45 min', price: '70 €', active: true,
    expertise: ['Produit digital', 'Architecture logicielle', 'Cybersécurité'], bio: 'CTO en série, il aide à cadrer un produit digital, choisir ses outils et structurer une équipe technique.',
    slots: [{ id: 's1', label: 'Lun. 14 déc. · 13:00' }, { id: 's2', label: 'Mar. 15 déc. · 19:00' }, { id: 's3', label: 'Jeu. 17 déc. · 11:00', vip: true }] },
]

export const PARTICIPANTS: Participant[] = [
  { id: 'pa1', name: 'Amina Koné', email: 'rougatech@gmail.com', phone: '+225 07 00 00 01 01', status: 'Officiel', activation: 'Activé' },
  { id: 'pa2', name: 'Fatoumata Diop', email: 'f.diop@teranga-foods.example', phone: '+221 77 000 12 34', status: 'Officiel', activation: 'Activé' },
  { id: 'pa3', name: 'Kwame Asante', email: 'k.asante@solarkit.example', phone: '+228 90 00 45 67', status: 'Officiel', activation: 'Activé' },
  { id: 'pa4', name: 'Estelle Nguema', email: 'e.nguema@nguema-conseil.example', phone: '+241 06 00 78 90', status: 'Officiel', activation: 'Code envoyé' },
  { id: 'pa5', name: 'Brice Tchoumi', email: 'b.tchoumi@exemple.example', phone: '+237 6 70 00 11 22', status: 'Officiel', activation: 'Non activé' },
  { id: 'pa6', name: 'Nora Haddad', email: 'n.haddad@exemple.example', phone: '+212 6 00 00 33 44', status: 'Invité', activation: 'Code envoyé' },
  { id: 'pa7', name: 'Pascal Gnonlonfoun', email: 'p.gnonlonfoun@exemple.example', phone: '+229 97 00 55 66', status: 'Officiel', activation: 'Non activé' },
  { id: 'pa8', name: 'Rose-Marie Lukusa', email: 'rm.lukusa@exemple.example', phone: '+243 81 000 77 88', status: 'Liste d’attente', activation: 'Non activé' },
  { id: 'pa9', name: 'Hugo Martin', email: 'h.martin@exemple.example', phone: '+33 6 00 00 99 00', status: 'Invité', activation: 'Suspendu' },
]

export const CODES: ActivationCode[] = [
  { code: 'GCAP-7K4M-92QX', participant: 'Fatoumata Diop', status: 'Utilisé', date: '12 mars 2026' },
  { code: 'GCAP-3PZ8-44LD', participant: 'Kwame Asante', status: 'Utilisé', date: '03 avr. 2026' },
  { code: 'GCAP-9TR2-71HB', participant: 'Estelle Nguema', status: 'Non utilisé', date: 'Envoyé le 02 déc. 2026' },
  { code: 'GCAP-5WN6-08CE', participant: 'Nora Haddad', status: 'Non utilisé', date: 'Envoyé le 05 déc. 2026' },
  { code: 'GCAP-2BQ1-63VA', participant: 'Brice Tchoumi', status: 'Expiré', date: 'Expiré le 30 nov. 2026' },
]

export const REQUESTS: AccessRequest[] = [
  { id: 'rq1', name: 'Salimata Coulibaly', email: 's.coulibaly@exemple.example', country: 'Côte d’Ivoire', date: '07 déc. 2026', inList: true, status: 'pending', message: 'Participante à la session de Dakar, je n’ai pas reçu mon code d’activation.' },
  { id: 'rq2', name: 'David Hounkpatin', email: 'd.hounkpatin@exemple.example', country: 'Bénin', date: '06 déc. 2026', inList: false, status: 'pending', message: 'Invité par un membre du réseau, je souhaite rejoindre la communauté.' },
  { id: 'rq3', name: 'Aminata Sow', email: 'a.sow@exemple.example', country: 'Sénégal', date: '04 déc. 2026', inList: true, status: 'approved', message: 'Participante officielle GCAP11, code présenté et validé.' },
  { id: 'rq4', name: 'Marc Dupont', email: 'm.dupont@exemple.example', country: 'France', date: '02 déc. 2026', inList: false, status: 'rejected', message: 'Aucune correspondance avec la liste officielle des participants.' },
]

export const ADMIN_MEMBERS: AdminMember[] = [
  { id: 'am1', name: 'Amina Koné', email: 'rougatech@gmail.com', plan: 'standard', joined: '10 mars 2026', lastSeen: 'Aujourd’hui', status: 'Actif' },
  { id: 'am2', name: 'Fatoumata Diop', email: 'f.diop@teranga-foods.example', plan: 'vip', joined: '12 mars 2026', lastSeen: 'Aujourd’hui', status: 'Actif' },
  { id: 'am3', name: 'Kwame Asante', email: 'k.asante@solarkit.example', plan: 'premium', joined: '03 avr. 2026', lastSeen: 'Hier', status: 'Actif' },
  { id: 'am4', name: 'Moussa Traoré', email: 'm.traore@paylagune.example', plan: 'premium', joined: '21 fév. 2026', lastSeen: 'Il y a 3 jours', status: 'Actif' },
  { id: 'am5', name: 'Léa Mbarga', email: 'l.mbarga@atelier-mbarga.example', plan: 'standard', joined: '09 mai 2026', lastSeen: 'Hier', status: 'Actif' },
  { id: 'am6', name: 'Hugo Martin', email: 'h.martin@exemple.example', plan: 'standard', joined: '18 juin 2026', lastSeen: 'Il y a 2 semaines', status: 'Suspendu' },
  { id: 'am7', name: 'Aïcha Bouzid', email: 'a.bouzid@diasporainvest.example', plan: 'vip', joined: '14 fév. 2026', lastSeen: 'Aujourd’hui', status: 'Actif' },
]

export const PLANS = [
  { id: 'standard' as const, name: 'Membre Standard', tagline: 'L’essentiel pour rejoindre la communauté', illustrative: '0 € / mois', features: ['Accès aux ressources GCAP de base', 'Accès à l’annuaire des membres', 'Accès à la communauté'] },
  { id: 'premium' as const, name: 'Membre Premium', tagline: 'Pour accélérer votre développement', illustrative: '19 € / mois', features: ['Tous les avantages Standard', 'Ressources Premium', 'Formations en ligne sélectionnées'], highlight: true },
  { id: 'vip' as const, name: 'Membre VIP', tagline: 'L’expérience complète, en priorité', illustrative: '49 € / mois', features: ['Tous les avantages Premium', 'Formations exclusives', 'Contenus VIP', 'Options de consultation prioritaires'] },
]

export const MONTHLY_SIGNUPS = [
  { m: 'Juil.', v: 34 }, { m: 'Août', v: 48 }, { m: 'Sept.', v: 92 }, { m: 'Oct.', v: 71 }, { m: 'Nov.', v: 63 }, { m: 'Déc.', v: 29 },
]
