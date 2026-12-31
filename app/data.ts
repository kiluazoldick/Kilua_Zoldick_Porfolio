type Project = { name: string; description: string; link: string; video: string; id: string }
type WorkExperience = { company: string; title: string; start: string; end: string; link: string; id: string }
type BlogPost = { title: string; description: string; link: string; uid: string }
type SocialLink = { label: string; link: string }
type Venture = { name: string; role: string; description: string; link: string; tag: string; id: string }
type ShowcaseProject = { name: string; tag: string; description: string; image: string; link: string; repo: string; year: string; id: string }

export const GITHUB_USERNAME = 'kiluazoldick'
export const CV_URL = '/cv.pdf'
export const HERO = {
  name: 'Kilua Zoldick',
  headline: 'Je transforme des idées ambitieuses en produits digitaux utiles.',
  subline: 'Développeur front-end, designer UI/UX et entrepreneur basé à Douala. Je conçois des expériences rapides, claires et prêtes à grandir — de la première interface au produit complet.',
  location: 'Douala, Cameroun',
  status: 'Disponible pour missions & collaborations',
}
export const VENTURES: Venture[] = [
  { name: 'Zoldick Entreprise', role: 'Fondateur & CEO', description: 'Une entreprise digitale qui accompagne les organisations dans la conception de sites, SaaS et outils métier modernes, avec une attention particulière portée à la clarté et aux résultats.', link: 'https://www.zoldickentreprise.com/', tag: 'Studio', id: 'venture-zoldick' },
  { name: 'CorrigeTesCours', role: 'Créateur', description: 'Une app pédagogique qui aide les étudiants à comprendre, corriger et maîtriser leurs cours grâce à une expérience structurée et pratique.', link: 'https://corrigetescours.com', tag: 'Éducation', id: 'venture-corrige' },
  { name: 'eBook Cameroun', role: 'Fondateur & créateur', description: 'Une bibliothèque numérique qui met en lumière les auteurs et les histoires d’ici. Une expérience de lecture simple, locale et accessible sur tous les écrans.', link: 'https://ebookcameroun.com', tag: 'Culture / Média', id: 'venture-ebook' },
  { name: 'M. Impôt', role: 'Projet client · conception digitale', description: 'Une plateforme de ressources juridiques et fiscales pensée pour rendre le droit plus accessible au Cameroun : documents, vidéos éducatives, recherche et veille réunis au même endroit.', link: 'https://mimpot.com', tag: 'EdTech / LegalTech', id: 'venture-mimpot' },
]
export const SHOWCASE: ShowcaseProject[] = [
  { name: 'Orbit', tag: 'Dashboard · Ventes', description: 'Un tableau de bord de ventes pensé pour être lu en un regard : chiffre d’affaires, tendance sur 30 jours, meilleures ventes et commandes récentes.', image: '/projets/orbit.webp', link: 'https://orbit-sandy-six.vercel.app', repo: 'https://github.com/kiluazoldick/Orbit', year: '2026', id: 'showcase-orbit' },
  { name: 'Atelier Nova', tag: 'Studio créatif · Vitrine', description: 'Le site d’un studio créatif entre Douala et Paris : typographie éditoriale, mise en page asymétrique et une identité qui laisse toute la place aux projets.', image: '/projets/atelier-nova.webp', link: 'https://ateliernova-kohl.vercel.app', repo: 'https://github.com/kiluazoldick/Atelier_Nova', year: '2026', id: 'showcase-atelier-nova' },
  { name: 'Flowly', tag: 'SaaS · Automatisation', description: 'Une page de lancement pour un outil qui automatise les tâches répétitives : une promesse lisible en trois lignes et une seule action mise en avant.', image: '/projets/flowly.webp', link: 'https://flowly-seven-lac.vercel.app', repo: 'https://github.com/kiluazoldick/Flowly', year: '2026', id: 'showcase-flowly' },
  { name: '3N Bénin', tag: 'BTP · Site corporate', description: 'Le site vitrine d’une entreprise de construction et de génie civil au Bénin : services, réalisations et demande de devis, avec une hiérarchie pensée pour rassurer.', image: '/projets/3n-benin.webp', link: 'https://3d-benin-design3.vercel.app', repo: 'https://github.com/kiluazoldick/3d-benin-design3', year: '2026', id: 'showcase-3n-benin' },
]
export const PINNED_REPOS = ['BookShelf', 'synerg', 'IRELEC', 'Smart_Todo_List']
export const PROJECTS: Project[] = [
  { name: 'Smart Todo List', description: 'Une expérience de productivité fluide, pensée pour transformer une liste en véritable système de travail.', link: 'https://smart-todo-list-rho.vercel.app/', video: 'https://res.cloudinary.com/dfszxfj7n/video/upload/v1742915710/smarttodo_wzd9bx.mp4', id: 'project1' },
  { name: 'Gaston Shop', description: 'Une vitrine e-commerce moderne conçue pour mettre un catalogue et une marque au premier plan.', link: 'https://gaston-shop.vercel.app/', video: 'https://res.cloudinary.com/dfszxfj7n/video/upload/v1742915718/gastonshop_ngrhdb.mp4', id: 'project2' },
]
export const WORK_EXPERIENCE: WorkExperience[] = [
  { company: 'Zoldick Entreprise', title: 'Fondateur & CEO', start: '2025', end: 'Aujourd’hui', link: 'https://www.zoldickentreprise.com/', id: 'work0' },
  { company: 'Simtech 3D', title: 'Développeur web', start: 'Déc. 2023', end: 'Mai 2024', link: 'https://simtech-3d.com/', id: 'work1' },
  { company: 'Freelance', title: 'Développeur front-end', start: '2021', end: 'Aujourd’hui', link: 'https://github.com/kiluazoldick', id: 'work3' },
]
export const BLOG_POSTS: BlogPost[] = [
  { title: 'Construire un produit digital depuis le Cameroun', description: 'Ce que le terrain, les utilisateurs et la contrainte m’ont appris sur le produit.', link: '/blog/construire-un-produit-digital-depuis-le-cameroun', uid: 'blog-1' },
  { title: 'Mon approche pour créer des interfaces qui convertissent', description: 'Clarté, confiance et détails : les principes derrière une expérience utile.', link: '/blog/interfaces-qui-convertissent', uid: 'blog-2' },
  { title: 'Lancer un projet web sans perdre le fil', description: 'Une méthode simple pour passer de l’idée à une première version solide.', link: '/blog/lancer-un-projet-web-sans-perdre-le-fil', uid: 'blog-3' },
]
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', link: 'https://github.com/kiluazoldick' }, { label: 'LinkedIn', link: 'https://www.linkedin.com/' }, { label: 'X', link: 'https://x.com/kilua_z0ldick' },
]
export const EMAIL = 'contactkiluazoldick@gmail.com'
