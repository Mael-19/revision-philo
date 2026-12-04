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
          "Bergson ajoute que la religion correspond à deux tendances : une réponse culturelle et collective face au risque de désordre social (lien horizontal), et un rapport entre l'homme et son créateur qui l'élève de son existence terrestre par le transcendant (lien vertical).",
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
      { q: "Quelle nuance Schopenhauer apporte-t-il à la fin du texte ?", r: "« Rien pourtant qui soit inconciliable avec les résultats de la raison » : la foi enseigne dans son domaine propre, là où la raison ne peut intervenir — si les deux s'entrechoquaient, la vérité rationnelle l'emporterait." },
      { q: "Chez Bergson, quelle est la différence entre religion statique et religion dynamique ?", r: "Statique : fonction fabulatrice qui protège la société contre les inquiétudes (lien horizontal : réponse culturelle et collective face au désordre social). Dynamique : expérience mystique et élan créateur qui dépasse les habitudes collectives (lien vertical : rapport au créateur qui élève par le transcendant)." },
      { q: "Qu'est-ce qu'une « illusion » chez Freud ?", r: "Une croyance motivée par l'accomplissement d'un désir (L'Avenir d'une illusion). Une illusion n'est pas nécessairement fausse, mais son origine désirante n'est pas une preuve de vérité." },
      { q: "Que signifie « Dieu est mort » chez Nietzsche ?", r: "Pas la simple découverte que Dieu n'existe pas : l'effondrement culturel de la puissance organisatrice de la croyance chrétienne en Europe, et la crise de valeurs qui en résulte." },
      { q: "Qu'est-ce que la projection chez Feuerbach ?", r: "L'homme projette dans Dieu ses propres qualités idéalisées : la théologie est une anthropologie (L'Essence du christianisme). Mais expliquer l'origine d'une croyance n'est pas la réfuter." },
      { q: "Qu'est-ce qu'une hiérophanie ?", r: "La manifestation du sacré dans un objet, un lieu ou un événement (Eliade, Le Sacré et le profane)." },
      { q: "Qu'est-ce que la théodicée ?", r: "La tentative de justifier la bonté et la justice divines malgré l'existence du mal." },
      { q: "Différence entre athéisme et agnosticisme ?", r: "L'athée ne croit pas en Dieu ou nie son existence ; l'agnostique estime que l'existence de Dieu n'est pas connue ou connaissable." },
      { q: "Que soutient Kant sur le statut de la foi ?", r: "La foi rationnelle pratique est subjectivement suffisante mais objectivement insuffisante : ce n'est pas un savoir. « Il a fallu limiter le savoir pour faire place à la foi. »" },
      { q: "Que répond Kant au problème du fondement de la morale ?", r: "La morale est autonome : la volonté se donne à elle-même une loi rationnelle universalisable (Fondements de la métaphysique des mœurs) — la moralité ne dépend pas d'une autorité divine extérieure." },
      { q: "Pourquoi le « pari » de Pascal n'est-il pas une preuve de Dieu ?", r: "Il examine la décision de vivre en tenant compte de l'incertitude et des conséquences possibles — une stratégie existentielle, pas une démonstration métaphysique." },
      { q: "Que montre Monod pour le débat religion/science ?", r: "L'évolution s'explique par le hasard des mutations et la nécessité de la sélection, sans projet préalable de la nature (Le Hasard et la Nécessité) — mais la science ne tranche pas seule les questions métaphysiques." }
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
      { q: "Pour Schopenhauer, la « preuve » cartésienne de Dieu :", choix: ["Établit la foi", "Réfute la foi", "Confirme la foi mais ne l'établit pas", "Rend la foi inutile"], rep: 2 },
      { q: "Chez Bergson, la religion statique est liée à :", choix: ["La fonction fabulatrice qui protège la société", "L'expérience mystique", "L'élan créateur", "La morale ouverte"], rep: 0 },
      { q: "Chez Bergson, le lien horizontal désigne :", choix: ["Le rapport au créateur", "La réponse culturelle et collective face au désordre social", "Le lien entre foi et raison", "Le lien entre les dogmes"], rep: 1 },
      { q: "Chez Bergson, le lien vertical désigne :", choix: ["La hiérarchie sociale", "Le rapport à l'État", "Le rapport entre l'homme et son créateur qui l'élève par le transcendant", "Le lien entre les religions"], rep: 2 },
      { q: "Chez Freud, une « illusion » est :", choix: ["Une croyance nécessairement fausse", "Un mensonge volontaire", "Une croyance motivée par un désir", "Une erreur de calcul"], rep: 2 },
      { q: "Selon Marx, la religion est :", choix: ["Le soupir de la créature opprimée", "Le fondement de la science", "Une preuve de Dieu", "Une science sociale"], rep: 0 },
      { q: "Pour Feuerbach, la théologie est :", choix: ["Une science divine", "Une anthropologie (projection des qualités humaines)", "Une logique formelle", "Une physique"], rep: 1 },
      { q: "Une hiérophanie est :", choix: ["Une interdiction rituelle", "La manifestation du sacré dans un lieu, objet ou événement", "Un type de prière", "Une hérésie"], rep: 1 },
      { q: "La théodicée est :", choix: ["L'étude des dogmes", "La tentative de justifier la bonté divine malgré le mal", "La négation de Dieu", "Un rite de passage"], rep: 1 },
      { q: "L'agnostique estime que :", choix: ["Dieu n'existe pas", "Dieu existe", "L'existence de Dieu n'est pas connue ou connaissable", "Toutes les religions sont vraies"], rep: 2 },
      { q: "Pour Kant, la moralité exige :", choix: ["Une autorité divine", "Que la volonté se donne une loi rationnelle universalisable", "Des rites", "La crainte du châtiment"], rep: 1 },
      { q: "« La mort n'est rien pour nous » est soutenu par :", choix: ["Épicure", "Sénèque", "Pascal", "Montaigne"], rep: 0 },
      { q: "Pour Monod, l'évolution du vivant s'explique :", choix: ["Par un projet préalable de la nature", "Par le hasard des mutations et la nécessité de la sélection", "Par la volonté divine", "Par la finalité des espèces"], rep: 1 }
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
  { texte: "Croire pour comprendre.", auteur: "Saint Augustin", notion: "La Religion" },
  { texte: "Le cœur a ses raisons que la raison ne connaît point.", auteur: "Pascal", notion: "La Religion" },
  { texte: "Il a fallu limiter le savoir pour faire place à la foi.", auteur: "Kant", notion: "La Religion" },
  { texte: "Sapere aude ! Aie le courage de te servir de ton propre entendement.", auteur: "Kant", notion: "Les Lumières" },
  { texte: "La religion est le soupir de la créature opprimée… l'opium du peuple.", auteur: "Marx", notion: "La Religion" },
  { texte: "Dieu est mort ! Dieu reste mort ! Et c'est nous qui l'avons tué !", auteur: "Nietzsche", notion: "La Religion" },
  { texte: "La religion est un système solidaire de croyances et de pratiques relatives à des choses sacrées…", auteur: "Durkheim", notion: "La Religion" },
  { texte: "Dieu veut-il empêcher le mal et ne le peut-il pas ?…", auteur: "Épicure", notion: "Le paradoxe d'Épicure" },
  { texte: "Que sais-je ?", auteur: "Montaigne", notion: "La Religion" },
  { texte: "Le symbole donne à penser.", auteur: "Paul Ricœur", notion: "La Religion" },
  { texte: "Il ne faut pas un grand art… pour prouver que des chrétiens doivent se tolérer les uns les autres.", auteur: "Voltaire", notion: "La tolérance" }
];

