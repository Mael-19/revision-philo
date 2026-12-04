/* ============================================================
   CONTENU DU SITE DE RÉVISION — PHILOSOPHIE
   ------------------------------------------------------------
   Pour ajouter du contenu plus tard :
   - Ajoutez une nouvelle notion dans NOTIONS (copiez la structure).
   - Ajoutez des citations dans CITATIONS, des auteurs dans AUTEURS.
   - Ajoutez des cartes dans FLASHCARDS et des questions dans QUIZ.
   - Ajoutez un chapitre de méthode dans METHODE.
   ============================================================ */

const NOTIONS = [
  {
    id: "religion",
    titre: "La Religion",
    emoji: "🕊️",
    intro:
      "Il est impossible de parler d'« une » religion : il en existe une pluralité. La religion doit donc être traitée d'un point de vue équivoque. S'il y a plusieurs religions, il y a aussi plusieurs croyances religieuses. Comme l'exprime Mauss : « Il n'y a pas une religion mais des phénomènes religieux ».",
    sections: [
      {
        titre: "Définir la religion : les questions d'envergure",
        contenu: [
          "Qu'est-ce que la religion ? Quelles sont les croyances religieuses ? Quelles critiques a-t-elle subies par la philosophie ? La croyance religieuse exclut-elle l'usage de la raison ?",
          "Il faut toujours penser et réfléchir à la religion et ses phénomènes dans la pluralité. Il est même difficile de relier toutes les religions autour d'un point : la religion ne présente pas forcément le concept d'un être surnaturel ou transcendant.",
          "Exemple : le bouddhisme s'appuie sur la figure de Bouddha, qui a vraiment existé. Cela pousse Gandhi à évoquer Dieu ainsi : « Dieu n'est ni dans le ciel, ni dans les enfers : il est en nous »."
        ]
      },
      {
        titre: "L'approche par les dogmes",
        contenu: [
          "On remarque une ressemblance entre les trois grandes religions monothéistes au sujet de la création de l'univers.",
          "Pourtant Rousseau réfute l'idée même de dogme en évoquant la « religion naturelle » : constituée ni de dogme ni de rites, tout est basé sur les sensations.",
          "D'autres préfèrent l'approche déiste : c'est le cas de Voltaire, philosophe non-pratiquant mais croyant dans la conception métaphysique du terme. « Je ne peux concevoir qu'une telle horloge puisse exister sans horloger » : si l'univers naturel a été créé, cela a forcément été l'œuvre d'un Dieu ou d'une puissance supérieure.",
          "Rousseau et Voltaire ont donc des points de vue opposés sur la religion — le débat est projeté à tous les philosophes des Lumières."
        ]
      },
      {
        titre: "Croyance, foi et religion : l'étymologie",
        contenu: [
          "Si la religion n'est rien de tout cela, alors elle est peut-être croyance — mais il faut distinguer la croyance de la croyance religieuse. En revanche, la religion ne garantit pas forcément la foi : il n'y a qu'à observer les mythes grecs pour le comprendre.",
          "FOI vient du latin « fidere » : faire confiance. La foi repose sur la confiance, pas sur des preuves.",
          "RELIGION a deux racines possibles : « religere » (se recueillir, vénérer, adorer) — sens lié au principe de rites et de cultes, manifestations sensibles de la croyance, idée du sacré ; et « religare » (rassembler, relier) — sens lié à la communauté des pratiquants et à la relation entre l'homme et le divin."
        ]
      },
      {
        titre: "Discours religieux et discours moral",
        contenu: [
          "La religion sert aussi de discours sur les prescriptions à respecter. Ce discours se base sur des normes (normatif), des valeurs (axiologique) et donc des règles d'actions (prescriptif).",
          "Le discours religieux semble se rapprocher du discours moral — mais ce dernier n'est pas caractérisé par le comportement religieux. C'est à travers cela que Mircea Eliade discerne « l'homo religiosus » de « l'homo areligiosus »."
        ]
      },
      {
        titre: "Relier au sacré",
        contenu: [
          "Pour beaucoup, la religion, c'est croire en Dieu et pratiquer des rites. Elle est plus large : un ensemble de croyances et de rites qui relient les hommes au sacré et les unissent en communauté.",
          "Pour Durkheim, toute religion sépare le sacré (mis à part) du profane (ordinaire).",
          "Le sacré commence quand on comprend que la vie n'est pas seulement matérielle : il relève du divin et transcende l'existence. Le profane = l'ordinaire et le matériel. Le sacré renvoie aux questions de la vie.",
          "Le numineux correspond à l'appréhension du sacré, du divin."
        ]
      },
      {
        titre: "Croire et savoir",
        contenu: [
          "Point de départ : croire n'est pas savoir. Le savoir repose sur des preuves, la foi sur la confiance.",
          "Abraham accepte de sacrifier son fils par pure confiance en Dieu.",
          "Pour Kierkegaard, la foi est un saut au-delà de la raison.",
          "Pour Spinoza, invoquer la volonté de Dieu, c'est se réfugier dans l'ignorance.",
          "Question qui traverse toute la notion : peut-on croire sans preuve sans renoncer à la raison ?"
        ]
      },
      {
        titre: "Prouver Dieu ?",
        contenu: [
          "Anselme : Dieu est l'être tel que rien de plus grand ne peut être pensé. Or exister réellement est plus grand que n'exister que dans la pensée : donc il existe.",
          "Kant : on ne peut ni prouver ni réfuter l'existence de Dieu. La perfection suppose l'idée d'existence, mais penser à quelque chose ne signifie pas qu'elle existe.",
          "Spinoza : « J'entends par cause de soi... l'essence enveloppe l'existence ».",
          "Descartes : la religion répond au besoin affectif de protection et au besoin intellectuel de compréhension de soi-même et du monde. La foi est une alternative à la réflexion — et aussi sa solution rationnelle."
        ]
      },
      {
        titre: "Points de vue : Eliade, l'expérience du sacré",
        contenu: [
          "Pour Eliade, le sacré est ce qui distingue l'humain du divin. Il affirme l'existence d'une réalité absolue, et donc divine.",
          "Ce sacré est donc transcendant car séparé de nous, et à l'origine de l'homme : la cause est supérieure à l'humain.",
          "À cet homo religiosus, Eliade oppose l'homo areligiosus, qui refuse la transcendance : il n'accepte que sa réalité, ce qui signifie qu'il pourrait douter du sens de l'existence. La croyance religieuse donne donc du sens à l'existence et à la vie.",
          "Mais cette opposition entre la réalité profane et absolue ne signifie pas que l'homme « areligieux » a tort : il peut tout à fait se faire lui-même."
        ]
      },
      {
        titre: "Points de vue : Durkheim, la religion comme fait social",
        contenu: [
          "Dans Les Formes élémentaires de la vie religieuse : « la religion est un phénomène éminemment collectif ». Voilà l'approche du sociologue, qui considère la religion comme intimement liée à la société — même si ce point de vue est moins d'actualité aujourd'hui.",
          "En effet, la religion est devenue une affaire privée avec la laïcisation de la société : elle n'est plus complètement un facteur de définition.",
          "Malgré tout, les croyances et les rites unissent les individus dans une ecclesia. Il y a donc des facteurs culturels partagés, qui engendrent des symboles et des évènements.",
          "Ainsi, ces faits sociaux sont des manières d'agir, de penser, de sentir extérieures à l'individu, qui s'imposent à lui. Cela crée une coercition : la contrainte est invisible à travers le déterminisme socio-culturel."
        ]
      },
      {
        titre: "Points de vue : Bergson, religion et superstition",
        contenu: [
          "Dans Deux sources de la morale et de la religion, Bergson a une vision très néfaste de la religion : il considère qu'elle impose forcément la superstition dans la société.",
          "La raison et l'expérience ont montré que la religion était mauvaise, qu'elle mène aisément à l'immoralité : plus elle est extrême, plus l'homme y est attaché.",
          "Cela s'explique par la place qu'elle prend : elle peut être érigée au même niveau que la philosophie, les arts, les sciences — quand elle ne remplace pas toutes ces pratiques.",
          "Double paradoxe : d'abord, la religion est parfois supérieure à d'autres pratiques malgré son absurdité ; ensuite, elle remet en cause le statut d'« être intelligent » que l'homme prétend posséder. En comparaison, l'animal, censé être dénué du bon sens humain, est incapable d'adopter un comportement religieux — ce qui fait de la bête une espèce plus raisonnable que l'homo sapiens."
        ]
      },
      {
        titre: "Foi et savoir : Schopenhauer (Sur la religion, §175)",
        contenu: [
          "Point de départ : nous confondons souvent ce que nous savons avec ce que nous croyons savoir. Le sens commun ne cherche pas à distinguer croire et savoir — la philosophie, du côté du savoir et du Logos depuis Platon, travaille à dépasser la doxa.",
          "Thèse de Schopenhauer : foi et savoir doivent être séparés. La foi « enseigne ce qu'on ne peut savoir » — à la manière de Pascal, pour qui la foi est « sensible au cœur et non à la raison » : la croyance religieuse s'inscrit dans les limites de la raison.",
          "Ce n'est pas parce que nous démontrons l'existence de Dieu que nous croyons en son existence : limite de l'argument ontologique. La « preuve » cartésienne (3e méditation, l'idée de perfection) présuppose déjà de croire en Dieu : elle confirme la foi, mais ne l'établit pas.",
          "La foi comme connaissance sui generis : elle renseigne sur la nature et l'objet de la croyance — « croire pour comprendre » selon Saint Augustin. Seul le regard de la foi peut approcher un mystère (Dieu, la vie éternelle), alors que la raison ne peut s'attacher qu'à résoudre un « problème ».",
          "Nuance finale : « rien pourtant qui soit inconciliable avec les résultats de celle-ci ». La foi peut enseigner, mais dans le domaine qui lui est propre, là où la raison ne peut intervenir. Si foi et raison s'entrechoquaient, la vérité rationnelle l'emporterait en raison de sa puissance propre."
        ]
      },
      {
        titre: "Foi et raison : peut-on les opposer ?",
        contenu: [
          "La foi apparente à la catégorie de l'irrationnel — mais c'est à peine le lieu de l'opposer à la raison : au sens strict, elle ne fait rien « savoir ».",
          "Il y aurait donc séparation entre foi et raison, dans une distance « indifférente » dont chacune a besoin pour conserver sa légitimité et son intégrité.",
          "Nuance : la raison peut servir d'auxiliaire dans la foi — la philosophie peut posséder une fonction ancillaire de « servante de la théologie ». L'usage de la raison (par exemple dans l'interprétation des Écritures, comme le souligne Spinoza) préserve la foi de ses dérives superstiteuses.",
          "La métaphysique comme discours rationnel sur l'idée de Dieu est aussi difficile à ignorer. Mais cette relation ne semble opérer que dans un sens : la philosophie peut « aider » la foi — la réciproque est plus difficile à faire valoir. La foi peut-elle être moteur de la connaissance rationnelle ?"
        ]
      }
    ],
    cartes: [
      { q: "Pourquoi ne peut-on pas parler d'« une » religion ?", r: "Il existe une pluralité de religions et de croyances religieuses. La religion doit être traitée de façon équivoque : « Il n'y a pas une religion mais des phénomènes religieux » (Mauss)." },
      { q: "Pourquoi le bouddhisme est-il un contre-exemple d'une religion définie par le transcendant ?", r: "Le bouddhisme s'appuie sur la figure de Bouddha, qui a réellement existé : la religion ne présente pas forcément un être surnaturel ou transcendant." },
      { q: "Qu'est-ce que la « religion naturelle » de Rousseau ?", r: "Une religion constituée ni de dogme ni de rites : tout est basé sur les sensations. Rousseau réfute l'idée même de dogme." },
      { q: "Quelle est la position déiste de Voltaire ?", r: "« Je ne peux concevoir qu'une telle horloge puisse exister sans horloger » : si l'univers a été créé, c'est l'œuvre d'un Dieu ou d'une puissance supérieure. Voltaire est non-pratiquant mais croyant au sens métaphysique." },
      { q: "Étymologie de « foi » ?", r: "Du latin « fidere » : faire confiance. La foi repose sur la confiance, pas sur des preuves." },
      { q: "Les deux étymologies de « religion » ?", r: "« Religere » : se recueillir, vénérer, adorer (→ rites, cultes, sacré). « Religare » : rassembler, relier (→ communauté des pratiquants, lien homme/divin)." },
      { q: "Quelles sont les trois dimensions du discours religieux ?", r: "Normatif (normes), axiologique (valeurs), prescriptif (règles d'actions)." },
      { q: "Qui distingue l'homo religiosus de l'homo areligiosus ?", r: "Mircea Eliade — le discours moral n'est pas caractérisé par le comportement religieux." },
      { q: "Que dit Durkheim sur le sacré ?", r: "Toute religion sépare le sacré (mis à part) du profane (ordinaire)." },
      { q: "Qu'est-ce que le numineux ?", r: "L'appréhension du sacré, du divin." },
      { q: "Que dit Kierkegaard sur la foi ?", r: "La foi est un saut au-delà de la raison (cf. Abraham sacrifiant son fils par pure confiance en Dieu)." },
      { q: "Que répond Kant à l'argument d'Anselme ?", r: "On ne peut ni prouver ni réfuter l'existence de Dieu. La perfection suppose l'idée d'existence, mais penser à quelque chose ne signifie pas qu'elle existe." },
      { q: "L'argument ontologique d'Anselme ?", r: "Dieu est l'être tel que rien de plus grand ne peut être pensé ; or exister réellement est plus grand que n'exister que dans la pensée : donc il existe." },
      { q: "Que dit Spinoza sur l'invocation de la volonté de Dieu ?", r: "C'est « se réfugier dans l'ignorance »." },
      { q: "Pourquoi invoque-t-on Spinoza pour nuancer l'opposition foi/raison ?", r: "La raison peut servir d'auxiliaire dans la foi (fonction ancillaire, « servante de la théologie ») : l'interprétation des Écritures par l'entendement préserve la foi des dérives superstiteuses." },
      { q: "Peut-on croire sans preuve sans renoncer à la raison ?", r: "C'est LA question centrale de la notion : la foi ne fait rien « savoir » au sens strict, mais la raison peut servir la foi — la relation ne semble opérer que dans un sens (la philosophie aide la foi, pas l'inverse)." },
      { q: "Pour Eliade, qu'est-ce que le sacré ?", r: "Ce qui distingue l'humain du divin : une réalité absolue, donc divine, transcendantale car séparée de nous et à l'origine de l'homme. La cause est supérieure à l'humain." },
      { q: "Quelle est la conséquence du refus de transcendance de l'homo areligiosus ?", r: "Il n'accepte que sa réalité, donc il pourrait douter du sens de l'existence. La croyance religieuse donne du sens à l'existence et à la vie — mais l'homme areligieux n'a pas tort : il peut se faire lui-même." },
      { q: "Pour Durkheim, pourquoi la religion est-elle un phénomène collectif ?", r: "Les croyances et les rites unissent les individus dans une ecclesia ; les facteurs culturels partagés engendrent des symboles et des évènements." },
      { q: "Qu'est-ce qu'un fait social chez Durkheim ?", r: "Des manières d'agir, de penser, de sentir extérieures à l'individu et qui s'imposent à lui — d'où une coercition invisible à travers le déterminisme socio-culturel." },
      { q: "Pourquoi la thèse de Durkheim est-elle moins d'actualité ?", r: "Avec la laïcisation, la religion est devenue une affaire privée : elle n'est plus complètement un facteur de définition de l'individu." },
      { q: "Quel est le double paradoxe de Bergson sur la religion ?", r: "1) La religion est parfois supérieure à d'autres pratiques (philosophie, arts, sciences) malgré son absurdité. 2) Elle remet en cause le statut d'« être intelligent » de l'homme : l'animal, incapable de comportement religieux, paraît plus raisonnable que l'homo sapiens." },
      { q: "Que dit Bergson sur la religion dans Deux sources de la morale et de la religion ?", r: "Elle impose forcément la superstition dans la société ; raison et expérience ont montré qu'elle mène aisément à l'immoralité — plus elle est extrême, plus l'homme y est attaché." },
      { q: "Que dit Schopenhauer dans Sur la religion (§175) sur foi et savoir ?", r: "Foi et savoir doivent être séparés : « la foi enseigne ce qu'on ne peut savoir ». La croyance religieuse s'inscrit dans les limites de la raison (comme chez Pascal : foi « sensible au cœur et non à la raison »)." },
      { q: "Pourquoi la preuve cartésienne ne « démontre » pas Dieu selon l'analyse de Sur la religion ?", r: "Elle présuppose déjà de croire en Dieu (3e méditation, idée de perfection) : la preuve confirme la foi mais ne l'établit pas." },
      { q: "« Croire pour comprendre » — de qui et qu'est-ce que cela signifie ?", r: "Saint Augustin. La foi est une connaissance sui generis : seul le regard de la foi peut approcher un mystère (Dieu, la vie éternelle), quand la raison ne peut s'attacher qu'à résoudre un « problème »." },
      { q: "Quelle nuance Schopenhauer apporte-t-il à la fin du texte ?", r: "« Rien pourtant qui soit inconciliable avec les résultats de la raison » : la foi enseigne dans son domaine propre, là où la raison ne peut intervenir — si les deux s'entrechoquaient, la vérité rationnelle l'emporterait." }
    ],
    quiz: [
      { q: "Qui dit : « Il n'y a pas une religion mais des phénomènes religieux » ?", choix: ["Mauss", "Durkheim", "Eliade", "Rousseau"], rep: 0 },
      { q: "Le verbe latin « religare » signifie :", choix: ["Se recueillir", "Rassembler, relier", "Faire confiance", "Prier"], rep: 1 },
      { q: "Le verbe latin « fidere » signifie :", choix: ["Adorer", "Vénérer", "Faire confiance", "Sacrifier"], rep: 2 },
      { q: "La « religion naturelle » de Rousseau est constituée :", choix: ["De dogmes et de rites", "Ni de dogmes ni de rites, mais de sensations", "De sacré et de profane", "De textes sacrés"], rep: 1 },
      { q: "« Je ne peux concevoir qu'une telle horloge puisse exister sans horloger » — qui ?", choix: ["Descartes", "Leibniz", "Voltaire", "Pascal"], rep: 2 },
      { q: "« Dieu n'est ni dans le ciel, ni dans les enfers : il est en nous » — qui ?", choix: ["Gandhi", "Bouddha", "Spinoza", "Mauss"], rep: 0 },
      { q: "Pour Durkheim, la religion sépare :", choix: ["La foi et la raison", "Le sacré et le profane", "Le vrai et le faux", "Le corps et l'âme"], rep: 1 },
      { q: "Pour Kierkegaard, la foi est :", choix: ["Une preuve rationnelle", "Un savoir", "Un saut au-delà de la raison", "Une science"], rep: 2 },
      { q: "Qui propose l'argument ontologique (l'être tel que rien de plus grand ne peut être pensé) ?", choix: ["Anselme", "Kant", "Descartes", "Voltaire"], rep: 0 },
      { q: "Selon Kant, l'existence de Dieu :", choix: ["Est prouvable", "Est réfutable", "Ne peut être ni prouvée ni réfutée", "Est évidente"], rep: 2 },
      { q: "Invoquer la volonté de Dieu, c'est « se réfugier dans l'ignorance » selon :", choix: ["Kant", "Spinoza", "Anselme", "Eliade"], rep: 1 },
      { q: "Qui distingue l'homo religiosus de l'homo areligiosus ?", choix: ["Durkheim", "Mauss", "Mircea Eliade", "Rousseau"], rep: 2 },
      { q: "Les trois dimensions du discours religieux sont :", choix: ["Normatif, axiologique, prescriptif", "Logique, éthique, esthétique", "Théorique, pratique, poïétique", "Foi, raison, dogme"], rep: 0 },
      { q: "Pour Spinoza, la philosophie comme « servante de la théologie » illustre que :", choix: ["La foi aide la raison", "La raison peut servir d'auxiliaire dans la foi", "La foi prouve Dieu", "La raison supprime la foi"], rep: 1 },
      { q: "Pour Descartes, la religion répond :", choix: ["Au besoin de pouvoir", "Au besoin affectif de protection et intellectuel de compréhension", "Au besoin de communauté", "Au besoin de dogmes"], rep: 1 },
      { q: "Selon Eliade, le sacré est transcendant parce qu'il est :", choix: ["Invisible", "Séparé de nous et à l'origine de l'homme", "Collectif", "Naturel"], rep: 1 },
      { q: "Pour Durkheim, les croyances et les rites unissent les individus dans :", choix: ["Une ecclesia", "Une polis", "Un clan", "Une cité de Dieu"], rep: 0 },
      { q: "Chez Durkheim, la coercition socio-culturelle est :", choix: ["Visible et explicite", "Invisible, par le déterminisme", "Abolie par la laïcité", "Volontaire"], rep: 1 },
      { q: "Selon Bergson, plus la religion est extrême :", choix: ["Plus l'homme y est attaché", "Moins elle est dangereuse", "Plus elle devient rationnelle", "Plus elle disparaît"], rep: 0 },
      { q: "Bergson compare l'animal à l'homme pour montrer que :", choix: ["L'animal est religieux", "La bête paraît plus raisonnable que l'homo sapiens", "L'homme est une bête", "L'animal croit en Dieu"], rep: 1 },
      { q: "« La foi enseigne ce qu'on ne peut savoir » est une thèse de :", choix: ["Pascal", "Schopenhauer", "Saint Augustin", "Bergson"], rep: 1 },
      { q: "La foi est « sensible au cœur et non à la raison » selon :", choix: ["Pascal", "Descartes", "Spinoza", "Kant"], rep: 0 },
      { q: "« Croire pour comprendre » est la formule de :", choix: ["Saint Augustin", "Schopenhauer", "Anselme", "Eliade"], rep: 0 },
      { q: "Pour Schopenhauer, la « preuve » cartésienne de Dieu :", choix: ["Établit la foi", "Réfute la foi", "Confirme la foi mais ne l'établit pas", "Rend la foi inutile"], rep: 2 }
    ]
  }
];

