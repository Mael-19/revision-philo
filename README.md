# Révision Philo — site de révision

Site statique (HTML/CSS/JS, aucune dépendance) pour réviser la philosophie.
Première notion disponible : **La Religion** + **Méthode de la dissertation**.

## Lancer le site

Ouvrir `index.html` dans un navigateur, ou :

```bash
cd revision-philo
python3 -m http.server 8000
# puis http://localhost:8000
```

## Onglets

- **Cours** : sections dépliables par notion
- **Citations** : les citations à retenir
- **Auteurs** : fiche par auteur (idée + détail)
- **Flashcards** : révision active (mélange aléatoire, retournement)
- **Quiz** : QCM avec correction et score
- **Méthode** : apprendre à disserter (intro, problématique, plan)

## Ajouter du contenu plus tard

Tout le contenu est dans **`js/content.js`** :

| Tableau        | Rôle                                                        |
| -------------- | ----------------------------------------------------------- |
| `NOTIONS`      | Cours : titre, intro, `sections`, `cartes` (flashcards), `quiz` |
| `CITATIONS`    | Citations (texte, auteur, notion)                           |
| `AUTEURS`      | Fiches auteurs (nom, idée, détail)                          |
| `METHODE`      | Chapitres de méthode (titre, intro, `blocs` avec `points`)  |

Pour ajouter une nouvelle notion, copier la structure d'une entrée existante
de `NOTIONS` avec un nouvel `id` : les onglets Cours, Flashcards et Quiz la
prendront automatiquement en compte. Pour un sélecteur multi-notions, ajouter
des entrées au tableau `NOTIONS` puis adapter `currentNotion` dans `js/app.js`.
