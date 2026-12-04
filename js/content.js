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
        titre: "Zoom approfondi : Kant et la religion",
        contenu: [
          "Kant mérite une fiche à part parce qu'il permet de relier religion, connaissance, morale, liberté et raison. Son projet n'est ni de prouver Dieu comme un objet scientifique, ni de déclarer toute foi irrationnelle.",
          "1. Les limites de la raison théorique — Dans la Critique de la raison pure, Kant distingue les phénomènes (objets tels qu'ils nous apparaissent) et les choses en soi. Notre connaissance théorique est limitée à l'expérience possible : Dieu n'étant pas un objet d'expérience possible, la raison théorique ne peut pas démontrer son existence. Kant critique trois familles de preuves : la preuve ontologique (l'existence n'est pas un prédicat réel qui ajouterait une perfection au concept), la preuve cosmologique (elle finit par dépendre de l'argument ontologique) et la preuve physico-théologique (elle suggère au mieux un organisateur, pas un créateur absolument parfait).",
          "2. La raison pratique et les postulats — Dans la Critique de la raison pratique, la loi morale commande de promouvoir le souverain bien, union de la vertu et du bonheur proportionné à la vertu. Sa réalisation complète n'est pas garantie par l'expérience : la raison pratique postule alors l'immortalité de l'âme et l'existence de Dieu comme conditions de possibilité de cette espérance. Un postulat n'est pas une démonstration théorique. Attention : Dieu ne fonde pas la moralité chez Kant — la moralité conduit à une foi rationnelle pratique, et non l'inverse.",
          "3. Liberté, autonomie et religion — La liberté est une condition de l'imputation morale : le sujet doit se penser libre (point de vue intelligible) pour se reconnaître obligé moralement. Dans La Religion dans les limites de la simple raison, les rites ne valent pas comme moyens magiques d'obtenir la faveur divine : la religion morale consiste à reconnaître les devoirs comme commandements divins, sans faire dépendre la valeur du devoir d'une récompense.",
          "4. Les modes de tenir-pour-vrai — Dans le Canon de la raison pure, Kant distingue : l'opinion (insuffisant subjectivement et objectivement), la foi (subjectivement suffisant mais objectivement insuffisant), le savoir (suffisant subjectivement et objectivement). Grille très utile — mais ne transforme pas toute foi religieuse en foi rationnelle kantienne.",
          "Formules à retenir sans les réciter mécaniquement : « J'ai dû abolir le savoir afin d'obtenir une place pour la foi » (Critique de la raison pure, Préface de la 2e édition) ; « Sapere aude ! Aie le courage de te servir de ton propre entendement » (Qu'est-ce que les Lumières ?). La première ne signifie pas que l'on peut croire n'importe quoi dès que la science ne sait pas répondre : les prétentions de la raison théorique sont limitées pour comprendre la place légitime de la raison pratique et de la foi rationnelle."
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
      },
      {
        titre: "Prescriptions, mort et rites funéraires",
        contenu: [
          "Dans toutes les religions, on trouve des prescriptions sur comment vivre : le bien, le mal, le sacré, les coutumes, les fêtes… La religion est un discours qui organise la vie.",
          "Elles comportent aussi un discours sur la mort et l'après : les rites funéraires en sont la manifestation sensible.",
          "Pour Freud, ces rites et ces discours sur la mort ont pour fonction de ne pas angoisser : la religion protège l'homme devant la menace de la mort."
        ]
      },
      {
        titre: "La croyance religieuse est-elle indéracinable ?",
        contenu: [
          "On observe une désacralisation de la société : les explications deviennent scientifiques, la sécularisation avance et la religion devient de plus en plus une affaire privée.",
          "Pourtant, pour Durkheim, la religion a un caractère éminemment collectif et systématique, d'essence clanique : elle rime avec la société et la culture, même sécularisée.",
          "On peut alors se demander si la croyance religieuse est indéracinable, comme une donnée de la nature humaine."
        ]
      },
      {
        titre: "La critique de la superstition : Épicure et Spinoza",
        contenu: [
          "Épicure : la superstition « est la crainte de Dieu mal ordonnée » — la religion entretient la peur des hommes avec des dieux primitifs.",
          "Spinoza : l'homme invente des causes surnaturelles, ce qui sert à contrôler les autres. L'homme sans religion ne fait que « flotter sans répit entre l'espérance et la crainte » et devient crédule.",
          "La religion peut manipuler et limiter l'homme : elle est une béquille quand tout va mal. L'erreur fondamentale est de se représenter Dieu de manière humaine — la raison est nécessaire."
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
      { q: "Selon Freud, quelles sont les deux menaces auxquelles la religion répond ?", r: "La nature (puissance aveugle et destructrice : catastrophes, maladies, mort) et la civilisation (liens fragiles et violents entre les hommes). Face à la nature, l'homme démuni transpose la protection parentale à l'échelle cosmique : le père devient Dieu." },
      { q: "Quelle est la triple mission de la religion selon Freud ?", r: "Anthropomorphiser (négocier avec la nature par les rites et la prière), consoler (justice divine et au-delà face aux injustices terrestres), sacraliser les interdits (empêcher les hommes de s'entre-détruire)." },
      { q: "Décrivez la topique freudienne (théorie psychanalytique de la personnalité).", r: "Le conscient (pensées, perceptions), le préconscient (souvenirs, connaissances emmagasinées) et l'inconscient (instincts, peurs, traumatismes, violence, égoïsme). La conscience n'est que la partie émergée de l'iceberg." },
      { q: "Chez Marx, qu'est-ce que le matérialisme historique ?", r: "La vie sociale influence les consciences : les conditions de vie (travail, richesse, rapports de classe) déterminent l'organisation sociale (inégalités, exploitation, pouvoir), laquelle produit les idées et croyances (morale, droit, religion)." },
      { q: "Quels sont les deux mécanismes de domination liés à la religion chez Marx ?", r: "L'aliénation (la religion exprime et déguise la souffrance réelle) et la légitimation (elle rend acceptables des conditions sociales injustes). D'où la démarche : comprendre les causes sociales, critiquer les inégalités, agir sur les conditions de vie." },
      { q: "Que signifie « Dieu est mort » chez Nietzsche ?", r: "Pas la simple découverte que Dieu n'existe pas : l'effondrement culturel de la puissance organisatrice de la croyance chrétienne en Europe, et la crise de valeurs qui en résulte." },
      { q: "Qu'est-ce que la projection chez Feuerbach ?", r: "L'homme projette dans Dieu ses propres qualités idéalisées : la théologie est une anthropologie (L'Essence du christianisme). Mais expliquer l'origine d'une croyance n'est pas la réfuter." },
      { q: "Qu'est-ce qu'une hiérophanie ?", r: "La manifestation du sacré dans un objet, un lieu ou un événement (Eliade, Le Sacré et le profane)." },
      { q: "Qu'est-ce que la théodicée ?", r: "La tentative de justifier la bonté et la justice divines malgré l'existence du mal." },
      { q: "Différence entre athéisme et agnosticisme ?", r: "L'athée ne croit pas en Dieu ou nie son existence ; l'agnostique estime que l'existence de Dieu n'est pas connue ou connaissable." },
      { q: "Que soutient Kant sur le statut de la foi ?", r: "La foi rationnelle pratique est subjectivement suffisante mais objectivement insuffisante : ce n'est pas un savoir. « Il a fallu limiter le savoir pour faire place à la foi. »" },
      { q: "Que répond Kant au problème du fondement de la morale ?", r: "La morale est autonome : la volonté se donne à elle-même une loi rationnelle universalisable (Fondements de la métaphysique des mœurs) — la moralité ne dépend pas d'une autorité divine extérieure." },
      { q: "Pourquoi le « pari » de Pascal n'est-il pas une preuve de Dieu ?", r: "Il examine la décision de vivre en tenant compte de l'incertitude et des conséquences possibles — une stratégie existentielle, pas une démonstration métaphysique." },
      { q: "Que montre Monod pour le débat religion/science ?", r: "L'évolution s'explique par le hasard des mutations et la nécessité de la sélection, sans projet préalable de la nature (Le Hasard et la Nécessité) — mais la science ne tranche pas seule les questions métaphysiques." },
      { q: "Pourquoi Marx dit-il que « l'homme fait la religion, la religion ne fait pas l'homme » ?", r: "C'est l'homme — plongé dans la misère et les rapports de dominant à dominé — qui produit la religion comme consolation et légitimation, non l'inverse : la religion est une conscience du monde à l'envers." },
      { q: "Quelle est la fonction des rites funéraires et du discours religieux sur la mort selon Freud ?", r: "Ne pas angoisser : la religion protège l'homme face à la menace de la mort, comme devant les autres menaces (la nature, la civilisation)." },
      { q: "Que reprochent Épicure et Spinoza à la superstition ?", r: "Épicure : « la crainte de Dieu mal ordonnée » — les dieux primitifs entretiennent la peur. Spinoza : invention de causes surnaturelles et contrôle des autres ; l'homme « flotte sans répit entre l'espérance et la crainte » et devient crédule — la raison est nécessaire." }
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
      { q: "Chez Freud, quelle est la triple mission de la religion ?", choix: ["Prouver Dieu, consoler, punir", "Anthropomorphiser la nature, consoler, sacraliser les interdits", "Organiser la société, éduquer, soigner", "Remplacer la science, moraliser, légiférer"], rep: 1 },
      { q: "Dans la topique freudienne, l'inconscient contient :", choix: ["Uniquement des souvenirs oubliés", "Des instincts, peurs, traumatismes, violence et égoïsme", "Les perceptions actuelles", "Les connaissances emmagasinées"], rep: 1 },
      { q: "Chez Marx, quels sont les deux mécanismes de domination liés à la religion ?", choix: ["Aliénation et légitimation", "Répression et censure", "Dogme et rite", "Péché et pénitence"], rep: 0 },
      { q: "Dans le matérialisme historique de Marx, la chaîne est :", choix: ["Idées → société → économie", "Conditions de vie → organisation sociale → idées et croyances", "Religion → morale → droit", "Conscience → nature → histoire"], rep: 1 },
      { q: "Selon Marx, la religion est :", choix: ["Le soupir de la créature opprimée", "Le fondement de la science", "Une preuve de Dieu", "Une science sociale"], rep: 0 },
      { q: "Pour Feuerbach, la théologie est :", choix: ["Une science divine", "Une anthropologie (projection des qualités humaines)", "Une logique formelle", "Une physique"], rep: 1 },
      { q: "Une hiérophanie est :", choix: ["Une interdiction rituelle", "La manifestation du sacré dans un lieu, objet ou événement", "Un type de prière", "Une hérésie"], rep: 1 },
      { q: "La théodicée est :", choix: ["L'étude des dogmes", "La tentative de justifier la bonté divine malgré le mal", "La négation de Dieu", "Un rite de passage"], rep: 1 },
      { q: "L'agnostique estime que :", choix: ["Dieu n'existe pas", "Dieu existe", "L'existence de Dieu n'est pas connue ou connaissable", "Toutes les religions sont vraies"], rep: 2 },
      { q: "Pour Kant, la moralité exige :", choix: ["Une autorité divine", "Que la volonté se donne une loi rationnelle universalisable", "Des rites", "La crainte du châtiment"], rep: 1 },
      { q: "« La mort n'est rien pour nous » est soutenu par :", choix: ["Épicure", "Sénèque", "Pascal", "Montaigne"], rep: 0 },
      { q: "Pour Monod, l'évolution du vivant s'explique :", choix: ["Par un projet préalable de la nature", "Par le hasard des mutations et la nécessité de la sélection", "Par la volonté divine", "Par la finalité des espèces"], rep: 1 },
      { q: "« La volonté de Dieu est l'asile de l'ignorance » — qui ?", choix: ["Épicure", "Spinoza", "Marx", "Kierkegaard"], rep: 1 },
      { q: "« La superstition est la crainte de Dieu mal ordonnée » selon :", choix: ["Spinoza", "Épicure", "Bergson", "Feuerbach"], rep: 1 },
      { q: "Chez Schopenhauer, si savoir et foi s'entrechoquent :", choix: ["C'est le savoir qui se brise", "Les deux fusionnent", "C'est la foi qui se brise", "Rien ne change"], rep: 2 }
    ]
  }