const CITATIONS = [
  { texte: "Il n'y a pas une religion mais des phénomènes religieux.", auteur: "Mauss", notion: "La Religion" },
  { texte: "Dieu n'est ni dans le ciel, ni dans les enfers : il est en nous.", auteur: "Gandhi", notion: "La Religion" },
  { texte: "Je ne peux concevoir qu'une telle horloge puisse exister sans horloger.", auteur: "Voltaire", notion: "La Religion" },
  { texte: "J'entends par cause de soi... l'essence enveloppe l'existence.", auteur: "Spinoza", notion: "La Religion" },
  { texte: "Invoquer la volonté de Dieu, c'est se réfugier dans l'ignorance.", auteur: "Spinoza", notion: "La Religion" },
  { texte: "On ne peut ni prouver ni réfuter l'existence de Dieu.", auteur: "Kant", notion: "La Religion" },
  { texte: "La religion est un phénomène éminemment collectif.", auteur: "Durkheim", notion: "La Religion" },
  { texte: "La foi enseigne ce qu'on ne peut savoir.", auteur: "Schopenhauer", notion: "La Religion" },
  { texte: "La foi est sensible au cœur et non à la raison.", auteur: "Pascal", notion: "La Religion" },
  { texte: "Croire pour comprendre.", auteur: "Saint Augustin", notion: "La Religion" }
];

