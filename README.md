# Révision Philo — site de révision

Site statique (HTML/CSS/JS, aucune dépendance) pour réviser la philosophie.
Deux notions disponibles : **La Religion** et **La Nature** (sélecteur en haut de page) + **Méthode de la dissertation et de l'explication de texte**.

## Lancer le site

Ouvrir `index.html` dans un navigateur, ou :

```bash
cd revision-philo
python3 -m http.server 8000
# puis http://localhost:8000
```

## Onglets

- **Cours** : sections dépliables par notion (dont un zoom approfondi sur Kant)
- **Arguments** : 20 arguments classiques réutilisables en dissertation (avec références)
- **Penseurs** : fiche par auteur (thèse, raisonnement, œuvres, limite) — ⭐ = à maîtriser en priorité — plus les œuvres expliquées des 10 philosophes centraux
- **Exemples** : banque de 20 scènes littéraires/philosophiques à mobiliser + règles d'intégration
- **Citations** : les citations à retenir
- **Vocabulaire** : définitions + distinctions conceptuelles, avec barre de recherche
- **Flashcards** : révision active (mélange aléatoire, retournement)
- **Quiz** : QCM avec correction et score
- **Méthode** : apprendre à disserter (intro, problématique, plan), 20 sujets d'entraînement, 10 pièges fréquents, mini-bibliographie et références littéraires/artistiques

## Ajouter du contenu plus tard

Tout le contenu est dans **`js/content.js`** :

| Tableau        | Rôle                                                        |
| -------------- | ----------------------------------------------------------- |
| `NOTIONS`      | Cours : titre, intro, `sections`, `cartes` (flashcards), `quiz` |
| `ARGUMENTS`    | Arguments classiques (titre, texte, ref)                    |
| `AUTEURS`      | Fiches penseurs (nom, idee, détail, `oeuvres`, `priorite`)  |
| `CITATIONS`    | Citations (texte, auteur, notion)                           |
| `VOCABULAIRE`  | Définitions (terme, def)                                    |
| `DISTINCTIONS` | Distinctions conceptuelles (titre, texte)                   |
| `SUJETS`       | 20 sujets de dissertation (titre, enjeux)                   |
| `REFERENCES`   | Références littéraires et artistiques (oeuvre, point)       |
| `OEUVRES`      | Œuvres expliquées (philosophe, titre, texte, utiliser)      |
| `EXEMPLES`     | Banque d'exemples (titre, source, texte, limite)            |
| `REGLES_EXEMPLES` | Règles d'intégration des exemples en dissertation        |
| `PIEGES`       | Pièges fréquents (piege, reponse)                           |
| `BIBLIOGRAPHIE`| Textes prioritaires de révision (chaînes simples)           |
| `METHODE`      | Chapitres de méthode (titre, intro, `blocs` avec `points`)  |

Les onglets Cours, Flashcards, Quiz, Arguments, Citations, Penseurs, Vocabulaire et Sujets d'entraînement sont filtrés par notion. Par défaut, une entrée sans champ `notions` appartient à La Religion ; pour la rendre visible dans plusieurs notions, ajoutez `notions: ["La Religion", "La Nature"]`. Les onglets Exemples et Méthode restent communs.

Pour ajouter une nouvelle notion, copier la structure d'une entrée existante
de `NOTIONS` avec un nouvel `id` : le sélecteur du haut de page la proposera
automatiquement, et les onglets filtrés la prendront en compte.

Dossier d'origine : fiches de préparation à la dissertation « La religion »
(20 sujets, arguments, penseurs, vocabulaire, distinctions, références).