,
  {
    id: "nature",
    titre: "La Nature",
    emoji: "🌿",
    intro:
      "Chez Aristote, ce qui existe par nature a en soi-même un principe de mouvement, par opposition aux produits de l'art. La nature désigne aussi le milieu donné, qui existe sans intervention de l'homme — et la « nature » de l'homme lui-même, son donné biologique. Le problème : l'homme, être qui nie le donné naturel (Bataille), est-il pour autant un être d'anti-nature ? Ni simple animal, ni maître absolu du vivant : il se construit à la frontière entre nature et culture.",
    sections: [
      {
        titre: "Définir la nature : principe interne, milieu donné, nature humaine",
        contenu: [
          "Aristote, Physiques, II, 1 : parmi les choses qui existent, certaines existent par nature (les animaux, les plantes, les corps simples comme la terre, le feu, l'air, l'eau), d'autres par d'autres causes. Ce qui existe par nature a en lui-même un principe de mouvement : mouvement local, croissance et décroissance, altération. Au contraire, un lit ou un manteau est un produit de l'art, qui ne possède aucune tendance naturelle au changement, sauf par accident. La nature, c'est donc d'abord un principe interne, par opposition à la forme imposée de l'extérieur.",
          "Deuxième acception : la nature comme milieu extérieur — le donné qui existe sans intervention ou modification de l'homme. Troisième acception : la nature de l'homme lui-même, c'est-à-dire le donné biologique (corps, hérédité, instincts). Un même mot recouvre le monde, le milieu et notre constitution : d'où l'importance de préciser dans quel sens on l'emploie.",
          "Descartes, Principes de la philosophie, IV, § 203 : « Je ne reconnais aucune différence entre les machines que font les artisans et les divers corps que la nature seule compose » — les uns et les autres ne dépendent que de l'agencement de certaines parties de la matière. La nature devient une machine : le modèle mécanique ouvre la voie à une science qui connaît pour prévoir et prévoit pour agir.",
          "Bataille, L'Érotisme (1957) : l'homme est l'animal qui n'accepte pas simplement le donné naturel, qui le nie. Il change le monde extérieur naturel, il en tire des outils et des objets fabriqués qui composent un monde nouveau, le monde humain. Il se nie lui-même : il refuse à la satisfaction de ses besoins animaux le cours libre auquel l'animal n'apporterait pas de réserve.",
          "Rostand, Peut-on modifier l'homme ? : contrairement à ce qu'on croit volontiers, l'Homme a depuis longtemps cessé d'évoluer — l'histoire humaine n'a point ou guère altéré le statut de l'espèce (morphologie, physiologie). L'importance considérable du facteur social dans l'évolution humaine ne doit pas faire oublier que c'est le facteur biologique qui joue le rôle décisif au départ de l'aventure : le « miracle humain », par analogie avec le « miracle grec »."
        ]
      },
      {
        titre: "Dissertation corrigée : « Peut-on définir l'homme comme un être d'anti-nature ? » — introduction",
        contenu: [
          "Amorce (Pascal, Pensées, 793) : « Tous les corps, le firmament, les étoiles, la Terre et ses royaumes, ne valent pas le moindre des esprits, car il connaît tout cela, et les corps, rien. » S'il n'y a d'univers et de nature que pour l'homme en tant qu'il est doté d'un esprit et d'une intelligence, cela fait-il pour autant de nous des êtres d'anti-nature ?",
          "Analyse des termes : définir l'homme comme un être antinaturel, c'est le situer dans un rapport d'opposition à la nature — être homme, ou le devenir, supposerait alors un processus de négation de la nature. On entend la nature ici dans son acception la plus large : ce qui est donné au départ, ce qui existe sans intervention ou modification de l'homme — le milieu naturel et l'ensemble des choses innées, y compris le donné naturel de l'homme.",
          "Doxa : il semble communément admis, dans une certaine tradition philosophique, que l'homme et la nature constituent deux mondes opposés — l'homme se définirait par ce qu'il ajoute à la nature, voire par ce qu'il lui oppose.",
          "Problématisation et annonce : si l'homme semble bien pouvoir être défini comme un être d'anti-nature (maîtrise technique et scientifique, liberté comme commencement pur), l'illusion d'une volonté toute-puissante sur la nature doit être dénoncée (dépendance permanente au donné). Dès lors, ni anti-nature ni pure nature : l'homme ne se construit-il pas à la frontière entre les deux ?"
        ]
      },
      {
        titre: "Dissertation corrigée — 1re partie : la relation conflictuelle homme / nature",
        contenu: [
          "Contre une vision naïve qui vanterait les mérites d'un retour à la nature (à nos « racines »), il faut rappeler que la nature, au sens du milieu extérieur, représente un milieu hostile que l'homme doit affronter pour gagner sa survie, les conditions d'une existence durable et sa liberté. La maîtrise de la nature passe par le travail et la technique : transformation de la matière à l'aide d'outils, matière à laquelle l'homme donne une forme qui vient de lui.",
          "Platon, dans sa relecture du mythe de Prométhée (Protagoras), montre que l'homme est un être vulnérable, non doté des capacités physiques suffisantes pour assurer sa survie : il n'a pas d'autre choix que de devenir homo faber, en recevant le feu (auprès d'Athéna et Héphaïstos) pour fabriquer des outils, auxiliaires du travail humain.",
          "La nature n'est pas toujours bienveillante à l'égard de l'homme : comme le souligne Luc Ferry dans Le Nouvel ordre écologique (1992), « la nature [donne la vie] tout autant au virus du sida qu'au bébé phoque, à la peste et au choléra comme à la forêt et au ruisseau ». Sacrer la nature comme valeur absolue relève de la confusion.",
          "Par la connaissance, en particulier scientifique — la science comme connaissance des lois qui régissent les phénomènes naturels : connaître pour prévoir, prévoir pour agir — l'homme cherche non seulement à comprendre le milieu qui l'entoure, mais vise aussi la possibilité de soumettre cette nature. Le scientifique, dit Kant, « oblige la nature à répondre à ses questions » : son attitude vis-à-vis d'elle peut être considérée comme manipulation, intervention, parfois agression.",
          "Transition : l'homme semble bien pouvoir être défini comme un être d'anti-nature — d'une part par la maîtrise scientifique et technique, d'autre part parce que, dans cette opposition, il exprime sa liberté, ancrée dans la capacité de « commencement pur » (Kant) : se créer soi-même à partir d'un donné naturel dont l'homme apprend à se méfier, voire à rejeter. Mais si la nature est devenue ce que l'homme manipule et façonne à sa guise, n'est-il pas illusoire de croire que l'on peut en faire « ce que l'on veut », jusqu'à la supprimer purement et simplement ?"
        ]
      },
      {
        titre: "Dissertation corrigée — 2e partie : l'illusion de l'anti-nature",
        contenu: [
          "La vision du travail comme combat avec la nature et soumission de celle-ci aux désirs infinis de l'homme peut être discutée : le travail humain peut aussi être vu comme auxiliaire de la nature. Il ne s'agit pas alors de faire violence à la nature, mais bien de composer avec elle — l'homme ne crée rien de rien : il travaille avec un donné qu'il ne fait que transformer.",
          "La dépendance est permanente : notre hérédité génétique, les modifications chimiques ou hormonales de notre corps, nos connexions neuronales dictent ou influencent nos pensées, nos humeurs, nos actions. Croire que l'esprit peut tout nier du biologique relève d'une volonté toute-puissante imaginaire.",
          "Spinoza, lettre à Schuller (1674) : « les hommes se croient libres parce qu'ils sont ignorants des causes qui les poussent à agir ». La critique est redoutable : non seulement il serait illusoire de croire que nous pouvons nous délier de tout donné naturel, mais il serait même impossible de le vouloir.",
          "Transition : loin de se définir comme antinaturel, l'homme apparaît très dépendant de la nature, et cette dépendance lui est sans cesse rappelée par son corps — même s'il cherche en permanence à échapper à ce « carcan » qu'il n'a pas choisi, à le modifier, voire à le nier. Dès lors, la naturalité de l'homme ferait aussi partie de sa constitution : jusqu'où cette dépendance définit-elle la relation homme / nature ? Est-il possible d'envisager une relation d'harmonie ?"
        ]
      },
      {
        titre: "Dissertation corrigée — 3e partie : ni anti-nature ni pure nature, l'homme à la frontière",
        contenu: [
          "Épicure : régler nos désirs sur la nature pour accéder au bonheur — combattre les désirs superflus ou irréalisables (cf. cours sur le bonheur). La nature n'est plus une ennemie à soumettre mais une mesure : distinguer le nécessaire du superflu.",
          "Merleau-Ponty : « tout est naturel et fabriqué en l'homme ». La culture ne viendrait pas se greffer sur une couche préalable de pure nature qui attendrait d'être modifiée : l'homme est d'emblée naturel ET culturel, en ce qu'il est le seul être vivant capable de détourner une conduite purement biologique (à laquelle il ne peut échapper) en une conduite symbolique, culturelle — se nourrir, besoin biologique, est toujours un acte hautement culturel.",
          "Nous ne serions donc pas des animaux « dénaturés » au sens où nous aurions perdu une nature première, primitive, mais des animaux culturels, caractérisés par ce que Rousseau nomme la perfectibilité de l'homme — à ne pas entendre au plan moral, mais comme capacité à nous transformer nous-mêmes.",
          "Cette stratégie de détournement du donné naturel est l'expression de la liberté humaine, non pas comme négation ou opposition à la nature, mais comme dépassement et transformation. Notre liberté ne peut être qu'une liberté en situation : la finitude de notre liberté (qui ne peut pas s'affranchir de toute limite naturelle et culturelle) est ce qui la rend justement possible — c'est parce que je ne peux pas tout que je dois choisir. En imaginant un être humain immortel et délié de toute relation à la nature, quelle serait la possibilité et la valeur de sa liberté ?",
          "Bilan : l'homme n'est ni anti-nature, ni pure nature — il se construit à la frontière entre les deux. Ouverture : la crise écologique repose aujourd'hui le problème — faut-il poursuivre la maîtrise de la nature, ou réapprendre à composer avec elle (Ferry, Le Nouvel ordre écologique) ?"
        ]
      },
      {
        titre: "La nature : un concept polysémique et « énigmatique »",
        contenu: [
          "La nature est un concept polysémique : de quoi parlons-nous quand nous évoquons, quand nous invoquons, quand nous nous référons à la « nature » ? Les expressions du langage courant abondent : « la nature fait bien les choses », « la beauté de la nature », « un comportement naturel », « le naturel et l'artificiel », « c'est dans la nature de l'homme », « il faut protéger la nature »... Le mot est donc très utilisé, sans que l'on soit nécessairement capable de le définir.",
          "La nature est un objet de pensée « énigmatique » (Merleau-Ponty) : est-elle devant nous ? En nous ? Familière ? Mystérieuse ? Est-elle spontanéité, inclination, pulsion ? Est-elle fondement, origine de toute chose, ou ce contre quoi nous devons lutter ?",
          "À cette difficulté s'ajoute le fait que nous pouvons avoir une conception normative de la nature : une représentation construite, modelée par nos savoirs, nos valeurs, notre référentiel culturel. Aujourd'hui, face aux problématiques cruciales liées à l'environnement et à l'écologie, il est beaucoup question d'un retour à la nature — mais encore une fois, de quoi parle-t-on vraiment ?"
        ]
      },
      {
        titre: "Étymologies : natura/nascor, phusis/techné, culture/colere",
        contenu: [
          "Le mot nature vient du latin « natura », dérivé de « natus », participe passé de « nascor » (naître). Ce qui est naturel désignerait l'ensemble des éléments avec lesquels un être vient au monde : ce qui est donné à la naissance (inné, en nous), ce qui fait partie de notre enracinement biologique. Par exemple, le langage articulé est naturel à l'homme en ce sens qu'il a les capacités physiologiques d'articuler des sons.",
          "La nature s'oppose alors à la culture (du latin « colere » : entourer de soins, cultiver, travailler la terre) : serait culturel tout ce qui s'ajoute à la nature, tout ce qui n'existe pas comme tel dans la nature, qui procède d'une invention ou d'une transformation de l'homme.",
          "En grec, c'est « phusis » (de « phuomai » : faire pousser, croître, naître) qui désigne la nature, et renvoie à tout être naturel, par opposition à l'objet fabriqué, au monde de l'art et de la « techné » (toute production, donc le travail humain, l'art, les techniques). Dans le monde grec, la nature ne s'oppose donc pas à la culture, mais à la techné.",
          "La nature apparaît alors comme l'ensemble du réel sans la dimension artificielle, ce qui existe indépendamment de l'homme. L'artificiel (artefact : produit de l'art) désigne tout ce qui s'ajoute à la nature et ne pourrait exister sans l'intervention de l'homme. Pour Aristote, les choses qui existent par nature existent par elles-mêmes : sans intervention humaine, et avec leur principe de mouvement en elles-mêmes. Bacon résume : « l'art, c'est tout ce que l'homme ajoute à la nature » (Novum Organum).",
          "Attention : la distinction naturel/artificiel peut être remise en question. Ne peut-on pas considérer certains êtres vivants comme de belles machines, la nature comme un artisan ? Inversement, certaines machines sont conçues en s'inspirant de modèles naturels (la bionique : champ de recherche et d'ingénierie qui transpose dans l'électronique des dispositifs imités du monde vivant). Ne peut-on pas soutenir avec Descartes qu'il n'y a qu'une différence de degré, et non de nature, entre les êtres artificiels et les êtres naturels ?"
        ]
      },
      {
        titre: "Deux définitions de la nature : naturée et naturante (Spinoza)",
        contenu: [
          "Premier axe : la nature désigne l'ensemble des choses naturelles — ce que Spinoza, dans l'Éthique, nomme la Nature naturée. On retrouve ici l'idée de la nature comme l'ensemble des phénomènes qui existent dans l'univers, ce qui inclut l'homme lui-même comme un élément appartenant à cette nature, car soumis, par son corps, aux lois du mouvement et du vivant.",
          "Second axe : la nature désigne aussi une puissance d'engendrement — ce qui produit ces êtres naturels (la Nature naturante chez Spinoza). La nature « produit » la nature : elle fait jaillir ses propres formes sans l'intervention de l'homme. Elle devient alors « mère nature », une puissance qu'on peut presque personnifier, sacraliser, voire diviniser, comme l'ont fait de nombreuses traditions philosophiques ou religieuses.",
          "On retrouve dans la littérature et la poésie cette personnification de la nature, en particulier dans le romantisme, qui voit la nature comme « mère des images », source d'inspiration, mais aussi comme modèle indépassable que l'artiste, par son œuvre, idéalise et sublime (cf. fiche sur l'art)."
        ]
      },
      {
        titre: "La science moderne : la nature désacralisée",
        contenu: [
          "Avec l'avènement de la science moderne, la nature semble désacralisée : elle n'est plus une sorte de déesse qui crée les choses, mais devient, sous l'essor des sciences de la nature, l'ensemble des lois par lequel le réel est connu — les lois scientifiques que la physique découvre. La nature désigne alors, comme le dira Kant, « l'existence des choses en tant que celle-ci obéit à des lois naturelles ».",
          "Connue et connaissable, obéissant à des lois que la raison humaine peut modéliser et tester par l'expérimentation, la nature perd sa dimension sacrée, son statut de puissance mystérieuse à laquelle l'homme lui-même serait soumis. Non seulement l'homme peut connaître la nature, mais il devient capable de prévoir les phénomènes naturels et d'agir sur eux avec des moyens et des possibilités jamais égalés dans l'histoire des techniques humaines.",
          "Max Weber résume ce processus : « la science a opéré un désenchantement du monde » (Le Savant et le politique, 1917).",
          "D'où la question centrale : comment penser la place de l'homme dans cette nature à laquelle il appartient sans y appartenir entièrement, puisqu'il ne cesse de la transformer, d'y marquer son empreinte, de l'humaniser ?"
        ]
      },
      {
        titre: "Nature et liberté : l'homme au sein de la nature",
        contenu: [
          "L'être humain se construit-il contre la nature, au prix d'un arrachement à celle-ci, aux inclinations, aux pulsions ? Partant du fait que ce qui est soumis à des lois est déterminé (déterminisme de la nature), se pose la question de la place de l'homme au sein de cette nature, en tant qu'il se définit comme liberté : comment penser la possibilité pour l'homme d'échapper aux lois de la nature, c'est-à-dire de se constituer comme « une capacité de commencement pur » (Kant) ? La liberté fait-elle de nous des êtres d'exception au sein de la nature ?",
          "Il semble difficile d'admettre que la nature puisse servir de modèle à l'action humaine, et encore moins de fondement au droit, au risque de légitimer le droit par la force — donc par la nature (critique de la loi du plus fort). Mais alors, si la nature ne peut servir de norme à l'action humaine, sur quoi fonder celle-ci ? Sur quelles valeurs ? La culture — entendue comme la transformation par l'homme de la nature en lui et hors de lui — ne s'obtiendrait qu'au prix d'une lutte contre tout ce qui nous ramène à notre part naturelle, à notre « animalité ». N'est-ce pas là, comme l'a montré Kant, tout l'effort moral de l'homme : se donner d'autres principes que ses impulsions et ses inclinations ?",
          "Si l'homme semble pouvoir être défini comme le seul animal cultivé et éduqué — donc, en un certain sens, dénaturé (Rousseau) —, est-ce à dire que chez lui rien ne serait donné, et que tout serait construit, fabriqué, institué ? Notre humanité ne se construit-elle qu'au prix d'un certain artifice ? « On ne naît pas homme, on le devient » (Érasme).",
          "Éclairage par le langage : dans la parole articulée, l'homme se donne à voir et à entendre comme un être de nature ET de culture. Le langage est en partie naturel (il présuppose une base génétique et physiologique), mais la langue est une réalité culturelle : une convention de signes instituée par une communauté humaine, objet d'un apprentissage et d'une transmission.",
          "Comme l'écrit Merleau-Ponty : « il est impossible de superposer chez l'homme une première couche de comportement que l'on appellerait naturelle, et un monde culturel et fabriqué. Tout est fabriqué et tout est naturel chez l'homme » (Phénoménologie de la perception, 1945)."
        ]
      },
      {
        titre: "La nature croisée avec les autres notions du programme",
        contenu: [
          "Nature et science : la science nous fait-elle connaître la nature ? Pour comprendre l'être naturel, faut-il le considérer comme une machine ?",
          "Nature et technique : la technique ne sert-elle qu'à nous rendre maîtres de la nature ? La technique nous éloigne-t-elle de la nature ?",
          "Nature et art : faut-il penser l'art comme une imitation de la nature ? La seule beauté indiscutable est-elle la beauté naturelle ? Pourquoi trouvons-nous que la nature est belle ?",
          "Nature et liberté : être libre, est-ce s'arracher à la nature ? L'homme est-il libre par nature ?",
          "Nature et bonheur / justice / morale : la nature peut-elle être un modèle de justice ? Peut-on parler d'une nature humaine ?"
        ]
      },
      {
        titre: "La nature : un mot aux multiples visages",
        contenu: [
          "Terme polysémique : ce qui vit, ce qui est donné au départ (sans intervention de l'homme), ce qui s'oppose à l'artificiel (fabriqué par l'homme), relié au sauvage (silvae), au brut, au sacré, aux ressources, au vierge, au généreux — la « mère nature ».",
          "« Mère nature » : origine et engendrement, elle veille et nourrit sans intervention de l'homme — Spinoza parle de « nature naturante ».",
          "« Chassez le naturel, il revient au galop » : ce qui relève de l'inné ne peut être contenu par la culture — l'homme tente de briguer la nature (une mauvaise nature ?).",
          "« La nature fait bien les choses » : ordre naturel et finalité chez Aristote, comme si la nature était intelligente.",
          "« C'est dans sa nature » : ce qui ne se modifie pas, l'essence même d'un être.",
          "Idée de cosmos : une totalité ordonnée."
        ]
      },
      {
        titre: "Prométhée et Épiméthée : la fragilité de l'homme",
        contenu: [
          "Dans le mythe (Protagoras), Épiméthée distribue toutes les qualités aux animaux et oublie l'homme : la nature ne lui a rien donné.",
          "Prométhée vole le feu (et la technique) pour compenser : l'homme est un être fragile qui dépend de l'éducation et de l'artifice.",
          "Chez Léonard de Vinci, la nature sert de modèle : les machines volantes s'inspirent des chauves-souris. L'outil et la technique sont des ruses de la raison.",
          "Ne pas confondre autarcie et solitude : l'homme est le plus dépendant des animaux."
        ]
      },
      {
        titre: "Exister par nature ou par l'art",
        contenu: [
          "Exister par nature : sans intervention de l'homme, produit par la puissance d'engendrement de la nature — spontanéité, mouvement, vivant.",
          "Exister par l'art : auxiliaire, artefact, mouvement mécanique — la montre, l'horloge, les automates.",
          "La médecine est auxiliaire de la nature : elle aide au fonctionnement normal — sauf dans le transhumanisme, où l'on cherche à dépasser la nature.",
          "Pour Descartes, le mouvement est le même dans la nature et dans la machine."
        ]
      },
      {
        titre: "Savoir, instinct, pulsion : l'homme entre nature et liberté",
        contenu: [
          "Le savoir est différent de l'instinct, qui lui-même est différent de la pulsion : tendance interne qui exige une réponse immédiate.",
          "Kant passe par l'éducation — le soin, la discipline, l'instruction — sous forme de loi morale pour atteindre l'autonomie : être capable d'obéir à la loi qui est en nous contre la loi naturelle.",
          "Bataille (1957) : humaniser, c'est une double négation de la nature — hors de nous par le travail, en nous en arrêtant notre « animalité » par l'éducation.",
          "L'homme se distingue par la perfectibilité et le désir d'améliorer la vie, qui se manifeste sous la forme de désirs et de pulsions : la loi a pour fonction de réguler le pulsionnel.",
          "Les comportements qui nous semblent naturels sont souvent des conventions, donc de la culture (l'amour, par exemple).",
          "Exemple : se nourrir est vital mais aussi culturel — on peut se forcer à ne pas manger ou céder à la gourmandise : la liberté est autre chose que la nature."
        ]
      },
      {
        titre: "Domination ou devoirs envers la nature",
        contenu: [
          "Les penseurs modernes de l'État refusent la loi du plus fort, qui est celle de la nature : l'État et le droit ne se fondent pas sur la naturalité.",
          "Dérive : le darwinisme social, qui prétend que les sociétés évoluent avec des rapports de domination naturels et des classes sociales légitimes.",
          "Descartes : « Désormais, nous sommes devenus comme maîtres et possesseurs de la nature » ; Heidegger voit dans la modernité le moment où l'homme s'apprête à s'emparer intégralement de la domination de la terre.",
          "La science cherche à soumettre la nature en agissant sur elle — mais l'homme a peut-être des devoirs envers la nature : une éthique."
        ]
      }
    ],
    cartes: [
      { q: "Chez Aristote, qu'est-ce qui distingue ce qui existe par nature ?", r: "Avoir en soi-même un principe de mouvement et de repos (mouvement local, croissance et décroissance, altération). Au contraire, le produit de l'art (un lit, un manteau) n'a aucune tendance naturelle au changement, sauf par accident." },
      { q: "Que montre le mythe de Prométhée relu par Platon (Protagoras) ?", r: "L'homme, être vulnérable, n'est pas doté des capacités physiques suffisantes pour survivre : il doit devenir homo faber — le feu et la technique (outils, auxiliaires du travail) lui permettent d'affronter un milieu naturel hostile." },
      { q: "Pourquoi Descartes compare-t-il les corps naturels à des machines ?", r: "Principes, IV, § 203 : aucune différence entre les machines des artisans et les corps que la nature compose — les uns et les autres ne dépendent que de l'agencement de parties de la matière. La nature devient un objet mécanique, connaissable et manipulable." },
      { q: "Que signifie « l'homme est l'animal qui nie le donné naturel » (Bataille) ?", r: "L'homme refuse à ses besoins animaux le cours libre de l'animal : il se nie lui-même et transforme le monde naturel en monde humain (outils, objets fabriqués). La culture naît de cette négation du donné." },
      { q: "Que répond Luc Ferry à l'idolâtrie de la nature ?", r: "Le Nouvel ordre écologique : la nature donne la vie tout autant au virus du sida qu'au bébé phoque, à la peste et au choléra comme à la forêt et au ruisseau. La nature n'est pas bienveillante : la sacrer comme valeur absolue est une confusion." },
      { q: "Que signifie la formule « connaître pour prévoir, prévoir pour agir » ?", r: "La science moderne connaît les lois qui régissent les phénomènes naturels afin d'agir sur la nature : Kant dit que le scientifique « oblige la nature à répondre à ses questions ». La connaissance devient instrument de maîtrise." },
      { q: "Quelle est la critique de Spinoza contre la liberté « toute-puissante » ?", r: "Lettre à Schuller (1674) : « les hommes se croient libres parce qu'ils sont ignorants des causes qui les poussent à agir ». Il est illusoire de croire qu'on peut se délier de tout donné naturel (hérédité, corps, affects) — et même impossible de le vouloir." },
      { q: "Que veut dire Merleau-Ponty par « tout est naturel et fabriqué en l'homme » ?", r: "Nature et culture sont indissociables : la culture ne se greffe pas sur une couche de pure nature. L'homme est d'emblée naturel et culturel — le seul être vivant capable de détourner une conduite biologique en une conduite symbolique." },
      { q: "Qu'est-ce que la perfectibilité chez Rousseau ?", r: "La capacité propre à l'homme de se transformer lui-même (à ne pas entendre au plan moral). Nous ne sommes pas des animaux « dénaturés » ayant perdu une nature première, mais des animaux culturels." },
      { q: "Pourquoi Épicure invite-t-il à régler nos désirs sur la nature ?", r: "Pour accéder au bonheur : distinguer les désirs naturels et nécessaires des désirs superflus ou irréalisables, et combattre ces derniers. La nature devient une mesure, non une ennemie." },
      { q: "Pourquoi la finitude rend-elle la liberté possible ?", r: "La liberté est une liberté en situation : c'est parce que je ne peux pas tout (limites naturelles et culturelles) que je dois choisir. Un être immortel et délié de toute relation à la nature n'aurait ni la même possibilité ni la même valeur de liberté." },
      { q: "Que montre Jean Rostand sur l'évolution humaine ?", r: "L'Homme a cessé d'évoluer : l'histoire humaine n'a guère altéré le statut de l'espèce (morphologie, physiologie). Le facteur social est considérable, mais le facteur biologique reste décisif au départ du « miracle humain »." },
      { q: "Quelle est l'étymologie de « nature » et de « culture » ?", r: "Nature vient du latin natura, dérivé de nascor (naître) : ce avec quoi un être vient au monde, le donné à la naissance (inné). Culture vient de colere (entourer de soins, cultiver, travailler la terre) : tout ce qui s'ajoute à la nature, qui procède d'une invention ou transformation de l'homme." },
      { q: "À quoi s'oppose la nature (phusis) dans le monde grec ?", r: "À la techné (toute production : travail humain, art, techniques), non à la culture. Phusis (de phuomai : faire pousser, croître) renvoie à tout être naturel, par opposition à l'objet fabriqué et au monde de l'art." },
      { q: "Que sont la Nature naturée et la Nature naturante chez Spinoza ?", r: "Nature naturée (Éthique) : l'ensemble des choses naturelles, des phénomènes de l'univers — incluant l'homme, soumis par son corps aux lois du mouvement et du vivant. Nature naturante : la puissance d'engendrement qui produit ces êtres — la « mère nature », puissance qu'on peut sacraliser, voire diviniser." },
      { q: "Comment le romantisme représente-t-il la nature ?", r: "Comme « mère des images », source d'inspiration, mais aussi comme modèle indépassable que l'artiste, par son œuvre, idéalise et sublime." },
      { q: "Que signifie le « désenchantement du monde » (Weber) ?", r: "La science a désacralisé la nature : elle n'est plus une déesse créatrice ni une puissance mystérieuse, mais l'ensemble des lois que la raison modélise et teste par l'expérimentation (Kant : « l'existence des choses en tant que celle-ci obéit à des lois naturelles »). L'homme peut la connaître, la prévoir, agir sur elle." },
      { q: "Pourquoi la nature ne peut-elle pas fonder le droit ni l'action morale ?", r: "Parce que ce serait légitimer le droit par la force (critique de la loi du plus fort). Si la nature n'est pas une norme, l'homme doit fonder l'action sur des valeurs : tout l'effort moral (Kant) consiste à se donner d'autres principes que ses impulsions et ses inclinations." },
      { q: "Que montre l'exemple du langage sur le rapport nature/culture ?", r: "Le langage articulé est en partie naturel (base génétique et physiologique), mais la langue est une réalité culturelle : convention de signes instituée par une communauté, objet d'apprentissage et de transmission. L'homme est un être de nature ET de culture." },
      { q: "Qu'est-ce que la bionique, et quel problème pose-t-elle ?", r: "Un champ de recherche et d'ingénierie qui transpose dans l'électronique des dispositifs imités du monde vivant. Elle brouille l'opposition naturel/artificiel : les machines s'inspirent du naturel, et le vivant peut être pensé comme une machine." },
      { q: "Quelle est la double négation de la nature selon Bataille ?", r: "Humaniser = nier la nature deux fois : hors de nous par le travail, et en nous en arrêtant notre « animalité » par l'éducation (L'Érotisme, 1957)." },
      { q: "Quelle est la différence entre instinct et pulsion ?", r: "L'instinct : comportements non réfléchis, infaillibles, qui assurent la conservation de l'espèce entière sans hésitation. La pulsion : tendance interne qui exige une réponse immédiate." },
      { q: "Qu'illustre le mythe de Prométhée et Épiméthée ?", r: "La nature n'a rien donné à l'homme (Épiméthée l'oublie) : Prométhée lui vole le feu et la technique — l'homme est fragile et dépend de l'éducation et de l'artifice." }
    ],
    quiz: [
      { q: "Chez Aristote, ce qui existe par nature se caractérise par :", choix: ["L'absence de tout mouvement", "Un principe interne de mouvement et de repos", "Le fait d'être fabriqué par l'homme", "Sa perfection"], rep: 1 },
      { q: "Dans le mythe de Prométhée (Protagoras), l'homme doit devenir homo faber car il est :", choix: ["Plus fort que les animaux", "Un être vulnérable sans capacités physiques suffisantes", "Déjà pleinement civilisé", "Immortel"], rep: 1 },
      { q: "Pour Descartes, la différence entre machine et corps naturel est :", choix: ["Absolue : le corps a des principes propres", "De degré : les deux ne dépendent que de l'agencement de parties de la matière", "Théologique", "Indifférente à la science"], rep: 1 },
      { q: "« La nature donne la vie tout autant au virus du sida qu'au bébé phoque » résume la thèse de :", choix: ["Épicure", "Luc Ferry", "Merleau-Ponty", "Rousseau"], rep: 1 },
      { q: "Selon Spinoza, les hommes se croient libres parce que :", choix: ["Ils ont une âme immatérielle", "Ils ignorent les causes qui les poussent à agir", "La nature est rationnelle", "La société le leur enseigne"], rep: 1 },
      { q: "« Tout est naturel et fabriqué en l'homme » signifie :", choix: ["L'homme est une machine", "Nature et culture sont indissociables", "La culture remplace la nature", "L'homme est purement biologique"], rep: 1 },
      { q: "La perfectibilité de l'homme (Rousseau) désigne :", choix: ["Un progrès moral garanti", "La capacité à se transformer soi-même", "La perfection de la nature", "L'instinct de survie"], rep: 1 },
      { q: "Pour Épicure, régler ses désirs sur la nature sert à :", choix: ["Soumettre la nature", "Accéder au bonheur", "Justifier la technique", "Nier le corps"], rep: 1 },
      { q: "« C'est parce que je ne peux pas tout que je dois choisir » illustre :", choix: ["Le déterminisme", "La liberté en situation (finitude)", "Le libre arbitre absolu", "Le fatalisme"], rep: 1 },
      { q: "Selon Jean Rostand, l'évolution humaine s'explique par :", choix: ["Le facteur biologique seul", "Le facteur social seul", "Le facteur biologique décisif au départ, le facteur social ensuite", "Le pur hasard"], rep: 2 },
      { q: "Le mot « nature » vient du latin natura, dérivé de :", choix: ["nare (nager)", "nascor (naître)", "novus (nouveau)", "nativus (native)"], rep: 1 },
      { q: "Dans le monde grec, la nature (phusis) s'oppose à :", choix: ["La culture", "La techné (toute production humaine)", "La politique", "La logique"], rep: 1 },
      { q: "Chez Spinoza, la Nature naturante désigne :", choix: ["L'ensemble des choses naturelles", "La puissance d'engendrement qui produit les êtres naturels", "La nature sauvage et préservée", "Le monde artificiel"], rep: 1 },
      { q: "« La science a opéré un désenchantement du monde » est de :", choix: ["Descartes", "Max Weber", "Bacon", "Aristote"], rep: 1 },
      { q: "Pourquoi la nature ne peut-elle pas fonder le droit ?", choix: ["Parce qu'elle est muette", "Parce que ce serait légitimer le droit par la force (loi du plus fort)", "Parce que le droit est d'origine divine", "Parce que la nature est injuste"], rep: 1 },
      { q: "Selon Merleau-Ponty, chez l'homme :", choix: ["La culture remplace la nature", "Tout est fabriqué et tout est naturel", "Rien n'est naturel", "Seul l'instinct compte"], rep: 1 },
      { q: "« Désormais, nous sommes devenus comme maîtres et possesseurs de la nature » — qui ?", choix: ["Bacon", "Descartes", "Kant", "Heidegger"], rep: 1 },
      { q: "« L'intelligence de l'homme a été celle de l'homo faber avant d'être celle du sapiens » — qui ?", choix: ["Bergson", "Rousseau", "Marx", "Aristote"], rep: 0 },
      { q: "Pour Kant, l'autonomie morale consiste à :", choix: ["Suivre la loi naturelle", "Obéir à la loi qui est en nous contre la loi naturelle", "S'affranchir de toute loi", "Imiter la nature"], rep: 1 },
    ]
  }
];