const AUTEURS = [
  { nom: "Mauss", idee: "La pluralité du religieux", detail: "« Il n'y a pas une religion mais des phénomènes religieux » : penser la religion dans la pluralité." },
  { nom: "Rousseau", idee: "La religion naturelle", detail: "Réfute le dogme : religion sans dogme ni rites, basée sur les sensations. Opposé à Voltaire sur la religion." },
  { nom: "Voltaire", idee: "Le déisme", detail: "Non-pratiquant mais croyant au sens métaphysique : l'univers créé suppose un « horloger », une puissance supérieure." },
  { nom: "Gandhi", idee: "Dieu intérieur", detail: "« Dieu n'est ni dans le ciel, ni dans les enfers : il est en nous »." },
  { nom: "Mircea Eliade", idee: "L'homo religiosus", detail: "Le sacré est ce qui distingue l'humain du divin : réalité absolue, transcendante, à l'origine de l'homme. L'homo areligiosus refuse la transcendance et ne peut prendre appui sur la religion pour donner sens à sa vie — mais il n'a pas tort : il peut se faire lui-même." },
  { nom: "Durkheim", idee: "Sacré / profane", detail: "Toute religion sépare le sacré (mis à part) du profane (ordinaire). « La religion est un phénomène éminemment collectif » : croyances et rites unissent les individus dans une ecclesia. Les faits sociaux (manières d'agir, de penser, de sentir) s'imposent à l'individu — coercition invisible. Thèse fragilisée par la laïcisation : la religion est devenue une affaire privée." },
  { nom: "Kierkegaard", idee: "Le saut de la foi", detail: "La foi est un saut au-delà de la raison (l'exemple d'Abraham)." },
  { nom: "Spinoza", idee: "Raison et Écritures", detail: "Invoquer la volonté de Dieu = se réfugier dans l'ignorance. Inviter le croyant à se servir de son entendement dans l'interprétation des Écritures." },
  { nom: "Anselme", idee: "L'argument ontologique", detail: "Dieu est l'être tel que rien de plus grand ne peut être pensé ; exister réellement est plus grand que n'exister que dans la pensée : donc il existe." },
  { nom: "Kant", idee: "Les limites de la preuve", detail: "On ne peut ni prouver ni réfuter l'existence de Dieu : penser un être parfait ne prouve pas son existence." },
  { nom: "Descartes", idee: "La fonction de la religion", detail: "La religion répond au besoin affectif de protection et au besoin intellectuel de compréhension de soi et du monde." },
  { nom: "Bergson", idee: "Les deux sources de la morale et de la religion", detail: "Vision critique : la religion impose la superstition et mène aisément à l'immoralité — plus elle est extrême, plus l'homme y est attaché. Double paradoxe : supérieure à d'autres pratiques malgré son absurdité ; elle remet en cause le statut d'« être intelligent » de l'homme, l'animal paraissant plus raisonnable." },
  { nom: "Schopenhauer", idee: "Séparer foi et savoir", detail: "Sur la religion (§175) : « la foi enseigne ce qu'on ne peut savoir ». La foi s'inscrit dans les limites de la raison ; la preuve cartésienne confirme la foi mais ne l'établit pas. Nuance : « rien pourtant qui soit inconciliable avec les résultats de la raison » — chaque domaine a le sien." },
  { nom: "Pascal", idee: "L'ordre du cœur", detail: "La foi est « sensible au cœur et non à la raison » : la croyance religieuse relève d'un autre registre que la démonstration." },
  { nom: "Saint Augustin", idee: "Croire pour comprendre", detail: "La foi est une connaissance sui generis : seule elle permet d'approcher les mystères (Dieu, la vie éternelle), quand la raison ne résout que des « problèmes »." }
];