const AUTEURS = [
  { nom: "Mauss", idee: "La pluralité du religieux", detail: "« Il n'y a pas une religion mais des phénomènes religieux » : penser la religion dans la pluralité." },
  { nom: "Kant", idee: "Foi rationnelle, limites de la connaissance, autonomie morale", priorite: true, oeuvres: "Critique de la raison pure (1781/1787), Critique de la raison pratique (1788), La Religion dans les limites de la simple raison (1793), Qu'est-ce que les Lumières ? (1784)", detail: "La connaissance théorique est limitée aux phénomènes : Dieu n'est pas un objet d'expérience possible, la raison spéculative ne peut prouver son existence (sans conclure à l'inexistence). Dans la raison pratique, Dieu et l'immortalité de l'âme sont des postulats liés au souverain bien. La religion véritable doit être rapportée à la moralité : les rites ne remplacent pas la bonne conduite. Distinction capitale : foi rationnelle pratique ≠ connaissance théorique de Dieu. À mobiliser : religion/raison ; foi/savoir ; morale/religion ; preuve de Dieu." },
  { nom: "Pascal", idee: "Misère de l'homme, pari, cœur et raison", priorite: true, oeuvres: "Pensées (1670, posthume)", detail: "L'homme est à la fois capable de vérité et fragile, fini, inquiet : grandeur et misère. Le « cœur » désigne une forme de connaissance première, non le simple sentiment. Le pari ne prouve pas Dieu : il examine la décision de vivre avec l'incertitude. Critique le divertissement, qui détourne de la condition mortelle. À mobiliser : peut-on prouver Dieu ? foi et irrationalité ; bonheur, mort, divertissement." },
  { nom: "Épicure", idee: "Les dieux, la mort et la libération de la peur", priorite: true, oeuvres: "Lettre à Ménécée, Lettre à Hérodote, Maximes capitales", detail: "Il admet les dieux, mais bienheureux et incorruptibles, étrangers aux interventions des représentations populaires. La crainte des dieux et de la mort trouble l'âme ; la philosophie libère de ces peurs. « La mort n'est rien pour nous » : l'argument supprime l'angoisse, non l'importance de la vie. Idéal sobre et tranquille — ne pas confondre avec l'hédonisme de la démesure." },
  { nom: "Durkheim", idee: "Religion et société", priorite: true, oeuvres: "Les Formes élémentaires de la vie religieuse (1912)", detail: "La religion est un fait social : croyances et pratiques relatives à des choses sacrées, qui unissent les fidèles en une communauté morale. Distinction sacré/profane centrale. Les rites réactivent le groupe et produisent de la solidarité ; certaines forces du sacré sont des forces de la société éprouvées par les individus. Ne pas réduire la thèse à « les hommes inventent Dieu pour se contrôler ». « La religion est un phénomène éminemment collectif » — thèse fragilisée par la laïcisation (religion devenue affaire privée). Faits sociaux : manières d'agir, de penser, de sentir qui s'imposent à l'individu (coercition invisible)." },
  { nom: "Freud", idee: "Religion, désir et illusion", priorite: true, oeuvres: "L'Avenir d'une illusion (1927), Malaise dans la culture (1930)", detail: "La religion est une réponse psychique à la détresse : face à la nature, à la mort et à l'impuissance, l'homme projette dans une figure paternelle une protection toute-puissante. « Illusion » = croyance motivée par l'accomplissement d'un désir ; une illusion n'est pas nécessairement fausse, mais son origine désirante n'est pas une preuve de vérité. Explication psychanalytique, non démonstration de l'inexistence de Dieu." },
  { nom: "Marx", idee: "Religion, souffrance et idéologie", priorite: true, oeuvres: "Contribution à la critique de la philosophie du droit de Hegel, Introduction (1844)", detail: "« Le soupir de la créature opprimée, le cœur d'un monde sans cœur, l'opium du peuple. » Citation plus nuancée que son usage polémique : la religion exprime une souffrance réelle et console, mais la consolation peut rendre supportable un monde injuste au lieu de le transformer. La critique de la religion doit conduire à la critique des conditions sociales." },
  { nom: "Descartes", idee: "Dieu, vérité et fondement de la connaissance", priorite: true, oeuvres: "Méditations métaphysiques (1641)", detail: "Arguments en faveur de l'existence de Dieu à partir de l'idée d'un être parfait et de la causalité de cette idée ; Dieu, parfait et non trompeur, garantit la vérité des idées claires et distinctes. Ne pas présenter ces arguments comme des preuves unanimement admises : objections nombreuses, notamment sur le cercle cartésien. La « preuve » présuppose déjà de croire en Dieu : elle confirme la foi mais ne l'établit pas. La religion répond aussi au besoin affectif de protection et au besoin intellectuel de compréhension." },
  { nom: "Nietzsche", idee: "Critique du christianisme et mort de Dieu", priorite: true, oeuvres: "Le Gai Savoir (1882/1887), Ainsi parlait Zarathoustra (1883-1885), Généalogie de la morale (1887)", detail: "Critique une morale qui dévalorise le corps, les instincts et la vie terrestre au profit d'un arrière-monde ; généalogie des valeurs et ressentiment. « Dieu est mort » = effondrement culturel de la puissance organisatrice de la croyance chrétienne en Europe, et crise de valeurs — pas la simple découverte que Dieu n'existe pas. Question : comment créer des valeurs après la perte du fondement transcendant ?" },
  { nom: "Bergson", idee: "Religion statique et religion dynamique", priorite: true, oeuvres: "Les Deux Sources de la morale et de la religion (1932)", detail: "Religion statique : fonction fabulatrice qui protège la société et les individus contre certaines inquiétudes (lien horizontal : réponse culturelle et collective face au risque de désordre social). Religion dynamique : expérience mystique et élan créateur qui dépasse les habitudes collectives. Autre lecture critique : la religion impose la superstition et mène aisément à l'immoralité — plus elle est extrême, plus l'homme y est attaché ; double paradoxe (supérieure à d'autres pratiques malgré son absurdité ; remet en cause le statut d'« être intelligent » de l'homme, l'animal paraissant plus raisonnable). À mobiliser : institution et expérience ; mysticisme ; morale ouverte/fermée." },
  { nom: "Kierkegaard", idee: "Foi, paradoxe et subjectivité", priorite: true, oeuvres: "Crainte et tremblement (1843), Post-scriptum définitif et non scientifique aux Miettes philosophiques (1846)", detail: "La foi est un engagement du sujet singulier, avec risque — pas la conclusion d'une démonstration objective. Crainte et tremblement : Abraham met en scène le paradoxe d'une relation absolue à Dieu qui ne se traduit pas sans reste dans la morale universelle. Ne pas y voir une autorisation générale de désobéir : c'est un paradoxe religieux extrême et problématique. La foi est un saut au-delà de la raison." },
  { nom: "Saint Augustin", idee: "Intériorité, grâce et foi", priorite: true, oeuvres: "Confessions, La Cité de Dieu, De libero arbitrio", detail: "Articule foi et intelligence : croire n'est pas renoncer à comprendre, comprendre approfondit ce que l'on croit — « croire pour comprendre ». Intériorité, mémoire, volonté, dépendance à la grâce. Le mal n'est pas une substance créée par Dieu mais une privation/corruption du bien." },
  { nom: "Montaigne", idee: "Le « Que sais-je ? »", oeuvres: "Essais (« Des cannibales », « De la coutume »)", detail: "Modestie de la raison humaine ; relativise les certitudes ethnocentriques et invite à examiner les croyances héritées. Utile pour la tolérance et la critique du dogmatisme — mais pas un relativiste affirmant que toutes les croyances se valent." },
  { nom: "Rousseau", idee: "La religion naturelle et la religion civile", oeuvres: "Émile (Profession de foi du vicaire savoyard), Du contrat social", detail: "Religion naturelle fondée sur la conscience morale, le sentiment intérieur et l'ordre du monde — sans dogme ni rites, tout est basé sur les sensations. Religion civile : ensemble minimal de croyances favorisant le lien politique. Distinguer religion personnelle, religion civile et religions instituées. Opposé à Voltaire sur la religion." },
  { nom: "Voltaire", idee: "Déisme et tolérance", oeuvres: "Traité sur la tolérance (1763), Dictionnaire philosophique", detail: "Combat le fanatisme, l'intolérance et la persécution — non toute croyance. Déisme : un Dieu créateur accessible à la raison, sans dogmes révélés (« l'horloger »). Le Traité sur la tolérance est la référence pour la liberté de conscience. Non-pratiquant mais croyant au sens métaphysique." },
  { nom: "Sartre", idee: "Athéisme et responsabilité", oeuvres: "L'existentialisme est un humanisme (1946)", detail: "Sans Dieu créateur, l'existence humaine ne reçoit pas d'essence ni de finalité prédéterminée : l'homme est responsable de ce qu'il fait de lui-même. L'athéisme accentue la responsabilité plutôt qu'il ne conduit au désespoir. Écho de l'homo areligiosus d'Eliade : il peut se faire lui-même." },
  { nom: "Schopenhauer", idee: "Séparer foi et savoir", oeuvres: "Sur la religion (§175, Parerga et Paralipomena)", detail: "« La foi enseigne ce qu'on ne peut savoir » : foi et savoir doivent être séparés, la croyance religieuse s'inscrit dans les limites de la raison. La « preuve » cartésienne confirme la foi mais ne l'établit pas. La foi comme connaissance sui generis (« croire pour comprendre », Saint Augustin) — le mystère n'est pas un « problème ». Nuance : « rien pourtant qui soit inconciliable avec les résultats de la raison ». Plus largement : la volonté, force aveugle qui nourrit désir et souffrance ; les religions comme expressions symboliques de vérités métaphysiques ; importance de l'ascétisme et de la compassion." },
  { nom: "Mircea Eliade", idee: "L'homo religiosus et l'expérience du sacré", oeuvres: "Le Sacré et le profane, Traité d'histoire des religions", detail: "Le sacré est ce qui distingue l'humain du divin : réalité absolue, transcendante car séparée de nous et à l'origine de l'homme — la cause est supérieure à l'humain. Le sacré se manifeste par des hiérophanies et structure un espace et un temps qualitativement différenciés. L'homo areligiosus refuse la transcendance et ne peut prendre appui sur la religion pour donner sens à sa vie — mais il n'a pas tort : il peut se faire lui-même. Approche phénoménologique influente, pas un consensus incontesté de l'anthropologie." },
  { nom: "Monod", idee: "Science et absence de finalité", oeuvres: "Le Hasard et la Nécessité (1970)", detail: "L'évolution du vivant s'explique par le hasard des mutations et la nécessité de la sélection, sans projet préalable de la nature. Pertinent pour discuter l'idée de dessein dans la nature — mais la science de l'évolution ne tranche pas seule les questions métaphysiques." },
  { nom: "Feuerbach", idee: "La théologie comme anthropologie", oeuvres: "L'Essence du christianisme (1841)", detail: "L'homme projette dans Dieu ses propres qualités idéalisées : les attributs divins sont des qualités humaines sublimées. Référence majeure des critiques modernes de la religion et du mécanisme de projection — mais cette thèse n'est pas une preuve logique de l'inexistence de Dieu (sophisme génétique)." },
  { nom: "Spinoza", idee: "Raison, superstition et liberté de philosopher", oeuvres: "Traité théologico-politique (1670), Éthique", detail: "Critique la superstition (elle prospère sous la crainte et l'espoir), défend la liberté de philosopher, distingue l'obéissance morale de la recherche de la vérité. Dieu comme substance unique (Deus sive Natura) — souvent qualifié de panthéisme, étiquette discutée. Inviter le croyant à se servir de son entendement dans l'interprétation des Écritures. Invoquer la volonté de Dieu = « se réfugier dans l'ignorance »." },
  { nom: "Paul Ricœur", idee: "Le symbole donne à penser", oeuvres: "De l'interprétation. Essai sur Freud (1965), Le Conflit des interprétations (1969)", detail: "Herméneutique du symbole : une affirmation religieuse peut être récit, symbole, proposition métaphysique ou affirmation historique — chaque registre ne se vérifie pas de la même façon. Identifier le type de prétention à la vérité avant de l'évaluer." },
  { nom: "Gandhi", idee: "Dieu intérieur", detail: "« Dieu n'est ni dans le ciel, ni dans les enfers : il est en nous »." },
  { nom: "Anselme", idee: "L'argument ontologique", detail: "Dieu est l'être tel que rien de plus grand ne peut être pensé ; exister réellement est plus grand que n'exister que dans la pensée : donc il existe." }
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


const ARGUMENTS = [
  {
    titre: "La religion peut répondre à une demande de sens",
    texte: "L'être humain ne cherche pas seulement à expliquer les mécanismes du monde ; il demande aussi pourquoi il existe, comment vivre et comment affronter la mort. La religion propose des récits, des rites et des finalités qui organisent l'expérience. Mais le besoin de sens ne prouve pas que les réponses religieuses soient vraies : il établit d'abord leur fonction existentielle.",
    ref: "Pascal, Pensées : « Le cœur a ses raisons que la raison ne connaît point. » (Formule à interpréter avec prudence : Pascal ne défend pas une permission de croire n'importe quoi.)"
  },
  {
    titre: "Une explication psychologique n'est pas une réfutation",
    texte: "Découvrir qu'une croyance répond à un désir de protection ou à une angoisse peut expliquer pourquoi on y adhère. Cela ne suffit pas à démontrer que son objet n'existe pas : ce serait commettre un sophisme génétique, qui confond l'origine d'une idée avec sa validité. Freud propose une généalogie de la croyance religieuse, mais l'analyse de son origine ne tranche pas à elle seule la question métaphysique.",
    ref: "Spinoza, Traité théologico-politique, préface : les hommes sont particulièrement exposés à la superstition lorsqu'ils sont dominés par la crainte et l'espoir."
  },
  {
    titre: "La religion peut produire du lien social",
    texte: "Les croyances et les rites créent un monde commun, des obligations et un sentiment d'appartenance. Pour Durkheim, la société se représente et se renforce elle-même dans le culte du sacré. Cette fonction sociale n'implique ni que la religion soit seulement une manipulation, ni que toutes ses formes soient bénéfiques : le lien collectif peut aussi exclure.",
    ref: "Durkheim, Les Formes élémentaires de la vie religieuse : « La religion est un système solidaire de croyances et de pratiques relatives à des choses sacrées… »"
  },
  {
    titre: "Le sacré se distingue du profane",
    texte: "Le religieux ne se réduit pas à une explication du monde : il institue une séparation entre ce qui est mis à part, interdit ou vénéré et les activités ordinaires. Cette frontière est soutenue par des rites, des lieux, des objets et des temps spécifiques. Elle peut structurer l'expérience collective, même lorsque les croyants interprètent différemment ce qu'ils vénèrent.",
    ref: "Durkheim, Les Formes élémentaires de la vie religieuse : distinction du sacré et du profane au cœur de la définition du fait religieux."
  },
  {
    titre: "La foi ne se confond pas avec une démonstration",
    texte: "Une démonstration contraint l'assentiment par des raisons partageables et vérifiables selon des règles. La foi engage une confiance et une adhésion qui ne reposent pas nécessairement sur une preuve démonstrative. Cela ne rend pas automatiquement la foi absurde, mais oblige à préciser son statut et ses critères de justification.",
    ref: "Kant, Critique de la raison pure : il a dû « limiter le savoir pour faire place à la foi » (préface B ; la formule ne signifie pas que toute croyance devient légitime)."
  },
  {
    titre: "La raison critique les prétentions dogmatiques",
    texte: "La raison demande des justifications, distingue les arguments et examine les contradictions. Elle peut ainsi critiquer une institution religieuse lorsqu'elle prétend imposer une croyance sans examen. Mais la critique rationnelle doit aussi examiner ses propres limites et ne pas transformer l'absence de preuve en preuve de l'inexistence.",
    ref: "Kant, Qu'est-ce que les Lumières ? : « Sapere aude ! Aie le courage de te servir de ton propre entendement. »"
  },
  {
    titre: "L'explication scientifique et la question du sens ne sont pas identiques",
    texte: "Les sciences cherchent des explications testables des phénomènes et construisent des modèles révisables. Les questions de valeur, de finalité ultime ou de sens existentiel ne se laissent pas toujours traiter par les mêmes méthodes. Il faut donc éviter à la fois de demander à la science de résoudre toute question métaphysique et d'invoquer la religion pour contredire des résultats scientifiques établis.",
    ref: "Monod, Le Hasard et la Nécessité : l'évolution du vivant s'explique sans supposer un projet préalable de la nature."
  },
  {
    titre: "Le mal met à l'épreuve l'idée d'un Dieu tout-puissant et bon",
    texte: "Si Dieu sait tout, peut tout et veut parfaitement le bien, l'existence du mal semble poser une difficulté. On peut invoquer la liberté humaine, la valeur formatrice de certaines épreuves ou les limites de notre compréhension, mais chaque réponse a un coût théorique. Le problème ne réfute pas mécaniquement Dieu ; il oblige à examiner la cohérence de certains attributs divins.",
    ref: "Épicure, fragment transmis par Lactance : « Dieu veut-il empêcher le mal et ne le peut-il pas ?… » (paradoxe d'Épicure ; transmission et traduction variables)."
  },
  {
    titre: "La morale peut être autonome",
    texte: "Si une action est bonne uniquement parce qu'une autorité divine l'ordonne, sa valeur morale semble dépendre d'une volonté extérieure. Kant soutient au contraire que la moralité exige que la volonté se donne à elle-même une loi rationnelle universalisable. Cela n'établit pas que religion et morale soient incompatibles : Kant pense aussi la religion dans les limites de la raison pratique.",
    ref: "Kant, Fondements de la métaphysique des mœurs : « Agis uniquement d'après la maxime qui fait que tu peux vouloir en même temps qu'elle devienne une loi universelle. »"
  },
  {
    titre: "La croyance religieuse peut soutenir l'espérance",
    texte: "La religion peut rendre supportables la souffrance, la culpabilité et la perspective de la mort en inscrivant l'existence dans une promesse ou une histoire. Cette fonction peut être humainement précieuse, mais elle comporte le risque de détourner l'individu de la transformation du monde présent. Il faut distinguer l'espérance qui donne du courage de la consolation qui anesthésie la critique.",
    ref: "Marx, Contribution à la critique de la philosophie du droit de Hegel : « La religion est le soupir de la créature opprimée… » et « l'opium du peuple » (contexte : compassion et critique sociale)."
  },
  {
    titre: "La religion peut légitimer un ordre politique",
    texte: "Une autorité peut présenter un ordre social historique comme voulu par Dieu, donc comme naturel ou indiscutable. La critique marxienne montre comment les représentations religieuses peuvent contribuer à soutenir ou légitimer des rapports de domination. Mais il serait réducteur de dire que toute religion sert nécessairement les puissants : des mouvements religieux ont aussi inspiré des résistances.",
    ref: "Marx, Contribution à la critique de la philosophie du droit de Hegel, Introduction : « La religion est l'opium du peuple. »"
  },
  {
    titre: "La tolérance protège la liberté de conscience",
    texte: "La diversité des croyances rend nécessaire une règle politique : nul ne doit être contraint dans sa conscience par la force. Tolérer une croyance ne signifie pas la juger vraie, ni renoncer à la critiquer ; cela signifie reconnaître les limites de la coercition et les droits des personnes. La tolérance n'oblige donc pas au relativisme.",
    ref: "Voltaire, Traité sur la tolérance : « Il ne faut pas un grand art, une éloquence bien recherchée, pour prouver que des chrétiens doivent se tolérer les uns les autres. »"
  },
  {
    titre: "La religion peut être une expérience vécue, pas seulement une doctrine",
    texte: "Réduire la religion à une liste de propositions sur Dieu néglige les pratiques, les émotions, les rites et les transformations intérieures. Bergson distingue notamment la religion statique, liée à la fonction de conservation sociale, et la religion dynamique, portée par les mystiques et l'élan créateur. Cette distinction permet de ne pas confondre institution religieuse et expérience spirituelle.",
    ref: "Bergson, Les Deux Sources de la morale et de la religion : distinction entre religion statique et religion dynamique."
  },
  {
    titre: "La croyance peut être une réponse à la finitude",
    texte: "La conscience de la mort, de la vulnérabilité et de l'impuissance peut susciter le désir d'une protection transcendante. Une lecture critique y voit une projection de besoins humains ; une lecture religieuse peut répondre que le besoin n'invente pas nécessairement son objet. Il faut donc séparer la question de l'origine du désir et celle de la vérité de ce qu'il vise.",
    ref: "Feuerbach, L'Essence du christianisme : les attributs divins sont interprétés comme des qualités humaines idéalisées et projetées."
  },
  {
    titre: "La foi peut être un engagement existentiel",
    texte: "Chez Kierkegaard, la foi ne se réduit pas à l'acceptation froide d'une proposition : elle implique le sujet singulier, le risque et l'engagement. Elle ne se démontre pas comme un théorème, car elle engage l'existence. Cela ne signifie pas que toute conviction passionnée soit vraie : le risque subjectif doit être distingué de la justification objective.",
    ref: "Kierkegaard, Post-scriptum définitif et non scientifique aux Miettes philosophiques : importance de l'appropriation subjective de la vérité religieuse."
  },
  {
    titre: "La religion peut être critiquée comme renoncement à l'autonomie",
    texte: "Une croyance devient aliénante lorsqu'un individu remet à une autorité extérieure son jugement, sa responsabilité et sa capacité d'agir. Nietzsche critique certaines formes de morale chrétienne lorsqu'elles valorisent le ressentiment et la négation de la vie. Mais sa critique vise des valeurs et des formes historiques de christianisme : il faut éviter de la réduire à une simple formule « Dieu n'existe pas ».",
    ref: "Nietzsche, Le Gai Savoir, §125 : « Dieu est mort ! Dieu reste mort ! Et c'est nous qui l'avons tué ! »"
  },
  {
    titre: "La religion peut transformer le rapport au temps et à l'espace",
    texte: "Les rites et les lieux sacrés ne sont pas de simples décors : ils organisent des seuils, des recommencements et des orientations symboliques. Eliade analyse la manière dont le sacré se manifeste et transforme l'expérience de l'espace et du temps. Sa phénoménologie de la religion est influente, mais ses généralisations comparatives sont discutées par les chercheurs contemporains.",
    ref: "Mircea Eliade, Le Sacré et le profane : le sacré se manifeste par des hiérophanies et structure un espace qualitativement différencié."
  },
  {
    titre: "Le doute religieux peut conduire à une foi plus réfléchie",
    texte: "Mettre en question une croyance héritée peut permettre de distinguer l'adhésion personnelle de la simple conformité familiale ou sociale. Le doute n'est alors pas forcément le contraire de la foi : il peut en éprouver les raisons et la rendre consciente. Mais il peut aussi conduire à l'abandon de la croyance ; son issue n'est pas déterminée d'avance.",
    ref: "Montaigne, Essais : « Que sais-je ? » — une vigilance envers les prétentions humaines au savoir."
  },
  {
    titre: "La religion peut inspirer une conduite morale sans être l'unique fondement de la morale",
    texte: "Les récits, les figures exemplaires et les communautés religieuses peuvent former les consciences et soutenir des pratiques de solidarité. Toutefois, l'existence de personnes morales non croyantes et de croyants moralement défaillants interdit d'identifier mécaniquement religion et moralité. Il faut distinguer l'influence éducative d'une tradition et le fondement rationnel de la validité morale.",
    ref: "Kant, La Religion dans les limites de la simple raison : la religion doit être comprise en rapport avec la moralité, non comme un système de faveurs rituelles."
  },
  {
    titre: "La vérité religieuse peut relever de plusieurs registres",
    texte: "Une affirmation historique, une proposition métaphysique, un symbole et un récit de fondation ne se vérifient pas de la même façon. Lire un mythe comme un reportage littéral peut manquer sa fonction symbolique ; inversement, appeler « symbole » toute proposition embarrassante peut empêcher la discussion critique. Il faut donc identifier le type de prétention à la vérité avant de l'évaluer.",
    ref: "Paul Ricœur, essais sur le symbole et l'interprétation : « le symbole donne à penser »."
  }
];

const VOCABULAIRE = [
  { terme: "Absolu", def: "Ce qui ne dépend d'aucune condition ni d'aucun autre être ; dans certaines théologies, Dieu est conçu comme l'être absolu." },
  { terme: "Athéisme", def: "Position qui nie l'existence de Dieu ou des dieux. Distinguer athéisme affirmatif et simple absence de croyance." },
  { terme: "Agnosticisme", def: "Position selon laquelle l'existence de Dieu est inconnue ou inconnaissable ; ce n'est pas strictement synonyme d'athéisme." },
  { terme: "Animisme", def: "Conceptions attribuant une âme ou une intériorité à des êtres naturels ; usage historique parfois contesté." },
  { terme: "Anthropomorphisme", def: "Tendance à attribuer à Dieu ou au divin des traits humains (volonté, colère, amour, parole)." },
  { terme: "Apologétique", def: "Discours visant à défendre rationnellement une religion ou une doctrine de foi." },
  { terme: "Croyance", def: "Adhésion à une proposition sans disposer nécessairement d'une démonstration suffisante ; elle peut être religieuse, ordinaire, scientifique au sens faible ou sociale." },
  { terme: "Déisme", def: "Croyance en un Dieu créateur accessible à la raison, sans nécessairement accepter révélation, miracles ou dogmes d'une religion instituée." },
  { terme: "Dogme", def: "Proposition tenue pour fondamentale et faisant autorité dans une tradition religieuse ; désigne un statut doctrinal particulier, pas automatiquement une absurdité." },
  { terme: "Dogmatisme", def: "Attitude qui affirme des thèses sans soumettre suffisamment leurs fondements à l'examen critique." },
  { terme: "Foi", def: "Adhésion confiante à une vérité religieuse ou à une personne divine ; chez Kant, la foi rationnelle pratique est subjectivement suffisante mais objectivement insuffisante." },
  { terme: "Grâce", def: "Don gratuit de Dieu, notamment dans les théologies chrétiennes ; elle ne se confond pas avec un mérite humain." },
  { terme: "Hiérophanie", def: "Manifestation du sacré dans un objet, un lieu ou un événement, selon le vocabulaire de Mircea Eliade." },
  { terme: "Immanence", def: "Caractère de ce qui demeure dans le monde ou dans la réalité, sans être situé au-delà d'elle ; s'oppose à transcendance." },
  { terme: "Idolâtrie", def: "Culte rendu à une image ou à une réalité finie considérée comme divine ; au sens élargi, absolutisation d'une réalité relative." },
  { terme: "Illusion", def: "Croyance motivée par un désir ou une attente ; chez Freud, son caractère illusoire tient à sa motivation désirante, pas nécessairement à sa fausseté." },
  { terme: "Mysticisme", def: "Recherche ou expérience d'une union ou d'un rapport immédiat avec le divin ou l'absolu." },
  { terme: "Mythe", def: "Récit symbolique fondateur qui donne forme à une origine, un ordre du monde ou une condition humaine ; il ne se réduit pas à une histoire fausse." },
  { terme: "Panthéisme", def: "Conception identifiant Dieu et la totalité de la nature ou du réel ; à distinguer du déisme et du théisme classique." },
  { terme: "Providence", def: "Action par laquelle Dieu gouvernerait le monde et les événements en vue d'une fin ou selon un ordre." },
  { terme: "Religion", def: "Ensemble organisé de croyances, de rites, de symboles et de pratiques rapportant des individus à un sacré ou à une réalité transcendante." },
  { terme: "Révélation", def: "Manifestation ou communication d'une vérité divine qui ne serait pas obtenue par la seule raison humaine." },
  { terme: "Rite", def: "Pratique réglée et symbolique, souvent collective, qui marque une relation au sacré, un passage ou une appartenance." },
  { terme: "Sacré", def: "Ce qui est séparé du profane, investi d'une valeur particulière et entouré de prescriptions, d'interdits ou de rites." },
  { terme: "Salut", def: "Délivrance ou accomplissement ultime de l'être humain dans certaines traditions religieuses ; ses sens varient selon les religions." },
  { terme: "Sécularisation", def: "Processus de différenciation des institutions et de recul ou de transformation de l'emprise religieuse." },
  { terme: "Spiritualité", def: "Rapport vécu à une dimension de sens, d'intériorité ou de dépassement ; elle peut exister avec ou sans appartenance religieuse." },
  { terme: "Superstition", def: "Croyance ou pratique attribuant à des signes ou gestes un pouvoir causal ou surnaturel sans justification suffisante ; chez Spinoza, elle prospère sous l'effet de la crainte et de l'espoir." },
  { terme: "Théisme", def: "Croyance en un Dieu personnel, créateur ou gouvernant le monde ; les formes de théisme sont diverses." },
  { terme: "Théodicée", def: "Tentative de justifier la bonté et la justice divines malgré l'existence du mal." },
  { terme: "Transcendance", def: "Caractère de ce qui dépasse le monde ou l'ordre de l'expérience ; dans les théologies classiques, Dieu est transcendant au monde." },
  { terme: "Totémisme", def: "Système rituel et symbolique organisant des relations entre un groupe et un emblème ou être non humain ; étudié notamment par Durkheim." }
];

const DISTINCTIONS = [
  { titre: "Sacré / profane", texte: "Le sacré est mis à part, entouré de rites ou d'interdits ; le profane relève de l'usage ordinaire. Chez Durkheim, cette distinction structure le fait religieux." },
  { titre: "Immanence / transcendance", texte: "L'immanent appartient au monde ou à la réalité ; le transcendant la dépasse. Ne réduis pas toute spiritualité à une transcendance personnelle." },
  { titre: "Théisme / athéisme", texte: "Le théisme affirme un Dieu ou des dieux ; l'athéisme nie leur existence. L'agnosticisme porte plutôt sur la possibilité de savoir." },
  { titre: "Autonomie / hétéronomie", texte: "Autonomie : la volonté se donne une loi rationnelle ; hétéronomie : elle reçoit sa règle d'une autorité ou d'un désir extérieur. Distinction majeure chez Kant en morale." },
  { titre: "Foi / savoir", texte: "La foi engage une adhésion qui ne repose pas sur une connaissance démonstrative ; le savoir prétend être objectivement justifié. Chez Kant, la foi rationnelle pratique n'est pas un savoir théorique." },
  { titre: "Nature / surnature", texte: "La nature relève de l'ordre des phénomènes et des lois naturelles ; le surnaturel désigne ce qui excéderait cet ordre. Attention : ce qui n'est pas encore expliqué scientifiquement n'est pas pour autant surnaturel." },
  { titre: "Religion instituée / spiritualité personnelle", texte: "La première implique une tradition, des autorités, des rites ou une communauté ; la seconde désigne une démarche intérieure non institutionnelle. Elles peuvent se recouper." },
  { titre: "Liberté / déterminisme", texte: "La liberté suppose une capacité d'initiative ou d'imputation ; le déterminisme affirme que les événements résultent de causes. Le débat sur la providence croise cette opposition." },
  { titre: "Vérité / utilité", texte: "Qu'une croyance soit consolante ou socialement utile ne prouve pas qu'elle soit vraie. Inversement, une vérité peut être douloureuse ou dérangeante." },
  { titre: "Explication / justification", texte: "Expliquer pourquoi des humains croient n'est pas justifier que leur croyance soit vraie ou rationnelle." },
  { titre: "Individu / communauté", texte: "La religion peut être expérience intime et appartenance collective ; l'une ne se réduit pas à l'autre." },
  { titre: "Loi humaine / loi divine", texte: "La première est instituée politiquement ; la seconde est tenue pour d'origine divine. Le conflit d'Antigone montre que leur rapport peut devenir tragique." },
  { titre: "Foi / croyance", texte: "La croyance est plus large : on croit une rumeur, une hypothèse ou une proposition. La foi désigne souvent une confiance et un engagement religieux. Chez Kant, la foi est un mode de tenir-pour-vrai subjectivement suffisant mais objectivement insuffisant." },
  { titre: "Croire / savoir", texte: "Croire, c'est tenir pour vrai sans disposer nécessairement d'une justification décisive ; savoir implique une prétention plus forte à la vérité et à la justification. Une croyance peut être vraie par hasard sans constituer un savoir." },
  { titre: "Foi / superstition", texte: "La foi s'inscrit dans une confiance ou une tradition qui peut être réfléchie ; la superstition attribue de manière infondée une efficacité à des signes, des gestes ou des présages." },
  { titre: "Religion / théologie", texte: "La religion désigne des pratiques, croyances et institutions vécues ; la théologie est un discours organisé sur Dieu et les doctrines, souvent interne à une tradition." },
  { titre: "Religion / religiosité", texte: "La religion peut désigner une institution ou un système ; la religiosité désigne une disposition, une sensibilité ou une pratique religieuse personnelle." },
  { titre: "Religion / spiritualité", texte: "La religion comporte généralement des formes collectives, doctrinales et rituelles ; la spiritualité peut être plus individuelle et ne pas impliquer une croyance en Dieu." },
  { titre: "Mythe / légende / fable", texte: "Le mythe est un récit symbolique structurant une vision du monde ; la légende est un récit traditionnel attaché à des personnages ou lieux ; la fable est un récit à visée souvent morale." },
  { titre: "Illusion / erreur / mensonge", texte: "L'erreur est une croyance fausse tenue pour vraie ; le mensonge est une affirmation fausse faite intentionnellement ; l'illusion est une représentation trompeuse souvent soutenue par le désir (sens précis chez Freud)." },
  { titre: "Mystique / mysticisme", texte: "Le mystique renvoie à une expérience ou une personne ; le mysticisme désigne une orientation ou une doctrine valorisant l'expérience d'union au divin. Ne confonds pas expérience mystique et crédulité." },
  { titre: "Déisme / théisme", texte: "Le déisme admet généralement un Dieu créateur accessible à la raison, sans révélation ni intervention particulière ; le théisme classique affirme un Dieu personnel qui connaît et gouverne le monde." },
  { titre: "Panthéisme / panenthéisme", texte: "Le panthéisme identifie Dieu et la totalité du réel ; le panenthéisme soutient que le monde est en Dieu sans épuiser Dieu. Spinoza est souvent qualifié de panthéiste, mais cette étiquette est discutée." },
  { titre: "Athéisme / agnosticisme", texte: "L'athée ne croit pas en Dieu ou nie son existence ; l'agnostique estime que l'existence de Dieu n'est pas connue ou connaissable." }
];

const SUJETS = [
  { titre: "La religion est-elle contraire à la raison ?", enjeux: "Opposition apparente entre foi et démonstration ; distinguer irrationalité, supra-rationalité et rationalité pratique ; usages politiques et philosophiques de la raison." },
  { titre: "Peut-on être religieux sans croire en Dieu ?", enjeux: "Religion comme croyance en un être divin ou comme ensemble de rites, de symboles, d'appartenance et de pratiques ; religions non théistes." },
  { titre: "La science rend-elle la religion inutile ?", enjeux: "Explication scientifique des phénomènes naturels, sens de l'existence, normes et rites ; éviter le conflit simpliste entre science et foi." },
  { titre: "La foi dispense-t-elle de penser ?", enjeux: "Foi comme confiance et engagement ; risque du dogmatisme ; possibilité d'une foi réfléchie et consciente de ses limites." },
  { titre: "Faut-il avoir peur de la mort pour croire en Dieu ?", enjeux: "Désir d'immortalité, consolation, espérance ; distinguer genèse psychologique d'une croyance et vérité de son contenu." },
  { titre: "La religion est-elle une invention humaine ?", enjeux: "Origines anthropologiques, sociales et psychiques ; le fait qu'une représentation soit produite par l'humain suffit-il à la disqualifier ?" },
  { titre: "Peut-on prouver l'existence de Dieu ?", enjeux: "Preuve logique, démonstration métaphysique, expérience, témoignage et foi ; limites des preuves cosmologiques, ontologiques et téléologiques." },
  { titre: "La religion rend-elle l'homme libre ?", enjeux: "Autonomie morale, obéissance à une loi divine, discipline de soi, dépendance à une autorité ; liberté intérieure et liberté politique." },
  { titre: "Dieu peut-il être à la fois tout-puissant et bon ?", enjeux: "Problème du mal ; liberté humaine, limites de la théodicée." },
  { titre: "La morale a-t-elle besoin de la religion ?", enjeux: "Fondement religieux de la loi morale ou autonomie de la raison pratique ; distinguer motivation morale et validité d'une norme." },
  { titre: "La religion est-elle nécessaire à la société ?", enjeux: "Cohésion, rites, solidarité, identité collective ; religion comme lien social ou facteur de division et de domination." },
  { titre: "Peut-on respecter toutes les croyances ?", enjeux: "Tolérance, liberté de conscience, relativisme ; respecter les personnes sans devoir tenir toutes les propositions pour également vraies." },
  { titre: "La religion est-elle une illusion ?", enjeux: "Freud, Marx, Nietzsche ; sens du mot illusion ; distinguer illusion, erreur, mensonge et hypothèse métaphysique." },
  { titre: "Le sacré existe-t-il indépendamment des hommes ?", enjeux: "Expérience du sacré, institutions et symboles ; construction sociale ou réalité irréductible ; Eliade et Durkheim." },
  { titre: "La nature peut-elle être une révélation divine ?", enjeux: "Ordre du monde, finalité, émerveillement ; explication mécaniste, hasard, évolution et interprétation théologique." },
  { titre: "Peut-on être heureux sans religion ?", enjeux: "Religion comme consolation, espérance et communauté ; bonheur terrestre, ataraxie épicurienne et critique des consolations." },
  { titre: "La religion empêche-t-elle de connaître la vérité ?", enjeux: "Autorité, dogme, interprétation des textes ; quête de vérité, herméneutique, examen rationnel et expérience." },
  { titre: "La liberté humaine est-elle compatible avec la toute-puissance divine ?", enjeux: "Prescience, providence, prédestination, libre arbitre ; distinguer savoir à l'avance et causer une action." },
  { titre: "Les rites religieux ont-ils un sens ?", enjeux: "Répétition, symbolisation, mémoire, communauté, transformation de soi ; geste mécanique et pratique signifiante." },
  { titre: "L'homme a-t-il besoin de croire pour donner un sens à sa vie ?", enjeux: "Sens reçu ou construit, finitude, absurdité, engagement ; distinguer besoin existentiel et vérité d'une croyance." }
];

const REFERENCES = [
  { oeuvre: "Dostoïevski, Les Frères Karamazov", point: "Ivan refuse un monde dont l'harmonie finale exigerait d'accepter la souffrance des innocents : « peut-on accepter moralement le monde tel qu'il est ? » Articule théodicée, liberté, responsabilité et révolte." },
  { oeuvre: "Dostoïevski, le Grand Inquisiteur", point: "Le retour du Christ dans une société qui préfère la sécurité, le miracle et l'autorité à la liberté exigeante. À mobiliser pour liberté, autorité, foi et pouvoir." },
  { oeuvre: "Baudelaire, « Le Joueur généreux » (Le Spleen de Paris)", point: "Rencontre avec le Diable, interlocuteur séduisant et ironique : tentation, mal, pacte, fascination pour la puissance. Mise en scène littéraire, pas un argument philosophique." },
  { oeuvre: "Jacques Brel, « Les Bigotes »", point: "Satire de la dévotion ostentatoire : écart entre pratique visible, conformisme et véritable charité. Critique une religiosité hypocrite, ne réfute pas la foi en général." },
  { oeuvre: "Sophocle, Antigone", point: "Tension entre loi humaine, loi divine ou non écrite, conscience individuelle et ordre politique. Ne pas réduire la pièce à « la religion contre l'État »." },
  { oeuvre: "Camus, La Peste", point: "La discussion entre Rieux et le père Paneloux confronte deux réponses à la souffrance ; la mort des innocents met à l'épreuve les interprétations religieuses du mal." },
  { oeuvre: "Camus, Le Mythe de Sisyphe", point: "L'absurde : confrontation entre le désir humain de sens et le silence du monde. Critique du « saut » vers une transcendance non démontrée : une vie peut-elle avoir un sens sans garantie religieuse ?" },
  { oeuvre: "Goethe, Faust", point: "Pacte avec Méphistophélès : limites de la connaissance, désir de toute-puissance, tentation et salut. Préciser l'épisode mobilisé." },
  { oeuvre: "Herman Melville, Moby Dick", point: "Achab transforme sa quête en lutte métaphysique contre une puissance jugée maligne : tentation d'interpréter le monde comme un signe, révolte, hubris." },
  { oeuvre: "Andrei Tarkovski, Andreï Roublev", point: "La foi, la création artistique, la violence historique et le silence de Dieu : la foi mise à l'épreuve par l'expérience du mal et la responsabilité de créer." }
];

/* ============================================================
   Ne rien modifier ci-dessous sauf pour ajouter une nouvelle notion
   ============================================================ */
if (typeof module !== "undefined") { module.exports = { NOTIONS, CITATIONS, AUTEURS, METHODE, ARGUMENTS, VOCABULAIRE, DISTINCTIONS, SUJETS, REFERENCES }; }

