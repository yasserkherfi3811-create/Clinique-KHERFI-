# Mise en ligne sur GitHub Pages

1. Créer un dépôt sur github.com (New repository) et y téléverser tout le contenu de ce dossier (y compris `.github/`).
2. Settings > Pages > Source : **GitHub Actions**. Le workflow publie à chaque envoi sur `main`.
3. L'adresse sera `https://NOM.github.io/NOM-DU-DEPOT/`.
4. Sur téléphone : ouvrir l'adresse, puis « Ajouter à l'écran d'accueil » (l'application fonctionne ensuite hors ligne).

## Attention : confidentialité

- GitHub Pages gratuit publie uniquement depuis un dépôt **public**. Le code (dont le texte de dédicace et le parcours) est alors lisible par tous.
- Les données des patients ne sont **jamais** dans le dépôt : elles restent dans le navigateur de chaque appareil.
- Pour un dépôt privé avec Pages, il faut un abonnement GitHub payant. Alternative gratuite : Cloudflare Pages ou Netlify, qui acceptent un dépôt privé.

## Mises à jour

Modifier les fichiers, commit, push : le site se met à jour. Si l'ancienne version persiste sur un téléphone, fermer et rouvrir l'application. Pour forcer le renouvellement du cache hors ligne, changer `carnet-v1` dans `sw.js`.