const METHODE = {
  titre: "Apprendre à disserter en philosophie",
  intro:
    "Face à une question, il faut la transformer en problème philosophique : c'est la mise en problématique (problématisation), au cœur de l'introduction. Sans problème à « résoudre », il n'y a pas lieu de disserter. Une dissertation est une réponse progressive (examen de plusieurs thèses) et argumentée à un problème philosophique.",
  blocs: [
    {
      titre: "Qu'est-ce qu'un problème philosophique ?",
      points: [
        "Il y a problème quand la réponse n'est pas évidente, quand plusieurs réponses possibles et valables (vraies ou probables) existent, entre lesquelles il faudra trancher.",
        "Introduire = montrer en quoi la réponse n'est pas évidente : mettre en lumière une tension (paradoxe), une alternative, une « suspension du jugement ».",
        "La première réponse qui surgit rencontre des limites, des objections, peut-être une réfutation."
      ]
    },
    {
      titre: "Travail préparatoire : lire et analyser le sujet",
      points: [
        "Bien lire la question, être attentif aux mots et à la formulation. Reformuler avec ses propres mots.",
        "Se demander : pourquoi cette question se pose ? Questionner ses présupposés — un présupposé est une réponse implicite remise en question par le fait même qu'on se pose la question.",
        "Cette première réponse évidente ou commune = la « doxa » (opinion, en grec). La doxa n'est pas synonyme d'erreur : c'est une affirmation insuffisamment fondée, qui suscite le questionnement et appelle des objections.",
        "Douter, c'est remettre en question une évidence, une vérité communément admise qui manque peut-être de justification rationnelle.",
        "Analyser les termes du sujet (analyse conceptuelle) : de quoi parle-t-on ? En quel sens comprendre les mots ? Ce travail fait surgir un paradoxe (para-doxa : contre l'opinion) — une thèse qui entre en tension avec la première. Le signaler par un « mais », un « cependant ».",
        "Formuler explicitement le problème sous forme d'une ou deux questions."
      ]
    },
    {
      titre: "La rédaction finale de l'introduction (éléments obligatoires)",
      points: [
        "Une amorce du sujet (exemple, citation…) montrant que le sujet est cerné et ses enjeux identifiés.",
        "Une reformulation de l'énoncé (« on nous invite à réfléchir sur… ») et une définition rapide des termes (sans s'attarder sur les concepts centraux, utilisés dans l'argumentation).",
        "Une première réponse à partir des présupposés : la plus commune, la plus évidente (« il est communément admis que… »).",
        "Une seconde voie de réponse (paradoxe) introduite par un connecteur d'opposition (mais, cependant, néanmoins), amenée par un contre-exemple ou contre-argument — sans trop développer.",
        "Une formulation claire du problème sous forme d'une ou deux questions.",
        "Une annonce de plan, plutôt sous forme de trois questions.",
        "NB : la rédaction finale se fait plutôt après avoir organisé l'argumentation au brouillon."
      ]
    },
    {
      titre: "Construire une argumentation",
      points: [
        "Attention à la confusion exemple/argument : un exemple montre une idée mais n'a pas de valeur démonstrative au sens strict.",
        "Des phrases claires pour énoncer les idées générales (une thèse n'est pas un ou deux mots).",
        "Argumenter = soutenir une thèse en s'appuyant sur des éléments rationnels (définition, analyse d'un concept). Ni l'exemple, ni les témoignages personnels, ni le ressenti, ni un simple « avis » (pas de « je pense que » / pas de JE)."
      ]
    },
    {
      titre: "Plan du devoir",
      points: [
        "(I) Première hypothèse/thèse : le point de départ de la démonstration. La défendre : en quoi est-elle recevable rationnellement ? Argument 1 (tout d'abord), Argument 2 (par ailleurs), Argument 3 (enfin).",
        "TRANSITION I → II : bilan rapide (rappeler le sujet de départ) + une question ou objection qui conduit au deuxième moment.",
        "(II) Deuxième thèse : le paradoxe identifié dans l'introduction. Elle montre les limites de la première réponse, sans être nécessairement une antithèse radicale. Argument 1 (en premier lieu), Argument 2 (en second lieu), Argument 3 (pour finir).",
        "TRANSITION II → III : bilan et autres limites. Où en sommes-nous ? Qu'est-ce qui n'a pas encore été envisagé, résolu, dépassé ? Comment dénouer le problème ?",
        "(III) Troisième hypothèse : la prise de position finale — comment trancher. Ce n'est pas une simple synthèse-résumé : c'est un dépassement, un dénouement du sujet. Ne pas être trop catégorique, nuancer.",
        "CONCLUSION (à voir)."
      ]
    },
    {
      titre: "Exemple concret : la correction « foi et savoir » (Schopenhauer, Sur la religion, §175)",
      points: [
        "Introduction en pratique : partir d'une distinction commune — « nous confondons souvent ce que nous savons avec ce que nous croyons savoir » — puis dégager la thèse de l'auteur (foi et savoir doivent être séparés) et la transformer en problème : cette position est-elle légitime, doit-elle être partagée ? Annonce du plan d'analyse : « nous analyserons d'abord le texte, puis nous en discuterons la pertinence ».",
        "Premier moment : expliquer la thèse — « la foi enseigne ce qu'on ne peut savoir » (cf. Pascal, la foi sensible au cœur) : la croyance religieuse s'inscrit dans les limites de la raison, dans l'impuissance de celle-ci à démontrer l'existence de Dieu.",
        "Le contre-exemple d'examen : discuter la limite de l'argument ontologique — la « preuve » cartésienne présuppose déjà de croire en Dieu, elle confirme la foi mais ne l'établit pas.",
        "Second moment : faire dialoguer l'auteur avec d'autres références — « croire pour comprendre » (Saint Augustin) : la foi comme connaissance sui generis, supérieure dans son domaine (le mystère, par nature incirconscriptible par la raison qui ne résout que des « problèmes »).",
        "Troisième moment (dépassement) : la nuance finale — « rien pourtant qui soit inconciliable avec les résultats de la raison ». Foi et raison sont séparées mais dans des domaines propres ; si elles « s'entrechoquaient », la vérité rationnelle l'emporterait. On conclut à une séparation dont chacune a besoin pour conserver sa légitimité et son intégrité."
      ]
    }
  ]
};

/* ============================================================
   Ne rien modifier ci-dessous sauf pour ajouter une nouvelle notion
   ============================================================ */
if (typeof module !== "undefined") { module.exports = { NOTIONS, CITATIONS, AUTEURS, METHODE }; }