const CITATIONS = [
  { texte: "Il n'y a pas une religion mais des phénomènes religieux.", auteur: "Mauss", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Dieu n'est ni dans le ciel, ni dans les enfers : il est en nous.", auteur: "Gandhi", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Je ne peux concevoir qu'une telle horloge puisse exister sans horloger.", auteur: "Voltaire", notion: "La Religion", notions: ["La Religion"] },
  { texte: "J'entends par cause de soi... l'essence enveloppe l'existence.", auteur: "Spinoza", notion: "La Religion", notions: ["La Religion"] },
  { texte: "La volonté de Dieu est l'asile de l'ignorance.", auteur: "Spinoza (1670)", notion: "La Religion", notions: ["La Religion"] },
  { texte: "On ne peut ni prouver ni réfuter l'existence de Dieu.", auteur: "Kant", notion: "La Religion", notions: ["La Religion"] },
  { texte: "La religion est un phénomène éminemment collectif.", auteur: "Durkheim", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Nous appelons illusion une croyance lorsque la réalisation d'un désir est prévalente.", auteur: "Freud", notion: "La Religion", notions: ["La Religion"] },
  { texte: "La foi enseigne ce qu'on ne peut savoir.", auteur: "Schopenhauer", notion: "La Religion", notions: ["La Religion"] },
  { texte: "La foi est sensible au cœur et non à la raison.", auteur: "Pascal", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Croire pour comprendre.", auteur: "Saint Augustin", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Le cœur a ses raisons que la raison ne connaît point.", auteur: "Pascal", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Il a fallu limiter le savoir pour faire place à la foi.", auteur: "Kant", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Sapere aude ! Aie le courage de te servir de ton propre entendement.", auteur: "Kant", notion: "Les Lumières", notions: ["La Religion", "La Nature"] },
  { texte: "La religion est le soupir de la créature opprimée… l'opium du peuple.", auteur: "Marx", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Abolir la religion en tant que bonheur illusoire du peuple, c'est exiger son bonheur réel.", auteur: "Marx", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Dieu est mort ! Dieu reste mort ! Et c'est nous qui l'avons tué !", auteur: "Nietzsche", notion: "La Religion", notions: ["La Religion"] },
  { texte: "La religion est un système solidaire de croyances et de pratiques relatives à des choses sacrées…", auteur: "Durkheim", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Dieu veut-il empêcher le mal et ne le peut-il pas ?…", auteur: "Épicure", notion: "Le paradoxe d'Épicure", notions: ["La Religion", "La Nature"] },
  { texte: "Que sais-je ?", auteur: "Montaigne", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Le symbole donne à penser.", auteur: "Paul Ricœur", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Il ne faut pas un grand art… pour prouver que des chrétiens doivent se tolérer les uns les autres.", auteur: "Voltaire", notion: "La tolérance", notions: ["La Religion", "La Nature"] },

  { texte: "Les êtres qui existent par nature ont en elles-mêmes un principe de mouvement et de repos.", auteur: "Aristote", notion: "La Nature", notions: ["La Nature"] },
  { texte: "Je ne reconnais aucune différence entre les machines que font les artisans et les divers corps que la nature seule compose.", auteur: "Descartes", notion: "La Nature", notions: ["La Nature"] },
  { texte: "L'homme est l'animal qui n'accepte pas simplement le donné naturel, qui le nie.", auteur: "Bataille", notion: "La Nature", notions: ["La Nature"] },
  { texte: "Tous les corps, le firmament, les étoiles, la Terre et ses royaumes, ne valent pas le moindre des esprits, car il connaît tout cela, et les corps, rien.", auteur: "Pascal", notion: "La Nature", notions: ["La Nature"] },
  { texte: "Les hommes se croient libres parce qu'ils sont ignorants des causes qui les poussent à agir.", auteur: "Spinoza", notion: "La Nature", notions: ["La Nature"] },
  { texte: "Tout est fabriqué et tout est naturel chez l'homme.", auteur: "Merleau-Ponty", notion: "La Nature", notions: ["La Nature"] },
  { texte: "La nature [donne la vie] tout autant au virus du sida qu'au bébé phoque, à la peste et au choléra comme à la forêt et au ruisseau.", auteur: "Luc Ferry", notion: "La Nature", notions: ["La Nature"] },
  { texte: "Contrairement à ce qu'on croit volontiers, l'Homme a depuis longtemps cessé d'évoluer.", auteur: "Jean Rostand", notion: "La Nature", notions: ["La Nature"] },
  { texte: "L'art, c'est tout ce que l'homme ajoute à la nature.", auteur: "Bacon", notion: "La Nature", notions: ["La Nature"] },
  { texte: "La nature est l'existence des choses en tant que celle-ci obéit à des lois naturelles.", auteur: "Kant", notion: "La Nature", notions: ["La Nature"] },
  { texte: "La science a opéré un désenchantement du monde.", auteur: "Max Weber", notion: "La Nature", notions: ["La Nature"] },
  { texte: "On ne naît pas homme, on le devient.", auteur: "Érasme", notion: "La Nature", notions: ["La Nature"] },
  { texte: "(La superstition) est la crainte de Dieu mal ordonnée.", auteur: "Épicure", notion: "La Religion", notions: ["La Religion"] },
  { texte: "L'homme sans religion ne fait que flotter sans répit entre l'espérance et la crainte — et donc est crédule.", auteur: "Spinoza", notion: "La Religion", notions: ["La Religion"] },
  { texte: "L'homme fait la religion, la religion ne fait pas l'homme.", auteur: "Marx", notion: "La Religion", notions: ["La Religion"] },
  { texte: "L'homme, ce n'est pas un être abstrait, installé hors du monde. L'homme, c'est le monde de l'homme, l'État, la société.", auteur: "Marx", notion: "La Religion", notions: ["La Religion"] },
  { texte: "La religion est une conscience du monde à l'envers.", auteur: "Marx", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Le secret de leur force est la force de ces désirs.", auteur: "Freud", notion: "La Religion", notions: ["La Religion"] },
  { texte: "Le savoir est en effet d'une matière plus dure que la foi, si bien que, s'ils s'entrechoquent, c'est la foi qui se brise.", auteur: "Schopenhauer", notion: "La Religion", notions: ["La Religion"] },
  { texte: "L'intelligence de l'homme a été celle de l'homo faber avant d'être celle du sapiens, c'est-à-dire la capacité à créer des outils et des outils à créer des outils.", auteur: "Bergson", notion: "La Nature", notions: ["La Nature"] },
  { texte: "Ce que nous ne sommes pas, et ce que nous n'avons pas, tels sont les objets du désir et de l'amour.", auteur: "Platon", notion: "La Nature", notions: ["La Nature"] },
  { texte: "Désormais, nous sommes devenus comme maîtres et possesseurs de la nature.", auteur: "Descartes", notion: "La Nature", notions: ["La Nature"] },
  { texte: "La modernité est le moment où l'homme s'apprête à s'emparer intégralement de la domination de la terre.", auteur: "Heidegger", notion: "La Nature", notions: ["La Nature"] },
];

const AUTEURS = [
  { nom: "Mauss", idee: "La pluralité du religieux", detail: "« Il n'y a pas une religion mais des phénomènes religieux » : penser la religion dans la pluralité." },
  { nom: "Kant", notions: ["La Religion", "La Nature"], idee: "Foi rationnelle, limites de la connaissance, autonomie morale", priorite: true, oeuvres: "Critique de la raison pure (1781/1787), Critique de la raison pratique (1788), La Religion dans les limites de la simple raison (1793), Qu'est-ce que les Lumières ? (1784)", detail: "La connaissance théorique est limitée aux phénomènes : Dieu n'est pas un objet d'expérience possible, la raison spéculative ne peut prouver son existence (sans conclure à l'inexistence). Dans la raison pratique, Dieu et l'immortalité de l'âme sont des postulats liés au souverain bien. La religion véritable doit être rapportée à la moralité : les rites ne remplacent pas la bonne conduite. Distinction capitale : foi rationnelle pratique ≠ connaissance théorique de Dieu. À mobiliser : religion/raison ; foi/savoir ; morale/religion ; preuve de Dieu." },
  { nom: "Pascal", idee: "Misère de l'homme, pari, cœur et raison", priorite: true, oeuvres: "Pensées (1670, posthume)", detail: "L'homme est à la fois capable de vérité et fragile, fini, inquiet : grandeur et misère. Le « cœur » désigne une forme de connaissance première, non le simple sentiment. Le pari ne prouve pas Dieu : il examine la décision de vivre avec l'incertitude. Critique le divertissement, qui détourne de la condition mortelle. À mobiliser : peut-on prouver Dieu ? foi et irrationalité ; bonheur, mort, divertissement." },
  { nom: "Épicure", notions: ["La Religion", "La Nature"], idee: "Les dieux, la mort et la libération de la peur", priorite: true, oeuvres: "Lettre à Ménécée, Lettre à Hérodote, Maximes capitales", detail: "Il admet les dieux, mais bienheureux et incorruptibles, étrangers aux interventions des représentations populaires. La crainte des dieux et de la mort trouble l'âme ; la philosophie libère de ces peurs. « La mort n'est rien pour nous » : l'argument supprime l'angoisse, non l'importance de la vie. Idéal sobre et tranquille — ne pas confondre avec l'hédonisme de la démesure. La superstition est « la crainte de Dieu mal ordonnée » : les dieux primitifs entretiennent la peur ; la religion peut manipuler et limiter l'homme — la raison est nécessaire." },
  { nom: "Durkheim", idee: "Religion et société", priorite: true, oeuvres: "Les Formes élémentaires de la vie religieuse (1912)", detail: "La religion est un fait social : croyances et pratiques relatives à des choses sacrées, qui unissent les fidèles en une communauté morale. Distinction sacré/profane centrale. Les rites réactivent le groupe et produisent de la solidarité ; certaines forces du sacré sont des forces de la société éprouvées par les individus. Ne pas réduire la thèse à « les hommes inventent Dieu pour se contrôler ». « La religion est un phénomène éminemment collectif » — thèse fragilisée par la laïcisation (religion devenue affaire privée). Faits sociaux : manières d'agir, de penser, de sentir qui s'imposent à l'individu (coercition invisible)." },
  { nom: "Freud", idee: "Religion, désir et illusion", priorite: true, oeuvres: "L'Avenir d'une illusion (1927), Malaise dans la culture (1930)", detail: "Décoder, non réfuter : Freud écrit comme psychanalyste, pas comme philosophe \u2014 il décode les mécanismes psychiques cachés derrière l'art, la morale et la religion.\n\n« Nous appelons illusion une croyance lorsque la réalisation d'un désir est prévalente » : une illusion n'est ni une simple erreur ni une idée délirante \u2014 ce qui la définit, c'est le désir qui la porte.\n\nLe cadre : la topique freudienne \u2014 conscient (pensées, perceptions), préconscient (souvenirs, connaissances emmagasinées), inconscient (instincts, peurs, traumatismes, violence, égoïsme). La conscience n'est que la partie émergée de l'iceberg.\n\nPourquoi la religion ? Une double menace : la nature (puissance aveugle et destructrice : catastrophes, maladies, vieillesse, mort) et la civilisation (liens fragiles et violents entre les hommes). Face à la nature, l'homme démuni transpose la protection parentale à l'échelle cosmique : le père devient Dieu.\n\nUne triple mission : anthropomorphiser (négocier avec la nature par les rites et la prière), consoler (justice divine et au-delà face aux injustices terrestres), sacraliser les interdits (empêcher les hommes de s'entre-détruire).\n\nLe dépassement : la religion maintient l'humanité dans une minorité intellectuelle et affective permanente, impose des dogmes indiscutables et paralyse l'esprit critique (effet anesthésiant). Le pari de Freud : quitter les béquilles de la foi pour la science et la raison \u2014 austères, sans paradis magique, mais porteuses de vérité objective.\n\nLimite : expliquer psychiquement la croyance n'est pas réfuter son objet (sophisme génétique)." },
  { nom: "Marx", idee: "Religion, souffrance et idéologie", priorite: true, oeuvres: "Contribution à la critique de la philosophie du droit de Hegel, Introduction (1844)", detail: "Pourquoi des êtres humains se tournent-ils vers la religion dans un monde marqué par la souffrance et les inégalités ?\n\nLe matérialisme historique : la vie sociale influence les consciences \u2014 conditions de vie (travail, richesse, rapports de classe) → organisation sociale (inégalités, exploitation, pouvoir) → idées et croyances (morale, droit, religion). Prolonge Feuerbach : la théologie est une anthropologie.\n\n« La religion est le soupir de la créature opprimée, le cœur d'un monde sans cœur, et l'âme de conditions sans âme. C'est l'opium du peuple. » (1844) : elle console, mais ne supprime pas la cause de la souffrance.\n\nDeux mécanismes de domination : l'aliénation et la légitimation.\n\nLa démarche : comprendre les causes sociales → critiquer les inégalités → agir sur les conditions de vie. « Abolir la religion en tant que bonheur illusoire du peuple, c'est exiger son bonheur réel. »\n\nLimites de la critique marxiste : Max Weber, Émile Durkheim, Martin Luther King \u2014 des mouvements religieux ont nourri des luttes pour la justice.\n\n« L'homme fait la religion, la religion ne fait pas l'homme » : c'est l'homme — plongé dans la misère et les rapports de dominant à dominé — qui produit la religion, qui grandit dans la misère. L'ouvrier ne doit pas être paralysé dans l'aliénation.\n\nOuverture : faut-il changer les croyances, ou changer le monde ?" },
  { nom: "Descartes", idee: "Dieu, vérité et fondement de la connaissance", priorite: true, oeuvres: "Méditations métaphysiques (1641)", detail: "Arguments en faveur de l'existence de Dieu à partir de l'idée d'un être parfait et de la causalité de cette idée ; Dieu, parfait et non trompeur, garantit la vérité des idées claires et distinctes. Ne pas présenter ces arguments comme des preuves unanimement admises : objections nombreuses, notamment sur le cercle cartésien. La « preuve » présuppose déjà de croire en Dieu : elle confirme la foi mais ne l'établit pas. La religion répond aussi au besoin affectif de protection et au besoin intellectuel de compréhension." },
  { nom: "Nietzsche", idee: "Critique du christianisme et mort de Dieu", priorite: true, oeuvres: "Le Gai Savoir (1882/1887), Ainsi parlait Zarathoustra (1883-1885), Généalogie de la morale (1887)", detail: "Critique une morale qui dévalorise le corps, les instincts et la vie terrestre au profit d'un arrière-monde ; généalogie des valeurs et ressentiment. « Dieu est mort » = effondrement culturel de la puissance organisatrice de la croyance chrétienne en Europe, et crise de valeurs — pas la simple découverte que Dieu n'existe pas. Question : comment créer des valeurs après la perte du fondement transcendant ?" },
  { nom: "Bergson", idee: "Religion statique et religion dynamique", priorite: true, oeuvres: "Les Deux Sources de la morale et de la religion (1932)", detail: "Religion statique : fonction fabulatrice qui protège la société et les individus contre certaines inquiétudes (lien horizontal : réponse culturelle et collective face au risque de désordre social). Religion dynamique : expérience mystique et élan créateur qui dépasse les habitudes collectives. Autre lecture critique : la religion impose la superstition et mène aisément à l'immoralité — plus elle est extrême, plus l'homme y est attaché ; double paradoxe (supérieure à d'autres pratiques malgré son absurdité ; remet en cause le statut d'« être intelligent » de l'homme, l'animal paraissant plus raisonnable). À mobiliser : institution et expérience ; mysticisme ; morale ouverte/fermée." },
  { nom: "Kierkegaard", idee: "Foi, paradoxe et subjectivité", priorite: true, oeuvres: "Crainte et tremblement (1843), Post-scriptum définitif et non scientifique aux Miettes philosophiques (1846)", detail: "La foi est un engagement du sujet singulier, avec risque — pas la conclusion d'une démonstration objective. Crainte et tremblement : Abraham met en scène le paradoxe d'une relation absolue à Dieu qui ne se traduit pas sans reste dans la morale universelle. Ne pas y voir une autorisation générale de désobéir : c'est un paradoxe religieux extrême et problématique. La foi est un saut au-delà de la raison." },
  { nom: "Saint Augustin", idee: "Intériorité, grâce et foi", priorite: true, oeuvres: "Confessions, La Cité de Dieu, De libero arbitrio", detail: "Articule foi et intelligence : croire n'est pas renoncer à comprendre, comprendre approfondit ce que l'on croit — « croire pour comprendre ». Intériorité, mémoire, volonté, dépendance à la grâce. Le mal n'est pas une substance créée par Dieu mais une privation/corruption du bien." },
  { nom: "Montaigne", idee: "Le « Que sais-je ? »", oeuvres: "Essais (« Des cannibales », « De la coutume »)", detail: "Modestie de la raison humaine ; relativise les certitudes ethnocentriques et invite à examiner les croyances héritées. Utile pour la tolérance et la critique du dogmatisme — mais pas un relativiste affirmant que toutes les croyances se valent." },
  { nom: "Rousseau", notions: ["La Religion", "La Nature"], idee: "La religion naturelle et la religion civile", oeuvres: "Émile (Profession de foi du vicaire savoyard), Du contrat social", detail: "Religion naturelle fondée sur la conscience morale, le sentiment intérieur et l'ordre du monde — sans dogme ni rites, tout est basé sur les sensations. Religion civile : ensemble minimal de croyances favorisant le lien politique. Distinguer religion personnelle, religion civile et religions instituées. Opposé à Voltaire sur la religion." },
  { nom: "Voltaire", idee: "Déisme et tolérance", oeuvres: "Traité sur la tolérance (1763), Dictionnaire philosophique", detail: "Combat le fanatisme, l'intolérance et la persécution — non toute croyance. Déisme : un Dieu créateur accessible à la raison, sans dogmes révélés (« l'horloger »). Le Traité sur la tolérance est la référence pour la liberté de conscience. Non-pratiquant mais croyant au sens métaphysique." },
  { nom: "Sartre", idee: "Athéisme et responsabilité", oeuvres: "L'existentialisme est un humanisme (1946)", detail: "Sans Dieu créateur, l'existence humaine ne reçoit pas d'essence ni de finalité prédéterminée : l'homme est responsable de ce qu'il fait de lui-même. L'athéisme accentue la responsabilité plutôt qu'il ne conduit au désespoir. Écho de l'homo areligiosus d'Eliade : il peut se faire lui-même." },
  { nom: "Schopenhauer", idee: "Séparer foi et savoir", oeuvres: "Sur la religion (§175, Parerga et Paralipomena)", detail: "« La foi enseigne ce qu'on ne peut savoir » : foi et savoir doivent être séparés, la croyance religieuse s'inscrit dans les limites de la raison. La « preuve » cartésienne confirme la foi mais ne l'établit pas. La foi comme connaissance sui generis (« croire pour comprendre », Saint Augustin) — le mystère n'est pas un « problème ». Nuance : « rien pourtant qui soit inconciliable avec les résultats de la raison ». Plus largement : la volonté, force aveugle qui nourrit désir et souffrance ; les religions comme expressions symboliques de vérités métaphysiques ; importance de l'ascétisme et de la compassion. Il distingue la vérité « crue » (religieuse, crue sans être connue) et la vérité « sue » (scientifique) : religion et science peuvent coexister si elles restent séparées, mais « le savoir est d'une matière plus dure que la foi — s'ils s'entrechoquent, c'est la foi qui se brise »." },
  { nom: "Mircea Eliade", idee: "L'homo religiosus et l'expérience du sacré", oeuvres: "Le Sacré et le profane, Traité d'histoire des religions", detail: "Le sacré est ce qui distingue l'humain du divin : réalité absolue, transcendante car séparée de nous et à l'origine de l'homme — la cause est supérieure à l'humain. Le sacré se manifeste par des hiérophanies et structure un espace et un temps qualitativement différenciés. L'homo areligiosus refuse la transcendance et ne peut prendre appui sur la religion pour donner sens à sa vie — mais il n'a pas tort : il peut se faire lui-même. Approche phénoménologique influente, pas un consensus incontesté de l'anthropologie." },
  { nom: "Monod", idee: "Science et absence de finalité", oeuvres: "Le Hasard et la Nécessité (1970)", detail: "L'évolution du vivant s'explique par le hasard des mutations et la nécessité de la sélection, sans projet préalable de la nature. Pertinent pour discuter l'idée de dessein dans la nature — mais la science de l'évolution ne tranche pas seule les questions métaphysiques." },
  { nom: "Feuerbach", idee: "La théologie comme anthropologie", oeuvres: "L'Essence du christianisme (1841)", detail: "L'homme projette dans Dieu ses propres qualités idéalisées : les attributs divins sont des qualités humaines sublimées. Référence majeure des critiques modernes de la religion et du mécanisme de projection — mais cette thèse n'est pas une preuve logique de l'inexistence de Dieu (sophisme génétique)." },
  { nom: "Spinoza", notions: ["La Religion", "La Nature"], idee: "Raison, superstition et liberté de philosopher", oeuvres: "Traité théologico-politique (1670), Éthique", detail: "Critique la superstition (elle prospère sous la crainte et l'espoir), défend la liberté de philosopher, distingue l'obéissance morale de la recherche de la vérité. Dieu comme substance unique (Deus sive Natura) — souvent qualifié de panthéisme, étiquette discutée. Inviter le croyant à se servir de son entendement dans l'interprétation des Écritures. Invoquer la volonté de Dieu = « se réfugier dans l'ignorance » (l'asile de l'ignorance, 1670). L'homme sans religion ne fait que « flotter sans répit entre l'espérance et la crainte » : la superstition rend crédule." },
  { nom: "Paul Ricœur", idee: "Le symbole donne à penser", oeuvres: "De l'interprétation. Essai sur Freud (1965), Le Conflit des interprétations (1969)", detail: "Herméneutique du symbole : une affirmation religieuse peut être récit, symbole, proposition métaphysique ou affirmation historique — chaque registre ne se vérifie pas de la même façon. Identifier le type de prétention à la vérité avant de l'évaluer." },
  { nom: "Gandhi", idee: "Dieu intérieur", detail: "« Dieu n'est ni dans le ciel, ni dans les enfers : il est en nous »." },
  { nom: "Anselme", idee: "L'argument ontologique", detail: "Dieu est l'être tel que rien de plus grand ne peut être pensé ; exister réellement est plus grand que n'exister que dans la pensée : donc il existe." },

  { nom: "Aristote", notions: ["La Nature"], idee: "La nature : principe interne de mouvement", priorite: true, oeuvres: "Physiques, II, 1", detail: "Parmi les choses qui existent, certaines existent par nature (animaux, plantes, corps simples : terre, feu, air, eau), d'autres par d'autres causes. Ce qui existe par nature a en lui-même un principe de mouvement et de repos : mouvement local, croissance et décroissance, altération. Le produit de l'art (un lit, un manteau) n'a aucune tendance naturelle au changement, sauf par accident. Distinguer ainsi nature (principe interne) et art (forme imposée de l'extérieur)." },
  { nom: "Georges Bataille", notions: ["La Nature"], idee: "L'homme est l'animal qui nie le donné naturel", oeuvres: "L'Érotisme (1957)", detail: "L'homme n'accepte pas simplement le donné naturel : il le nie. Il change le monde extérieur naturel, en tire des outils et des objets fabriqués qui composent un monde nouveau, le monde humain. Il se nie lui-même : il refuse à la satisfaction de ses besoins animaux le cours libre auquel l'animal n'apporterait pas de réserve. Cette négation définit la condition humaine comme rupture avec la nature — source à la fois de la culture et de l'angoisse." },
  { nom: "Merleau-Ponty", notions: ["La Nature"], idee: "Nature et culture indissociables", priorite: true, oeuvres: "Phénoménologie de la perception (1945)", detail: "« Tout est naturel et fabriqué en l'homme. » La culture ne se greffe pas sur une couche préalable de pure nature qui attendrait d'être modifiée : l'homme est d'emblée naturel et culturel. Il est le seul être vivant capable de détourner une conduite purement biologique (à laquelle il ne peut échapper) en une conduite symbolique : se nourrir, besoin biologique, est toujours un acte hautement culturel." },
  { nom: "Jean Rostand", notions: ["La Nature"], idee: "Le facteur biologique au départ du « miracle humain »", oeuvres: "Peut-on modifier l'homme ? (1950)", detail: "Contrairement à ce qu'on croit volontiers, l'Homme a depuis longtemps cessé d'évoluer : du point de vue morphologique et physiologique, l'homme du XXe siècle ne diffère pas essentiellement de l'homme des cavernes. Un homme de ces âges lointains pourrait aussi bien qu'un autre raisonner sur l'existentialisme ou expliquer Picasso. L'importance considérable du facteur social dans l'évolution humaine ne doit pas faire oublier que c'est le facteur biologique qui joue le rôle décisif au départ de l'aventure." },
  { nom: "Heidegger", notions: ["La Nature"], idee: "La technique comme mode de domination de la terre", oeuvres: "La question de la technique (1953)", detail: "La modernité est le moment où « l'homme s'apprête à s'emparer intégralement de la domination de la terre ». La technique n'est pas un simple outil : elle dévoile la nature comme un stock de ressources à exploiter. Question ouverte : une autre relation à la nature est-elle possible ? Auteur difficile et controversé — à mobiliser avec prudence." },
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
      titre: "Explication de texte : ce qu'on attend de vous et la démarche de lecture",
      points: [
        "Le texte proposé est l'extrait d'une œuvre d'un philosophe, dont idéalement vous connaissez le nom et l'époque. Si ce n'est pas le cas, la « sobriété » est de mise : ne pas inventer de date, ne pas ajouter « grand philosophe », surtout si vous ne le connaissez pas.",
        "On n'attend pas de vous que vous connaissiez la doctrine de l'auteur : il s'agit de tester vos aptitudes à entrer dans la pensée d'un auteur, à « discuter » avec lui, dans le cadre d'un extrait d'une vingtaine de lignes.",
        "Le texte constitue une unité cohérente, il a une valeur en lui-même (et non pas d'abord par rapport à l'ensemble de l'œuvre) : si certains aspects de la pensée de l'auteur peuvent vous aider à comprendre l'extrait, ce sera à votre avantage.",
        "Première exigence : la problématisation. Tout texte de philosophie est sous-tendu, plus ou moins explicitement, par un problème : tout texte doit être vu comme une réponse argumentée à un problème philosophique. Votre premier souci sera d'identifier la problématique à l'œuvre dans le texte et son caractère paradoxal — démarche commune avec la dissertation.",
        "Premier travail de lecture (à répéter) : chercher le sens global, cibler le cadre de la réflexion (grands thèmes, repérage de la thèse si elle est explicite, identification des grandes parties).",
        "Vient ensuite la lecture active, analytique et détaillée (à répéter aussi) : retrouver le caractère paradoxal du texte. Tout texte contient en général une position particulière (la thèse de l'auteur) écrite contre un préjugé, une conception commune, ou une thèse philosophique réfutée par l'auteur : cette thèse implicite contre laquelle le texte est écrit doit être retrouvée, ce qui implique d'identifier la thèse précise de l'auteur (elle-même pas toujours explicite : à vous de la retrouver et de la reformuler).",
        "Lire, c'est comprendre : se replacer dans l'intention démonstrative de l'auteur. Que veut-il nous dire ? Quelle est l'originalité de sa position ? Contre quelle conception développe-t-il sa démonstration ? Comment le fait-il ?",
        "Sans ce caractère problématique, vous risquez le simple résumé, la paraphrase (répéter ce que dit l'auteur), ou le hors-sujet (parler au sujet du texte, développer des connaissances autour du thème sans expliquer le texte lui-même).",
        "Expliquer, c'est rendre explicite : adoptez une attitude « pédagogique ». Imaginez que ce texte n'a jamais été lu ni compris par celui qui lira votre copie : rendre compte pas à pas, de façon ordonnée et linéaire, de votre compréhension, dans sa dimension logique (cohérence démonstrative : pourquoi commence-t-il par là, pourquoi cet argument, cet exemple ?) et dans son contenu (analyse, définition des notions centrales, valeur et portée des arguments, sous-entendus, ce qui n'est pas dit mais doit être explicité).",
        "Tout le texte, rien que le texte : le texte ne doit jamais servir de prétexte à réciter votre cours ; ce sont vos connaissances qui doivent être mises au service de la compréhension du texte.",
        "Enfin, toute explication comporte une dimension critique qui ne doit pas être faite à la fin, dans une dernière partie qui se surajouterait de façon superficielle, mais en même temps que votre explication. Critiquer, en philosophie, c'est examiner la valeur et la portée d'une thèse, d'un argument."
      ]
    },
    {
      titre: "Explication de texte : la critique et la rédaction finale",
      points: [
        "La critique est la discussion que vous menez avec l'auteur, en même temps que vous cherchez à comprendre ce qu'il dit. Elle montre que vous avez bien compris la thèse, sa valeur, sa portée, et que vous avez identifié les enjeux du texte.",
        "Une telle discussion peut être une confirmation de ce que dit l'auteur (en s'appuyant sur d'autres arguments, ou sur des références philosophiques qui se rapprochent de sa thèse) ; à l'inverse, vous pouvez le réfuter ou le dépasser sur la totalité de sa thèse (exercice difficile) ou sur certains de ses arguments, en vous appuyant sur vos contre-arguments ou sur des points de vue philosophiques contradictoires.",
        "L'intérêt de la critique est de mettre en relief votre capacité non seulement à comprendre une thèse, mais à en saisir l'intérêt, la valeur et les enjeux. La référence à d'autres auteurs est attendue et devient pertinente lorsqu'elle donne au texte un éclairage supplémentaire, mais ne l'est pas au titre d'une récitation de cours.",
        "La rédaction finale ressemble dans sa mise en forme à une dissertation : introduction, développement en plusieurs parties, transitions, conclusion.",
        "L'introduction a pour objectif de problématiser. Quatre moments idéalement : une approche globale du texte, une mise en problématique, une identification (pas trop développée) de la position de l'auteur, et l'annonce du plan (découpage précis du texte).",
        "Votre plan est celui du texte : une étude de texte est nécessairement linéaire et jamais thématique, puisqu'il s'agit de retrouver une démonstration qui obéit à son ordre propre. Si le repérage des connecteurs logiques et le sens global vous ont permis de distinguer deux ou trois parties (rarement quatre), votre rédaction distinguera deux ou trois parties, appuyées sur les étapes de l'argumentation de l'auteur.",
        "Attention : un paragraphe n'est pas toujours équivalent à une partie, et souvent l'extrait proposé n'est pas découpé en paragraphes. Vos parties peuvent être divisées en sous-parties, chacune pouvant correspondre à un argument développé par l'auteur.",
        "Comme dans une dissertation, vos parties doivent être liées par des transitions qui mettent en relief la structure logique de la démonstration de l'auteur, et éventuellement une question ou une objection que l'on peut formuler puis résoudre ensuite, en s'appuyant sur le texte.",
        "N'hésitez pas à citer le texte (pas dans son intégralité, mais presque...) : passages fondamentaux, concepts centraux.",
        "Si certains passages vous semblent difficiles à comprendre ou à expliquer, ne donnez surtout pas l'impression de ne pas les avoir vus : il vaut mieux se confronter à une difficulté, la reconnaître ou la souligner, même au risque d'un contresens d'interprétation, plutôt que de l'esquiver.",
        "Ne versez pas dans le commentaire littéraire : la forme et les procédés littéraires du texte peuvent affiner votre compréhension, mais le travail d'explication porte sur des idées, des arguments, des concepts — en bref, sur un contenu de nature philosophique, sur une pensée."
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
  },

  {
    titre: "L'homme doit affronter et maîtriser la nature pour exister",
    notions: ["La Nature"],
    texte: "Le milieu naturel est hostile : l'homme, être vulnérable dépourvu de capacités physiques suffisantes, doit gagner sa survie, les conditions d'une existence durable et sa liberté. La maîtrise de la nature passe par le travail et la technique : transformer la matière à l'aide d'outils, lui donner une forme qui vient de l'homme. Ce n'est que dans un rapport d'opposition avec la nature que l'homme accéderait à son humanité.",
    ref: "Platon, Protagoras (mythe de Prométhée) ; Luc Ferry, Le Nouvel ordre écologique (1992) : la nature donne la vie tout autant au virus du sida qu'au bébé phoque."
  },
  {
    titre: "La science connaît la nature pour mieux agir sur elle",
    notions: ["La Nature"],
    texte: "La science est la connaissance des lois qui régissent les phénomènes naturels : connaître pour prévoir, prévoir pour agir. Le scientifique, comme le dit Kant, « oblige la nature à répondre à ses questions » : l'expérience est un interrogatoire organisé. Cette attitude interventionniste a rendu l'homme capable d'agir sur la nature à sa guise — jusqu'à poser la question des limites de cette maîtrise.",
    ref: "Kant, Critique de la raison pure (l'analogie du tribunal de la raison)."
  },
  {
    titre: "L'homme croit soumettre la nature mais reste dépendant d'elle",
    notions: ["La Nature"],
    texte: "Se croire maître absolu du donné naturel est une illusion : notre hérédité génétique, les modifications chimiques ou hormonales de notre corps, nos connexions neuronales dictent ou influencent nos pensées, nos humeurs, nos actions. Même vouloir se délier de tout donné naturel serait encore l'effet de causes qui nous échappent : la liberté toute-puissante est une illusion.",
    ref: "Spinoza, lettre à Schuller (1674) : « les hommes se croient libres parce qu'ils sont ignorants des causes qui les poussent à agir »."
  },
  {
    titre: "Nature et culture sont indissociables en l'homme",
    notions: ["La Nature"],
    texte: "La culture ne se greffe pas sur une couche préalable de pure nature qui attendrait d'être modifiée : l'homme est d'emblée naturel et culturel. Il est le seul être vivant capable de détourner une conduite purement biologique en une conduite symbolique : se nourrir, besoin biologique, est toujours un acte hautement culturel. L'homme n'est ni anti-nature ni pure nature.",
    ref: "Merleau-Ponty, Phénoménologie de la perception (1945) : « tout est naturel et fabriqué en l'homme »."
  },
  {
    titre: "La perfectibilité définit l'homme sans le hiérarchiser moralement",
    notions: ["La Nature"],
    texte: "Nous ne sommes pas des animaux « dénaturés » ayant perdu une nature première : nous sommes des animaux culturels, caractérisés par la capacité de nous transformer nous-mêmes. Le détournement du donné naturel exprime la liberté non comme négation de la nature, mais comme dépassement et transformation — une liberté en situation, dont la finitude est la condition.",
    ref: "Rousseau, Discours sur l'origine de l'inégalité (1755) : la perfectibilité."
  },
  {
    titre: "Régler nos désirs sur la nature",
    notions: ["La Nature"],
    texte: "La nature n'est pas seulement un ennemi à soumettre : elle peut être une mesure. Distinguer les désirs naturels et nécessaires des désirs superflus ou irréalisables, et combattre ces derniers, est un chemin vers le bonheur. Composer avec la nature plutôt que la combattre.",
    ref: "Épicure, Lettre à Ménécée ; Maximes capitales (cf. cours sur le bonheur)."
  },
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
  { terme: "Foi", def: "Du latin fidere : se fier, faire confiance. Adhésion confiante à une vérité religieuse ou à une personne divine ; chez Kant, la foi rationnelle pratique est subjectivement suffisante mais objectivement insuffisante." },
  { terme: "Grâce", def: "Don gratuit de Dieu, notamment dans les théologies chrétiennes ; elle ne se confond pas avec un mérite humain." },
  { terme: "Hiérophanie", def: "Manifestation du sacré dans un objet, un lieu ou un événement, selon le vocabulaire de Mircea Eliade." },
  { terme: "Immanence", def: "Caractère de ce qui demeure dans le monde ou dans la réalité, sans être situé au-delà d'elle ; s'oppose à transcendance." },
  { terme: "Idolâtrie", def: "Culte rendu à une image ou à une réalité finie considérée comme divine ; au sens élargi, absolutisation d'une réalité relative." },
  { terme: "Illusion", def: "Croyance motivée par un désir ou une attente ; chez Freud, son caractère illusoire tient à sa motivation désirante, pas nécessairement à sa fausseté." },
  { terme: "Mysticisme", def: "Recherche ou expérience d'une union ou d'un rapport immédiat avec le divin ou l'absolu." },
  { terme: "Mythe", def: "Récit symbolique fondateur qui donne forme à une origine, un ordre du monde ou une condition humaine ; il ne se réduit pas à une histoire fausse." },
  { terme: "Panthéisme", def: "Conception identifiant Dieu et la totalité de la nature ou du réel ; à distinguer du déisme et du théisme classique." },
  { terme: "Providence", def: "Action par laquelle Dieu gouvernerait le monde et les événements en vue d'une fin ou selon un ordre." },
  { terme: "Religion", def: "Ensemble organisé de croyances, de rites, de symboles et de pratiques rapportant des individus à un sacré ou à une réalité transcendante. Du latin religere (se recueillir, vénérer — dimension sacrée) et religare (relier, rassembler — dimension communautaire) : elle relie les hommes entre eux et avec le divin." },
  { terme: "Révélation", def: "Manifestation ou communication d'une vérité divine qui ne serait pas obtenue par la seule raison humaine." },
  { terme: "Rite", def: "Manifestation sensible des croyances ; pratique réglée et symbolique, souvent collective, qui marque une relation au sacré, un passage ou une appartenance." },
  { terme: "Sacré", def: "Ce qui est séparé du profane, investi d'une valeur particulière et entouré de prescriptions, d'interdits ou de rites." },
  { terme: "Salut", def: "Délivrance ou accomplissement ultime de l'être humain dans certaines traditions religieuses ; ses sens varient selon les religions." },
  { terme: "Sécularisation", def: "Processus de différenciation des institutions et de recul ou de transformation de l'emprise religieuse." },
  { terme: "Spiritualité", def: "Rapport vécu à une dimension de sens, d'intériorité ou de dépassement ; elle peut exister avec ou sans appartenance religieuse." },
  { terme: "Superstition", def: "Croyance ou pratique attribuant à des signes ou gestes un pouvoir causal ou surnaturel sans justification suffisante ; chez Spinoza, elle prospère sous l'effet de la crainte et de l'espoir." },
  { terme: "Théisme", def: "Croyance en un Dieu personnel, créateur ou gouvernant le monde ; les formes de théisme sont diverses." },
  { terme: "Théodicée", def: "Tentative de justifier la bonté et la justice divines malgré l'existence du mal." },
  { terme: "Transcendance", def: "Caractère de ce qui dépasse le monde ou l'ordre de l'expérience ; dans les théologies classiques, Dieu est transcendant au monde." },
  { terme: "Totémisme", def: "Système rituel et symbolique organisant des relations entre un groupe et un emblème ou être non humain ; étudié notamment par Durkheim." },

  { terme: "Nature", notions: ["La Nature"], def: "Chez Aristote, ce qui a en soi-même un principe de mouvement et de repos ; au sens large, le donné qui existe sans intervention de l'homme (milieu naturel) et le donné biologique de l'homme (nature humaine). Du latin nascere/natus (naître) : même racine qu'inné — l'apparition, la naissance, ce qui est donné au départ, le milieu, l'essence." },
  { terme: "Culture", notions: ["La Nature"], def: "Ce que l'homme ajoute au donné naturel par son activité : techniques, savoirs, mœurs, institutions, œuvres. S'oppose à la nature sans pouvoir s'en détacher." },
  { terme: "Anti-nature", notions: ["La Nature"], def: "Ce qui s'oppose, nie ou rejette le donné naturel. Définir l'homme comme un être d'anti-nature suppose que devenir homme exige un processus de négation de la nature." },
  { terme: "Homo faber", notions: ["La Nature"], def: "L'homme comme fabricant d'outils : celui qui transforme la matière par la technique pour survivre et s'affranchir du milieu naturel (mythe de Prométhée, Protagoras)." },
  { terme: "Perfectibilité", notions: ["La Nature"], def: "Chez Rousseau, capacité propre à l'homme de se transformer lui-même — une faculté qui le distingue de l'animal, sans valeur morale garantie." },
  { terme: "Dénaturation", notions: ["La Nature"], def: "Action de modifier ou de perdre la nature d'une chose. Attention : pour Merleau-Ponty, l'homme n'est pas « dénaturé » — il est d'emblée naturel et culturel." },
  { terme: "Instinct", notions: ["La Nature"], def: "Ensemble des comportements non réfléchis et infaillibles qui permettent la conservation d'une espèce entière, sans hésitation. L'homme, certes ancré dans la nature, peut détourner ses conduites biologiques en conduites symboliques." },
  { terme: "Technique", notions: ["La Nature"], def: "Ensemble de procédés et d'outils par lesquels l'homme transforme la nature. Auxiliaire de survie (Prométhée), elle pose aussi la question des limites de la maîtrise." },
  { terme: "Phusis", notions: ["La Nature"], def: "Mot grec désignant la nature (de phuomai : faire pousser, croître, naître), par opposition à l'objet fabriqué et au monde de la techné." },
  { terme: "Techné", notions: ["La Nature"], def: "En grec, toute production humaine : travail, art, techniques. Dans le monde grec, c'est à la techné — non à la culture — que s'oppose la nature." },
  { terme: "Nature naturée / Nature naturante", notions: ["La Nature"], def: "Chez Spinoza (Éthique) : la naturée est l'ensemble des choses naturelles ; la naturante est la puissance d'engendrement qui les produit — la « mère nature » qu'on peut sacraliser." },
  { terme: "Désenchantement du monde", notions: ["La Nature"], def: "Formule de Max Weber : la science désacralise la nature, qui cesse d'être une puissance mystérieuse pour devenir un ensemble de lois connaissables, prévisibles, manipulables." },
  { terme: "Bionique", notions: ["La Nature"], def: "Champ de recherche et d'ingénierie qui transpose dans l'électronique des dispositifs imités du monde vivant — brouille l'opposition naturel/artificiel." },
  { terme: "Ethos", def: "Caractère prescriptif et normatif de la religion : elle prescrit des manières de vivre, des valeurs et des règles d'action." },
  { terme: "Fait social", def: "Chez Durkheim, manières d'agir, de penser et de sentir extérieures à l'individu et qui s'imposent à lui (coercition invisible) ; la religion est un fait social." },
  { terme: "Ouvrier", def: "Du latin opera (l'œuvre) : celui qui œuvre. Pour Marx, le capitalisme abaisse l'œuvre de l'ouvrier — travail aliéné, travailleur paralysé dans son aliénation." },
  { terme: "Essence", notions: ["La Nature"], def: "Ce qui fait qu'une chose est ce qu'elle est, ce qui la rend connaissable. Dire « c'est dans sa nature » renvoie à une essence tenue pour non modifiable." },
  { terme: "Artefact", notions: ["La Nature"], def: "Du latin arte : produit par l'art, objet fabriqué par l'homme — par opposition à l'être naturel." },
  { terme: "Pulsion", notions: ["La Nature"], def: "Tendance interne qui exige une réponse immédiate. À distinguer de l'instinct, comportement non réfléchi et infaillible propre à l'espèce." },
  { terme: "Liberté", notions: ["La Nature"], def: "Capacité d'être la cause de notre action. Elle se distingue de la nature : on peut se forcer à ne pas manger ou céder à la gourmandise." },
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
  { titre: "Athéisme / agnosticisme", texte: "L'athée ne croit pas en Dieu ou nie son existence ; l'agnostique estime que l'existence de Dieu n'est pas connue ou connaissable." },

  { titre: "Nature / culture", notions: ["La Nature"], texte: "La nature est le donné (principe interne de mouvement, milieu, biologie) ; la culture est ce que l'homme produit et transmet. Mais la frontière est poreuse : « tout est naturel et fabriqué en l'homme » (Merleau-Ponty)." },
  { titre: "Naturel / artificiel", notions: ["La Nature"], texte: "Le naturel a son principe en soi (Aristote) ; l'artificiel reçoit sa forme de l'extérieur, par l'art ou la technique (un lit, un manteau)." },
  { titre: "Inné / acquis", notions: ["La Nature"], texte: "L'inné est présent dès la naissance (hérédité, instincts) ; l'acquis résulte de l'expérience et de l'éducation. Le débat nature/culture croise cette distinction sans s'y réduire." },
  { titre: "Instinct / intelligence", notions: ["La Nature"], texte: "L'instinct suit un programme fixe ; l'intelligence permet de détourner, d'inventer, de se transformer. Rousseau en tire la perfectibilité, Épicure la correction des désirs." },
  { titre: "Maîtrise / harmonie", notions: ["La Nature"], texte: "Deux modèles du rapport homme-nature : soumettre le donné (homo faber, science moderne) ou composer avec lui (Épicure, travail comme auxiliaire de la nature)." },
  { titre: "Nature / machine", notions: ["La Nature"], texte: "Pour Aristote, le naturel a un principe interne ; pour Descartes, le corps naturel n'est qu'un agencement mécanique de parties de la matière. Changer de définition de la nature, c'est changer le rapport que l'homme entretient avec elle." },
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
  { titre: "L'homme a-t-il besoin de croire pour donner un sens à sa vie ?", enjeux: "Sens reçu ou construit, finitude, absurdité, engagement ; distinguer besoin existentiel et vérité d'une croyance." },
  { titre: "À partir de quand une croyance peut-elle être qualifiée de croyance religieuse ?", enjeux: "Frontière croyance / croyance religieuse : objet (divin, sacré), dimension collective, rites, prescriptions, ethos." },
  { titre: "Comment expliquer que l'homme, être raisonnable, continue de croire à des choses déraisonnables ?", enjeux: "Superstition, désir et crainte (Spinoza, Freud), illusion, fonction consolatrice ; rôle de la raison et de la science." },
  { titre: "Faut-il en finir avec la religion ?", enjeux: "Critiques marxiste et freudienne, désacralisation, indéracinabilité de la croyance, religion comme culture et lien collectif." },

  { titre: "Peut-on définir l'homme comme un être d'anti-nature ?", notions: ["La Nature"], enjeux: "Rapport homme/nature ; négation du donné (Bataille), dépendance (Spinoza), frontière nature/culture (Merleau-Ponty)." },
  { titre: "Faut-il maîtriser la nature ?", notions: ["La Nature"], enjeux: "Maîtrise par la technique et la science ; vulnérabilité humaine (Prométhée) ; limites et dérives de la domination." },
  { titre: "La technique nous affranchit-elle de la nature ?", notions: ["La Nature"], enjeux: "Homo faber ; indépendance apparente ; dépendance permanente au corps et au milieu." },
  { titre: "Le retour à la nature est-il un idéal ?", notions: ["La Nature"], enjeux: "Naïveté du mythe de la nature bienveillante (Ferry) ; hostilité du milieu ; la nature comme mesure (Épicure)." },
  { titre: "L'homme est-il un animal comme les autres ?", notions: ["La Nature"], enjeux: "Continuité biologique (Rostand) ; rupture culturelle (Bataille) ; conduite symbolique (Merleau-Ponty)." },
  { titre: "La distinction nature / culture a-t-elle encore un sens ?", notions: ["La Nature"], enjeux: "Porosité de la frontière ; débat inné/acquis ; transformations contemporaines du vivant." },
  { titre: "La nature peut-elle servir de modèle à l'homme ?", notions: ["La Nature"], enjeux: "Nature comme norme ; critique de la loi du plus fort ; mesure des désirs (Épicure) contre naturalisation des valeurs." },
  { titre: "Peut-on dire que la nature fait bien les choses ?", notions: ["La Nature"], enjeux: "Nature bienveillante ou indifférente (Ferry) ; ordre et régulation spontanés ; place de l'intervention humaine." },
  { titre: "Peut-on se donner comme règle morale de suivre la nature ?", notions: ["La Nature"], enjeux: "Naturalisme moral ; effort moral kantien contre les inclinations ; nature comme mesure (Épicure) ou comme carcan." },
  { titre: "Est-il légitime d'opposer en l'homme la nature et la culture ?", notions: ["La Nature"], enjeux: "Superposition de deux couches ou indissociabilité (Merleau-Ponty) ; langage et langue ; inné/acquis." },
  { titre: "La nature a-t-elle des droits ?", notions: ["La Nature"], enjeux: "Écologie et éthique environnementale ; sujet de droit ; valeur intrinsèque de la nature contre sa réduction à une ressource." },
  { titre: "Tout ce qui est techniquement possible est-il souhaitable ?", notions: ["La Nature"], enjeux: "Transhumanisme, limite entre auxiliaire et dépassement de la nature, responsabilité, éthique de la technique." },
  { titre: "Faut-il rivaliser avec la nature ? S'en inspirer ?", notions: ["La Nature"], enjeux: "Biomimétisme (Vinci, bionique), concurrence ou imitation, maîtrise et humilité." },
  { titre: "Éduquer l'homme, est-ce le dénaturer ?", notions: ["La Nature"], enjeux: "Kant (soin, discipline, instruction), Bataille (arrêt de l'animalité), conventions et culture, perfectibilité." },
  { titre: "Peut-on distinguer naturel et culturel chez l'homme ? Sommes-nous des êtres dénaturés ?", notions: ["La Nature"], enjeux: "Inné/acquis, conventions, Merleau-Ponty (tout est fabriqué et tout est naturel), artifice de l'humanité." },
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
const PIEGES = [
  { piege: "« La science explique le monde, donc Dieu est inutile. »", reponse: "La science explique des phénomènes par des causes naturelles ; cela ne tranche pas automatiquement toutes les questions métaphysiques ou existentielles. Préciser le sens d'« inutile » et le type de question posé." },
  { piege: "« La religion est une illusion, donc elle est fausse. »", reponse: "Chez Freud, illusion désigne une croyance motivée par le désir ; son origine ne suffit pas logiquement à établir sa fausseté." },
  { piege: "« La religion crée du lien social, donc elle est vraie. »", reponse: "Une fonction sociale ne constitue pas une preuve de vérité métaphysique." },
  { piege: "« La religion est responsable des guerres. »", reponse: "Des conflits ont été justifiés par la religion, mais les causes sont souvent politiques, économiques, territoriales et identitaires. Éviter les causalités uniques." },
  { piege: "« La morale vient de Dieu. »", reponse: "C'est une thèse possible, mais il faut la distinguer de l'idée que Dieu commande le bien parce qu'il est bon, et de la thèse kantienne d'une morale autonome." },
  { piege: "« Si Dieu sait tout, l'homme n'est pas libre. »", reponse: "La prescience n'est pas immédiatement la causalité. Analyser le rapport entre connaissance infaillible, nécessité et liberté." },
  { piege: "« Le mal prouve que Dieu n'existe pas. »", reponse: "Le mal pose une difficulté à la cohérence de certains attributs divins ; il faut examiner les réponses possibles et leurs limites." },
  { piege: "« Toutes les religions se valent. »", reponse: "Respect égal des personnes et égalité de vérité des doctrines sont deux questions distinctes. La tolérance n'est pas le relativisme." },
  { piege: "« Le mythe est une histoire fausse. »", reponse: "Un mythe peut être symbolique et fondateur ; sa vérité ne se réduit pas à l'exactitude historique de chaque épisode." },
  { piege: "« La foi est irrationnelle. »", reponse: "Il faut distinguer foi non démonstrative, foi contraire à la raison, foi rationnelle pratique, confiance et engagement." }
];

const BIBLIOGRAPHIE = [
  "Platon, Euthyphron (le pieux, les dieux et la morale) ; Apologie de Socrate",
  "Épicure, Lettre à Ménécée",
  "Saint Augustin, Confessions",
  "Descartes, Méditations métaphysiques (surtout les 3e et 5e méditations)",
  "Pascal, Pensées",
  "Spinoza, Traité théologico-politique",
  "Voltaire, Traité sur la tolérance",
  "Kant, Critique de la raison pure ; Critique de la raison pratique ; La Religion dans les limites de la simple raison",
  "Feuerbach, L'Essence du christianisme",
  "Marx, Contribution à la critique de la philosophie du droit de Hegel, Introduction",
  "Nietzsche, Le Gai Savoir ; Généalogie de la morale",
  "Durkheim, Les Formes élémentaires de la vie religieuse",
  "Freud, L'Avenir d'une illusion ; Malaise dans la culture",
  "Bergson, Les Deux Sources de la morale et de la religion",
  "Kierkegaard, Crainte et tremblement",
  "Mircea Eliade, Le Sacré et le profane",
  "Jacques Monod, Le Hasard et la Nécessité"
];

const OEUVRES = [
  { philosophe: "Kant", titre: "Critique de la raison pure (1781/1787)", texte: "Kant demande ce que la raison humaine peut connaître légitimement. Notre connaissance porte sur les phénomènes : Dieu, l'âme comme substance immortelle et le monde comme totalité ne sont pas des objets d'expérience possible. Kant critique les preuves ontologique, cosmologique et physico-théologique ; il ne démontre pas que Dieu n'existe pas : il délimite le savoir et interdit à la métaphysique dogmatique de présenter ses spéculations comme des connaissances.", utiliser: "Peut-on prouver Dieu ? La raison exclut-elle la foi ? La limite du savoir n'est ni une preuve de Dieu, ni une permission de croire n'importe quoi." },
  { philosophe: "Kant", titre: "Critique de la raison pratique (1788)", texte: "Kant part de l'expérience de l'obligation morale : nous nous savons tenus d'agir selon une loi que la raison peut vouloir universelle. La moralité ne dépend pas d'une récompense divine ou de la peur d'une punition — sinon l'action serait hétéronome. La raison pratique conduit à penser le souverain bien ; Dieu et l'immortalité de l'âme sont postulés comme conditions permettant de penser cette fin, non démontrés comme objets de savoir. Distinguer le Dieu qui fonderait extérieurement la morale (refusé par Kant) du postulat pratique lié à l'espérance morale.", utiliser: "Autonomie morale, espérance, vertu et bonheur. Formule utile : chez Kant, la morale conduit à la religion, et non la religion qui fournit le fondement de la morale." },
  { philosophe: "Kant", titre: "La Religion dans les limites de la simple raison (1793)", texte: "Kant interprète la religion à partir des exigences de la raison morale. Le mal radical : l'être humain dispose au bien mais peut subordonner la loi morale à l'amour de soi. La conversion morale est une révolution de la disposition intérieure, non une accumulation de pratiques rituelles. Les récits religieux peuvent avoir une valeur symbolique et pédagogique, mais une religion authentique se reconnaît à la transformation de la conduite, pas à l'observance extérieure.", utiliser: "Religion et morale, foi intérieure et rites, liberté, responsabilité. Éviter de réduire Kant à « seule la morale compte »." },
  { philosophe: "Kant", titre: "Qu'est-ce que les Lumières ? (1784)", texte: "Les Lumières sont la sortie de l'être humain de l'état de minorité dont il est lui-même responsable : l'incapacité de se servir de son entendement sans la direction d'un autre. Chacun doit pouvoir faire usage publiquement de sa raison, y compris pour examiner les doctrines et institutions religieuses. Kant distingue l'usage public de la raison (libre) et certains usages liés à une fonction déterminée.", utiliser: "Liberté de conscience, autorité religieuse, raison critique, tolérance." },
  { philosophe: "Pascal", titre: "Pensées (1670, posthume)", texte: "L'homme est grand parce qu'il sait qu'il est misérable, mais fragile, mortel et incapable de maîtrise totale. Pascal critique le divertissement : les occupations qui empêchent de regarder notre condition et notre finitude. Il distingue l'ordre de la raison démonstrative et celui du cœur : le cœur désigne une saisie première de certains principes, pas une simple émotion qui dispenserait de réfléchir. Reconnaître les limites de la raison sans la mépriser.", utiliser: "Finitude, mort, limites de la raison, choix existentiel, foi et incertitude." },
  { philosophe: "Pascal", titre: "Le pari", texte: "Le pari n'est pas une preuve théorique de l'existence de Dieu : il examine la situation pratique d'un individu qui doit vivre et choisir sans certitude démonstrative. Pascal raisonne sur les conséquences possibles de l'engagement et sur l'impossibilité de rester parfaitement neutre dans l'existence. Le citer comme argument pragmatique portant sur la décision, non comme démonstration métaphysique.", utiliser: "Foi et incertitude, engagement pratique." },
  { philosophe: "Épicure", titre: "Lettre à Ménécée", texte: "Le bonheur suppose de dissiper les craintes qui troublent l'âme. Ne pas craindre les dieux comme des puissances capricieuses qui surveilleraient et puniraient : les dieux, bienheureux, ne sont pas perturbés par les affaires humaines. « La mort n'est rien pour nous » : tant que nous existons, elle n'est pas là ; lorsqu'elle est là, nous ne sommes plus. L'objectif est de libérer l'existence de peurs imaginaires pour rechercher une vie sobre, stable et paisible.", utiliser: "Religion et peur, bonheur sans religion, superstition. Nuance : Épicure n'est pas simplement athée." },
  { philosophe: "Épicure", titre: "Lettre à Hérodote et Maximes capitales", texte: "Ces textes exposent les principes de la physique et de l'éthique épicuriennes : comprendre la nature par des causes naturelles permet de ne pas attribuer les phénomènes à la colère des dieux. Les Maximes capitales précisent les conditions d'une vie heureuse, la justice comme convention utile et les limites des désirs.", utiliser: "Explication naturelle, critique de la superstition, vie heureuse." },
  { philosophe: "Durkheim", titre: "Les Formes élémentaires de la vie religieuse (1912)", texte: "Durkheim met au centre la distinction sacré/profane : le sacré est mis à part, entouré d'interdits, investi d'une valeur particulière ; le profane correspond au domaine ordinaire. Les rites rassemblent les individus, réactivent leur appartenance et font éprouver la force du collectif. Lorsque les fidèles éprouvent une puissance supérieure à eux-mêmes, Durkheim propose d'y reconnaître, sociologiquement, la puissance de la société qui se représente et se célèbre. Il ne prétend pas que les croyants inventent consciemment une divinité pour se manipuler : il analyse la fonction et la structure sociales du fait religieux.", utiliser: "Religion et société, rites, sacré/profane, identité collective. Limite : une explication sociale n'épuise pas l'expérience intime du croyant ni la question de la vérité de sa foi." },
  { philosophe: "Freud", titre: "L'Avenir d'une illusion (1927)", texte: "La religion est une réponse au sentiment de détresse devant la nature, la mort et les contraintes de la civilisation. L'image d'un père protecteur est prolongée en une puissance divine capable de protéger, punir et donner un sens à l'univers. Illusion = croyance dont la motivation principale tient à l'accomplissement d'un désir ; une illusion n'est pas nécessairement une erreur. Sa critique vise le fondement psychique de l'adhésion et le risque d'une dépendance infantile.", utiliser: "Religion et peur, illusion, désir de protection. Piège : le sophisme génétique — confondre l'origine d'une croyance avec sa réfutation." },
  { philosophe: "Freud", titre: "Malaise dans la culture (1930)", texte: "La souffrance vient du corps, du monde extérieur et des relations avec autrui. La religion promet une consolation et répond à la détresse, mais peut aussi exiger le renoncement pulsionnel et encadrer les désirs. Distinguer cette explication de la question métaphysique : montrer pourquoi les humains désirent croire ne prouve pas que l'objet de leur croyance n'existe pas.", utiliser: "Religion, souffrance et culture." },
  { philosophe: "Marx", titre: "Introduction à la Contribution à la critique de la philosophie du droit de Hegel (1844)", texte: "La religion exprime une souffrance réelle : elle est le soupir de la créature opprimée et le cœur d'un monde sans cœur. « Opium du peuple » ne signifie pas seulement que la religion serait une tromperie des puissants : elle console face à une existence injuste, mais cette consolation peut rendre supportables les conditions qu'il faudrait transformer. La critique de la religion doit devenir critique des rapports sociaux.", utiliser: "Religion et politique, aliénation, idéologie, espérance. Des mouvements religieux ont pu nourrir des mobilisations contre l'injustice : la fonction politique de la religion n'est pas univoque." },
  { philosophe: "Nietzsche", titre: "Le Gai Savoir (1882/1887)", texte: "Dans le passage du « fou », « Dieu est mort » met en scène un événement culturel : la croyance chrétienne qui structurait les valeurs européennes perd sa force organisatrice, et les conséquences de cet effondrement ne sont pas encore comprises. Si le fondement transcendant des valeurs disparaît, le risque est le nihilisme : les valeurs héritées perdent leur évidence sans que de nouvelles orientations soient disponibles.", utiliser: "Religion et morale, nihilisme, sens de la vie, création des valeurs." },
  { philosophe: "Nietzsche", titre: "Généalogie de la morale (1887)", texte: "Nietzsche recherche la genèse des valeurs : la morale du ressentiment, où l'impuissance se convertit en condamnation morale de la force et des instincts. Sa critique du christianisme vise une valorisation de l'humilité, du renoncement et de l'au-delà qui déprécie la vie terrestre. Éviter de le résumer à une hostilité simpliste envers tous les croyants : sa méthode interroge la valeur et l'origine des valeurs.", utiliser: "Critique de l'arrière-monde, ressentiment." },
  { philosophe: "Nietzsche", titre: "Ainsi parlait Zarathoustra (1883-1885)", texte: "L'œuvre met en scène la difficulté de dépasser les anciennes valeurs et de dire oui à la vie. Le surhumain symbolise un dépassement de l'homme tel qu'il est, non un idéal biologique ni une domination politique. Les images de la mort de Dieu, du dernier homme et de l'éternel retour interrogent ce qui peut orienter l'existence sans recours à un arrière-monde. Éviter de transformer ses images en doctrines littérales.", utiliser: "Le sens après la perte des garanties religieuses." },
  { philosophe: "Augustin", titre: "Confessions", texte: "À la fois récit de conversion, examen de soi et recherche de la vérité. Augustin explore la mémoire, le désir, la volonté et la difficulté de se transformer. La foi n'est pas l'abolition de l'intelligence : croire et comprendre se soutiennent mutuellement — « croire pour comprendre et comprendre pour croire ». Penser la religion comme expérience intérieure et travail sur soi, non seulement comme adhésion à des dogmes.", utiliser: "Foi et raison, intériorité, conversion." },
  { philosophe: "Augustin", titre: "La Cité de Dieu", texte: "La cité terrestre est structurée par l'amour de soi jusqu'au mépris de Dieu ; la cité céleste par l'amour de Dieu jusqu'au dépassement de soi. Ces deux cités désignent des orientations fondamentales de l'amour et de l'existence, pas deux États visibles. Utile pour penser les rapports entre histoire, pouvoir politique et espérance religieuse, sans identifier mécaniquement une société historique à la cité de Dieu.", utiliser: "Religion et politique, histoire et espérance." },
  { philosophe: "Augustin", titre: "De libero arbitrio", texte: "Le mal moral n'est pas une substance créée par Dieu : il relève d'un mauvais usage de la volonté, d'un désordre ou d'une privation du bien. Cette analyse répond à une partie du problème du mal en distinguant le mal commis par les humains et le mal comme réalité métaphysique — sans résoudre toutes les difficultés liées à la souffrance naturelle ou à la toute-puissance divine.", utiliser: "Liberté, grâce, problème du mal." },
  { philosophe: "Kierkegaard", titre: "Crainte et tremblement (1843)", texte: "Kierkegaard médite sur Abraham, appelé à sacrifier Isaac : le cas met en tension l'éthique universelle — qui interdit de tuer — et la relation singulière d'Abraham à Dieu. La « suspension téléologique de l'éthique » désigne le paradoxe où l'individu se rapporte absolument à une fin religieuse qui ne se laisse pas justifier dans le langage moral commun. Ne pas en tirer une autorisation générale de désobéir : c'est une situation extrême, précisément parce qu'elle ne peut être rendue transparente à la raison publique.", utiliser: "Foi et raison, éthique et religieux, risque." },
  { philosophe: "Kierkegaard", titre: "Post-scriptum aux Miettes philosophiques (1846)", texte: "Aucun système objectif ne peut épuiser la vérité de l'existence : dans les questions existentielles, la manière dont un individu s'engage compte autant que l'accumulation de connaissances abstraites. La foi implique appropriation subjective, risque et décision — sans que toutes les croyances se valent pour autant : Kierkegaard insiste sur la difficulté de vivre une vérité, non sur la suppression de toute exigence.", utiliser: "Engagement, singularité, subjectivité." },
  { philosophe: "Descartes", titre: "Méditations métaphysiques (1641)", texte: "Descartes reconstruit le savoir en cherchant une certitude qui résiste au doute le plus radical. Dans les 3e et 5e Méditations, il avance des arguments en faveur de l'existence de Dieu à partir de l'idée d'un être infini et parfait. Dieu, parfait et non trompeur, garantit ensuite les perceptions claires et distinctes. Ses preuves sont discutées, notamment à cause du cercle cartésien : comment garantir la fiabilité de nos idées claires et distinctes avant d'avoir établi la véracité divine ?", utiliser: "Preuve de Dieu, vérité, doute, raison et foi. Ne pas dire que Descartes oppose foi et raison : il cherche à établir rationnellement certains fondements métaphysiques." },

  { philosophe: "Aristote", notions: ["La Nature"], titre: "Physiques, II, 1", texte: "On distingue parmi les choses qui existent celles qui existent par nature et celles qui existent par d'autres causes. Par nature : les animaux, les plantes, les corps simples (terre, feu, air, eau) — toutes ces choses ont en elles-mêmes un principe de mouvement. Au contraire, un lit ou un manteau est un produit de l'art, sans tendance naturelle au changement sauf par accident. Aristote fonde ainsi l'opposition nature / art du point de vue de la production : l'être vivant se donne à lui-même ses mouvements de croissance et d'altération (division cellulaire, développement, vieillissement), il ne les tire pas d'une force extérieure. Kant distinguera la force formatrice propre au vivant (se reproduire, s'auto-réparer) et la force motrice, d'origine externe, qui met en mouvement les objets artificiels.", utiliser: "Définir la nature ; opposer naturel et artificiel ; réfléchir sur ce que l'homme ajoute au donné." },
  { philosophe: "Descartes", notions: ["La Nature"], titre: "Principes de la philosophie, IV, § 203", texte: "Aucune différence entre les machines que font les artisans et les divers corps que la nature seule compose, sinon que les effets et mouvements des machines ne dépendent que de l'agencement de certains tuyaux ou ressorts — le corps lui-même ne dépendant que de l'agencement de parties de la matière. La différence entre naturel et artificiel n'est donc pas de nature mais de degré (taille, complexité des éléments) : toutes les règles de la mécanique appartiennent à la physique. Descartes va jusqu'à dire qu'une montre qui marque les heures fait cela aussi « naturellement » qu'il est à un arbre de produire des fruits — sans affirmer pleinement que le vivant est une machine, il laisse entendre que la nature serait une immense machine dont il faut chercher les rouages : qui en serait l'artisan ?", utiliser: "Le modèle mécanique de la nature ; la science comme maîtrise ; discuter la limite entre vivant et machine." },
  { philosophe: "Georges Bataille", notions: ["La Nature"], titre: "L'Érotisme (1957)", texte: "L'homme est l'animal qui n'accepte pas simplement le donné naturel, qui le nie. Il change le monde extérieur naturel, en tire des outils et des objets fabriqués qui composent le monde humain. Il se refuse à donner à la satisfaction de ses besoins animaux le cours libre auquel l'animal n'apporterait pas de réserve.", utiliser: "La négation du donné comme définition de l'homme ; anti-nature ; culture contre nature." },
  { philosophe: "Jean Rostand", notions: ["La Nature"], titre: "Peut-on modifier l'homme ? (1950)", texte: "L'Homme a depuis longtemps cessé d'évoluer : l'histoire humaine n'a point ou guère altéré le statut de l'espèce. Le facteur social est considérable dans l'évolution humaine, mais c'est le facteur biologique qui joue le rôle décisif au départ de l'aventure — le « miracle humain ».", utiliser: "Continuité biologique de l'homme avec l'animal ; poids du donné ; inné/acquis." },
];

const EXEMPLES = [
  { titre: "Le Grand Inquisiteur", source: "Dostoïevski, Les Frères Karamazov", texte: "Le Christ revient dans une société dominée par l'autorité religieuse, mais le Grand Inquisiteur le fait arrêter : il lui reproche d'avoir laissé aux hommes une liberté trop lourde à porter. Les humains préféreraient le pain, le miracle et l'autorité à l'incertitude d'une liberté exigeante.", limite: "Une institution religieuse peut trahir le message qu'elle prétend défendre en gouvernant les consciences au lieu de les libérer. Elle ne condamne pas toute religion : tension entre foi, liberté et pouvoir." },
  { titre: "Ivan Karamazov et la souffrance d'un enfant", source: "Dostoïevski, Les Frères Karamazov", texte: "Ivan refuse que la souffrance des innocents soit justifiée par une harmonie future : son objection conteste moralement le prix auquel une réconciliation du monde serait obtenue.", limite: "Une explication métaphysique peut-elle rendre acceptable la souffrance d'un innocent ? Distinguer expliquer un mal et le justifier." },
  { titre: "Le pari", source: "Pascal, Pensées", texte: "Un individu ne peut éviter de vivre comme si une certaine orientation était choisie : même l'indécision pratique est déjà une manière de conduire son existence. Le pari examine la décision de croire sous incertitude en comparant les conséquences possibles.", limite: "La foi comme engagement pratique plutôt que conclusion d'une preuve — le pari ne prouve pas que Dieu existe et ne remplace pas l'examen critique des raisons." },
  { titre: "Le roseau pensant", source: "Pascal, Pensées", texte: "Un roseau peut être brisé par une force minuscule, dans un univers immense et indifférent à sa fragilité. Pourtant l'homme possède une dignité singulière parce qu'il sait qu'il meurt et qu'il pense sa condition.", limite: "Relie finitude, conscience, besoin de sens et religion — mais la petitesse humaine ne suffit pas à démontrer l'existence d'un Dieu protecteur." },
  { titre: "Le sacré et le profane", source: "Durkheim", texte: "Une pierre ordinaire devient sacrée lorsqu'un groupe la met à part, lui associe des interdits, des récits et des rites. Sa matière n'a pas changé : c'est son statut collectif et symbolique qui est transformé.", limite: "Rend visible la distinction sacré/profane — illustre une analyse sociologique, sans trancher la question d'une réalité transcendante." },
  { titre: "L'effervescence collective", source: "Durkheim", texte: "Lors d'une cérémonie, des individus réunis chantent, répètent les mêmes gestes et éprouvent une émotion plus intense que dans la vie quotidienne : chacun ressent une force qui le dépasse et semble venir d'ailleurs. Durkheim y reconnaît la puissance du groupe lui-même, éprouvée et symbolisée sous la forme du sacré.", limite: "Explique comment le rite produit de la cohésion et renouvelle l'appartenance." },
  { titre: "Le père protecteur", source: "Freud, L'Avenir d'une illusion", texte: "Un enfant démuni se tourne vers un parent dont il attend protection et justice : Freud voit dans cette structure affective un modèle de la représentation d'un Dieu père. Face à la nature et à la mort, l'adulte peut prolonger ce désir de protection dans une puissance supérieure.", limite: "Illustre une généalogie psychique de la croyance — ne réfute pas logiquement l'existence de Dieu : l'origine désirante d'une idée n'établit pas sa fausseté." },
  { titre: "L'opium et le monde sans cœur", source: "Marx", texte: "Une personne écrasée par une existence injuste trouve dans la religion une consolation qui lui permet de supporter sa peine. Mais si cette consolation rend la situation tolérable sans en modifier les causes, elle peut contribuer au maintien de l'ordre social.", limite: "L'image marxienne est plus subtile qu'une accusation de mensonge : la religion exprime une souffrance réelle tout en risquant de détourner de sa transformation politique." },
  { titre: "Le fou qui annonce la mort de Dieu", source: "Nietzsche, Le Gai Savoir", texte: "Un personnage arrive sur la place publique avec une lanterne et annonce que Dieu est mort, alors même que ceux qui l'écoutent ne comprennent pas la portée de ses paroles.", limite: "La perte de la foi chrétienne peut précéder la compréhension de ses conséquences morales et culturelles : problématiser le nihilisme — la formule désigne une crise historique et spirituelle, pas une preuve athée." },
  { titre: "La caverne", source: "Platon, République, livre VII", texte: "Des prisonniers prennent des ombres pour la réalité parce qu'ils n'ont jamais tourné leur regard vers les objets qui les produisent. La sortie de la caverne symbolise une conversion du regard et un accès difficile à la vérité.", limite: "Comparaison possible avec certaines formes de foi, de révélation ou de conversion — avec prudence : chez Platon, l'allégorie porte d'abord sur l'éducation philosophique et la connaissance." },
  { titre: "Abraham et Isaac", source: "Kierkegaard, Crainte et tremblement", texte: "Abraham reçoit l'ordre de sacrifier Isaac : l'exigence religieuse semble entrer en conflit avec la morale universelle. L'image rend sensible le paradoxe d'une foi vécue comme relation absolue et singulière.", limite: "La foi peut-elle dépasser la raison morale ? Danger d'une prétention privée à parler au nom de Dieu — jamais une justification générale de la violence ou de la désobéissance." },
  { titre: "Le doute méthodique", source: "Descartes, Méditations métaphysiques", texte: "Descartes imagine qu'un malin génie pourrait le tromper jusque dans ses croyances les plus assurées. Ce scénario radical suspend provisoirement l'assentiment pour chercher une certitude indubitable.", limite: "La raison doit examiner les croyances héritées au lieu de les accepter par autorité — la démarche aboutit ensuite à une tentative de démontrer l'existence d'un Dieu non trompeur : ce n'est pas une réfutation de la religion." },
  { titre: "La nature comme ordre", source: "Voltaire, Candide", texte: "Après le tremblement de terre de Lisbonne, les discours qui prétendent que tout est pour le mieux dans le meilleur des mondes deviennent moralement insoutenables face à la souffrance concrète. Voltaire ridiculise l'optimisme métaphysique.", limite: "Permet de critiquer les théodicées trop rapides et de défendre une pensée attentive aux victimes — ne démontre pas que toute croyance en Dieu est fausse." },
  { titre: "La peste et le père Paneloux", source: "Camus, La Peste", texte: "Le père Paneloux propose d'abord une interprétation religieuse de l'épidémie, tandis que le docteur Rieux se consacre à combattre la souffrance sans prétendre en connaître la raison ultime.", limite: "Deux manières de répondre au mal : lui donner un sens transcendant ou agir concrètement contre lui — une attitude morale peut exister sans certitude métaphysique." },
  { titre: "Sisyphe", source: "Camus, Le Mythe de Sisyphe", texte: "Sisyphe recommence sans fin une tâche dépourvue de finalité ultime : Camus en fait l'image de la condition humaine confrontée à l'absurde — nous désirons un sens total, mais le monde ne répond pas nécessairement à cette attente.", limite: "Une vie peut-elle être vécue dignement sans promesse religieuse ? N'implique pas que toute espérance soit absurde : ne pas confondre sens vécu et garantie transcendante." },
  { titre: "Le joueur généreux", source: "Baudelaire, Le Spleen de Paris", texte: "Dans cette rencontre avec le Diable, la tentation prend la forme d'un échange séduisant et ironique plutôt que d'une apparition terrifiante.", limite: "Interroger le mal, la fascination pour la puissance et l'ambiguïté du désir — pas une preuve de l'existence du diable." },
  { titre: "Les Bigotes", source: "Jacques Brel", texte: "La chanson met en scène une religiosité sociale et ostentatoire, dont les signes extérieurs peuvent coexister avec le jugement d'autrui et le manque de charité.", limite: "Opposer la pratique visible à l'exigence intérieure d'une conduite juste — rapprochable de la critique kantienne d'une religion réduite aux rites. Ne condamne pas toute pratique religieuse." },
  { titre: "Antigone", source: "Sophocle", texte: "Antigone invoque des lois non écrites et supérieures aux décrets de Créon pour justifier son devoir envers son frère.", limite: "Tension entre loi humaine, conscience, tradition sacrée et ordre politique — danger de chaque autorité qui absolutise sa propre loi. Éviter de réduire la pièce à un affrontement religion/État." },
  { titre: "Le sacrifice d'Iphigénie", source: "Euripide, Iphigénie à Aulis (tragédie grecque)", texte: "Une décision humaine est prise sous la pression d'une exigence attribuée aux dieux et d'un objectif collectif.", limite: "L'invocation du sacré peut-elle justifier le sacrifice d'un individu au nom du groupe ? Tension entre autorité religieuse, responsabilité et valeur de la vie humaine — préciser la version de la légende." },
  { titre: "Le pacte de Faust", source: "Goethe, Faust", texte: "Faust, insatisfait des limites du savoir, s'engage dans un pacte avec Méphistophélès.", limite: "Le désir humain de dépasser sa finitude et le risque de sacrifier son jugement à la promesse d'une puissance accrue : tentation, salut, connaissance, prix moral de certains désirs — construction dramatique et symbolique, pas un argument sur l'existence du diable." }
];

const REGLES_EXEMPLES = [
  "Ne raconte pas pour raconter : une scène doit toujours être suivie d'une interprétation conceptuelle. Exemple : « Le Grand Inquisiteur montre que la recherche du bonheur collectif peut devenir un prétexte à confisquer la liberté. »",
  "Fais varier les registres : un argument philosophique (Kant), une analyse sociale (Durkheim), une scène littéraire (Dostoïevski) et un exemple artistique (Brel) ne remplissent pas la même fonction.",
  "Garde les limites : Freud explique une origine psychique, Marx une fonction sociale, Durkheim une fonction collective ; aucun de ces trois auteurs ne réfute à lui seul l'existence de Dieu.",
  "Choisis peu, mais précisément : pour une copie, deux références très bien analysées valent mieux qu'une accumulation de noms et d'œuvres.",
  "Vérifie les citations : les traductions, formulations et découpages varient selon les éditions. Quand tu n'es pas certain d'une citation exacte, expose fidèlement l'idée sans guillemets."
];

if (typeof module !== "undefined") { module.exports = { NOTIONS, CITATIONS, AUTEURS, METHODE, ARGUMENTS, VOCABULAIRE, DISTINCTIONS, SUJETS, REFERENCES, PIEGES, BIBLIOGRAPHIE, OEUVRES, EXEMPLES, REGLES_EXEMPLES }; }

