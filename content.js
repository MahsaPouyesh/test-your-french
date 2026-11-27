/* TEST YOUR FRENCH — Mental Health Edition
   Educational content. The interface reads window.TYF.

   To add a topic later, copy one object inside TOPICS and keep the same shape:
   id, title, translation, summary, icon, passages.
   Every passage needs minutes, text, vocabulary, and questions.
   Each vocabulary term must appear in that passage exactly, with the same accents.
*/

const LEVELS = [
  {
    id: "A1",
    name: "Beginner",
    home: "Short sentences about familiar feelings.",
    detail: "Very short sentences, everyday words, and one clear idea in each text.",
    signal: 1
  },
  {
    id: "A2",
    name: "Elementary",
    home: "Simple stories and emotions you can name.",
    detail: "Short narratives, common connectors, and feelings put into words.",
    signal: 2
  },
  {
    id: "B1",
    name: "Intermediate",
    home: "Causes, choices, and a fuller explanation.",
    detail: "Connected ideas, causes and effects, and room for a point of view.",
    signal: 3
  },
  {
    id: "B2",
    name: "Upper Intermediate",
    home: "Nuance, abstract ideas, and a precise argument.",
    detail: "Longer reasoning, finer distinctions, and language closer to a short essay.",
    signal: 4
  }
];

const TOPICS = [
  {
    id: "anxiete",
    title: "L'anxiété",
    translation: "Anxiety",
    summary: "How worry shows up in the body, and how it can move.",
    icon: "wave",
    passages: {
      A1: {
        minutes: 1,
        text: "Léa a un examen demain. Elle a de l'anxiété. Son cœur bat vite. Ses mains sont froides. Elle s'assoit et elle respire lentement. Ensuite, elle parle avec son amie Nora. Nora écoute. Léa se sent un peu mieux. L'anxiété est normale. Elle arrive, puis elle part.",
        vocabulary: [
          { term: "l'anxiété", meaning: "anxiety" },
          { term: "cœur", meaning: "heart" },
          { term: "respire", meaning: "breathes" },
          { term: "se sent", meaning: "feels" },
          { term: "normale", meaning: "normal" }
        ],
        questions: [
          {
            prompt: "Pourquoi Léa a-t-elle de l'anxiété ?",
            choices: [
              "Elle est en vacances.",
              "Elle a un examen demain.",
              "Elle dort toute la journée.",
              "Elle n'a pas d'amie."
            ],
            correct: 1,
            why: "The text opens with « Léa a un examen demain ». Demain means tomorrow. The exam is the reason she feels anxiety."
          },
          {
            prompt: "Qu'est-ce qui aide Léa ?",
            choices: [
              "Elle court très vite.",
              "Elle ne parle à personne.",
              "Elle respire lentement et elle parle avec Nora.",
              "Elle boit un café."
            ],
            correct: 2,
            why: "Léa sits, breathes slowly, then talks with Nora, who listens. After that, she feels a little better: « un peu mieux »."
          },
          {
            prompt: "Que dit le texte sur l'anxiété ?",
            choices: [
              "Elle est normale, elle arrive puis elle part.",
              "Elle ne finit jamais.",
              "Elle est une maladie du cœur.",
              "Elle est toujours dangereuse."
            ],
            correct: 0,
            why: "The last sentences say anxiety is normal. « Elle arrive, puis elle part » means it comes, then it leaves."
          }
        ]
      },
      A2: {
        minutes: 2,
        text: "Avant un entretien, Samir sent de l'anxiété. Son cœur bat plus vite et ses épaules sont tendues. Il pense : « Je vais tout oublier. » Cette pensée n'est pas un fait. Dans le couloir, il respire quatre fois lentement. Il dit aussi à sa sœur : « Je suis anxieux. » Nommer l'émotion l'aide. Après l'entretien, il est fatigué, mais content. L'anxiété a préparé son corps. Elle n'a pas décidé le résultat.",
        vocabulary: [
          { term: "un entretien", meaning: "an interview" },
          { term: "tendues", meaning: "tense" },
          { term: "pensée", meaning: "thought" },
          { term: "un fait", meaning: "a fact" },
          { term: "Nommer", meaning: "to name" }
        ],
        questions: [
          {
            prompt: "Quand Samir ressent-il de l'anxiété ?",
            choices: [
              "Après les vacances",
              "Pendant le dîner",
              "Avant un entretien",
              "Seulement le dimanche"
            ],
            correct: 2,
            why: "« Avant » means before. He feels anxiety before an interview, not after it."
          },
          {
            prompt: "Quelle phrase n'est pas un fait ?",
            choices: [
              "Il respire quatre fois.",
              "« Je vais tout oublier. »",
              "Il parle à sa sœur.",
              "Il est fatigué après l'entretien."
            ],
            correct: 1,
            why: "The text calls « Je vais tout oublier » a thought, then says « Cette pensée n'est pas un fait ». A fear about the future is not yet a fact."
          },
          {
            prompt: "Qu'est-ce qui l'aide dans le couloir ?",
            choices: [
              "Respirer lentement et nommer son émotion",
              "Rester silencieux toute la journée",
              "Courir et crier",
              "Oublier sa sœur"
            ],
            correct: 0,
            why: "He breathes four times slowly and tells his sister « Je suis anxieux ». The text says that naming the emotion helps him."
          }
        ]
      },
      B1: {
        minutes: 3,
        text: "L'anxiété est une alarme du corps. Elle annonce un défi : un examen, une discussion difficile, un lieu inconnu. Le problème commence quand l'alarme sonne sans danger réel. La personne imagine alors le pire et évite la situation.\n\nL'évitement soulage un moment, puis la peur grandit. Une méthode simple consiste à séparer les faits des scénarios. On écrit ce qui est vrai, puis ce que l'on craint seulement. Cette distance ne supprime pas l'émotion. Elle permet de choisir une petite action : envoyer le message, poser une question, ou rester cinq minutes de plus.",
        vocabulary: [
          { term: "une alarme", meaning: "an alarm" },
          { term: "danger réel", meaning: "real danger" },
          { term: "L'évitement", meaning: "avoidance" },
          { term: "scénarios", meaning: "imagined stories" },
          { term: "petite action", meaning: "small action" }
        ],
        questions: [
          {
            prompt: "Quand l'anxiété devient-elle un problème, d'après le texte ?",
            choices: [
              "Quand elle annonce un examen",
              "Quand l'alarme sonne sans danger réel",
              "Quand on écrit les faits",
              "Quand on reste cinq minutes"
            ],
            correct: 1,
            why: "Anxiety as an alarm can be useful. The problem starts when it rings « sans danger réel », without a real danger."
          },
          {
            prompt: "Quel est l'effet de l'évitement ?",
            choices: [
              "Il supprime l'émotion pour toujours",
              "Il rend le danger réel",
              "Il soulage un moment, puis la peur grandit",
              "Il sépare les faits des scénarios"
            ],
            correct: 2,
            why: "« Soulage » means it brings relief. The relief is short, and then the fear grows. Avoidance is not the method the text recommends."
          },
          {
            prompt: "Que permet la distance entre les faits et les scénarios ?",
            choices: [
              "De choisir une petite action",
              "D'éviter toute discussion",
              "D'éteindre l'alarme du corps",
              "De ne plus rien écrire"
            ],
            correct: 0,
            why: "The distance does not erase the feeling. It makes a small action possible: sending the message, asking a question, or staying five more minutes."
          }
        ]
      },
      B2: {
        minutes: 4,
        text: "L'anxiété n'est pas un défaut de caractère. C'est une anticipation : le système nerveux prépare une réponse avant même que la menace soit claire. À faible intensité, elle affine l'attention. Lorsqu'elle s'installe, elle rétrécit les choix. La personne organise sa journée autour de ce qu'elle redoute, et chaque évitement confirme la prédiction « je ne peux pas ».\n\nLes approches actuelles proposent une autre relation à l'émotion. On observe les sensations — cœur rapide, gorge serrée — sans les corriger tout de suite. Ensuite, on agit selon une valeur personnelle, par exemple la curiosité ou le lien, plutôt que selon le soulagement immédiat. L'anxiété peut rester présente. Elle n'a plus le dernier mot.",
        vocabulary: [
          { term: "défaut de caractère", meaning: "character flaw" },
          { term: "système nerveux", meaning: "nervous system" },
          { term: "s'installe", meaning: "settles in" },
          { term: "une valeur personnelle", meaning: "a personal value" },
          { term: "soulagement immédiat", meaning: "immediate relief" }
        ],
        questions: [
          {
            prompt: "Comment le texte décrit-il l'anxiété à faible intensité ?",
            choices: [
              "Elle confirme la prédiction « je ne peux pas ».",
              "Elle efface toute menace.",
              "Elle affine l'attention.",
              "Elle est un défaut de caractère."
            ],
            correct: 2,
            why: "At a low level, anxiety sharpens attention. The text refuses the idea that it is simply a flaw in character."
          },
          {
            prompt: "Que confirme chaque évitement ?",
            choices: [
              "La curiosité de la personne",
              "La prédiction « je ne peux pas »",
              "La clarté de la menace",
              "Le dernier mot du corps"
            ],
            correct: 1,
            why: "Avoidance teaches the fear that it was right. Each time the person stays away, « je ne peux pas » sounds more true."
          },
          {
            prompt: "Quelle relation à l'émotion le texte propose-t-il ?",
            choices: [
              "Supprimer les sensations avant d'agir",
              "Agir seulement quand l'anxiété a disparu",
              "Chercher d'abord le soulagement immédiat",
              "Observer les sensations, puis agir selon une valeur"
            ],
            correct: 3,
            why: "The emotion may stay. The person notices a fast heart or a tight throat, then acts from a value such as curiosity or connection, not from immediate relief."
          }
        ]
      }
    }
  },
  {
    id: "stress",
    title: "Le stress",
    translation: "Stress",
    summary: "The difference between a useful push and a load that lasts.",
    icon: "gauge",
    passages: {
      A1: {
        minutes: 1,
        text: "Marc a beaucoup de travail. Il est stressé. Il a mal à la tête. Il oublie de manger. Le soir, il marche dix minutes dehors. Il boit de l'eau. Il éteint son téléphone. Après, son corps est plus calme. Le stress dit : « C'est trop. » Une petite pause aide.",
        vocabulary: [
          { term: "stressé", meaning: "stressed" },
          { term: "mal à la tête", meaning: "a headache" },
          { term: "dehors", meaning: "outside" },
          { term: "calme", meaning: "calm" },
          { term: "petite pause", meaning: "a short break" }
        ],
        questions: [
          {
            prompt: "Comment est Marc ?",
            choices: [
              "Il est en vacances.",
              "Il est stressé.",
              "Il est malade du cœur.",
              "Il dort au travail."
            ],
            correct: 1,
            why: "Marc has a lot of work, and the text says « Il est stressé ». He also has a headache and forgets to eat."
          },
          {
            prompt: "Que fait Marc le soir ?",
            choices: [
              "Il marche dix minutes dehors.",
              "Il travaille toute la nuit.",
              "Il oublie de boire.",
              "Il regarde son téléphone au lit."
            ],
            correct: 0,
            why: "In the evening he walks outside for ten minutes, drinks water, and turns off his phone. « Dehors » means outside."
          },
          {
            prompt: "Qu'est-ce qui aide, d'après le texte ?",
            choices: [
              "Encore plus de travail",
              "Une grande fête",
              "Ne plus boire d'eau",
              "Une petite pause"
            ],
            correct: 3,
            why: "Stress here says « C'est trop » — it's too much. The last sentence says a short break helps, and his body becomes calmer."
          }
        ]
      },
      A2: {
        minutes: 2,
        text: "Le stress n'est pas toujours négatif. Avant un match, il donne de l'énergie. Mais si le stress dure des semaines, le corps reste en alerte. Inès dort mal, elle est irritable, et elle n'a plus de patience avec ses amis. Elle choisit une pause réelle : vingt minutes sans écran, une marche, et un dîner simple. Elle ne supprime pas le travail. Elle donne à son corps un signal de sécurité.",
        vocabulary: [
          { term: "négatif", meaning: "negative" },
          { term: "en alerte", meaning: "on alert" },
          { term: "irritable", meaning: "irritable" },
          { term: "sans écran", meaning: "without a screen" },
          { term: "un signal de sécurité", meaning: "a signal of safety" }
        ],
        questions: [
          {
            prompt: "Dans quel exemple le stress est-il utile ?",
            choices: [
              "Quand il dure des semaines",
              "Avant un match, parce qu'il donne de l'énergie",
              "Quand Inès n'a plus de patience",
              "Quand elle dort mal"
            ],
            correct: 1,
            why: "The text says stress is not always negative. Before a match it gives energy. The problem is stress that lasts for weeks."
          },
          {
            prompt: "Que se passe-t-il si le stress dure longtemps ?",
            choices: [
              "Le corps reste en alerte",
              "Le travail disparaît",
              "Inès devient très patiente",
              "Le match commence"
            ],
            correct: 0,
            why: "A long stress keeps the body « en alerte ». Inès sleeps badly, feels irritable, and loses patience with her friends."
          },
          {
            prompt: "Que fait Inès avec son travail ?",
            choices: [
              "Elle le supprime complètement.",
              "Elle travaille pendant le dîner.",
              "Elle le garde, mais elle offre une pause réelle à son corps.",
              "Elle ne marche plus."
            ],
            correct: 2,
            why: "She does not cancel her work. Twenty minutes without a screen, a walk, and a simple dinner send her body a signal of safety."
          }
        ]
      },
      B1: {
        minutes: 3,
        text: "Le stress utile est bref. Il mobilise l'attention pour une tâche précise, puis il redescend. Le stress chronique, lui, ne trouve pas de fin : les messages, les délais et les inquiétudes se suivent sans pause. Le corps ne distingue pas toujours une urgence réelle d'une pression continue.\n\nC'est pourquoi les mêmes signes apparaissent : tension, fatigue, difficulté à se concentrer. Réduire le stress ne signifie pas tout abandonner. Cela signifie créer des frontières : une heure sans notifications, une tâche à la fois, et une personne à qui dire « je suis débordé ».",
        vocabulary: [
          { term: "bref", meaning: "brief" },
          { term: "chronique", meaning: "chronic, ongoing" },
          { term: "une urgence réelle", meaning: "a real emergency" },
          { term: "des frontières", meaning: "boundaries" },
          { term: "débordé", meaning: "overwhelmed" }
        ],
        questions: [
          {
            prompt: "Qu'est-ce qui distingue le stress utile du stress chronique ?",
            choices: [
              "Le stress utile ne mobilise pas l'attention.",
              "Le stress utile est bref, le stress chronique ne trouve pas de fin.",
              "Le stress chronique concerne seulement le sport.",
              "Les deux durent exactement une heure."
            ],
            correct: 1,
            why: "Useful stress rises for a precise task, then comes down. Chronic stress has no ending: messages, deadlines, and worries follow one another."
          },
          {
            prompt: "Pourquoi les signes sont-ils souvent les mêmes ?",
            choices: [
              "Parce que le corps confond parfois pression continue et urgence réelle",
              "Parce que la fatigue n'existe pas",
              "Parce qu'une seule tâche suffit toujours",
              "Parce que les notifications calment le corps"
            ],
            correct: 0,
            why: "The body does not always tell a real emergency from constant pressure. Tension, fatigue, and trouble concentrating can appear in both cases."
          },
          {
            prompt: "Que signifie « réduire le stress » dans ce texte ?",
            choices: [
              "Abandonner toutes les tâches",
              "Travailler sans aucune pause",
              "Ignorer la personne qui écoute",
              "Créer des frontières, sans tout quitter"
            ],
            correct: 3,
            why: "Reducing stress is not quitting everything. It is an hour without notifications, one task at a time, and someone to tell « je suis débordé »."
          }
        ]
      },
      B2: {
        minutes: 4,
        text: "On confond souvent le stress avec la faiblesse, alors qu'il mesure surtout un écart : ce que la situation demande est plus grand que les ressources perçues. Cette définition, proche des travaux de Lazarus, aide à sortir de la culpabilité. On peut agir sur les deux côtés de l'écart.\n\nCôté demande, on clarifie les priorités et on refuse une partie de la charge. Côté ressources, on récupère du sommeil, on demande du soutien, on divise le problème. Le stress devient alors une information, non une identité. « Je suis stressé » décrit un moment. « Je suis quelqu'un de stressé » fige la personne dans un rôle.",
        vocabulary: [
          { term: "un écart", meaning: "a gap" },
          { term: "ressources perçues", meaning: "resources one believes one has" },
          { term: "la culpabilité", meaning: "guilt" },
          { term: "la charge", meaning: "the load" },
          { term: "fige", meaning: "freezes, fixes in place" }
        ],
        questions: [
          {
            prompt: "Que mesure le stress, selon ce texte ?",
            choices: [
              "Un défaut moral permanent",
              "La quantité de sommeil seulement",
              "L'écart entre la demande et les ressources perçues",
              "L'identité complète de la personne"
            ],
            correct: 2,
            why: "Stress is described as a gap: what the situation asks is larger than the resources the person feels they have. It is not presented as weakness."
          },
          {
            prompt: "Comment peut-on agir sur l'écart ?",
            choices: [
              "Seulement en travaillant plus vite",
              "En refusant toute aide",
              "En répétant « je suis quelqu'un de stressé »",
              "Sur la demande et sur les ressources"
            ],
            correct: 3,
            why: "On the demand side, one clarifies priorities and refuses part of the load. On the resource side, one sleeps, asks for support, and divides the problem."
          },
          {
            prompt: "Pourquoi la phrase « Je suis quelqu'un de stressé » pose-t-elle problème ?",
            choices: [
              "Elle décrit seulement un moment.",
              "Elle fige la personne dans un rôle.",
              "Elle cite exactement Lazarus.",
              "Elle réduit la charge de travail."
            ],
            correct: 1,
            why: "« Je suis stressé » names a moment. « Je suis quelqu'un de stressé » turns the moment into an identity. « Fige » means it freezes the person in that role."
          }
        ]
      }
    }
  },
  {
    id: "reseaux",
    title: "Les réseaux sociaux",
    translation: "Social Media",
    summary: "What comparison does, and how to keep the link without the spiral.",
    icon: "phone",
    passages: {
      A1: {
        minutes: 1,
        text: "Amir regarde son téléphone le soir. Il voit les photos de ses amis. Ils sourient. Amir pense : « Leur vie est parfaite. » Il se sent triste. Sa sœur dit : « Une photo n'est pas une journée. » Amir pose le téléphone. Il appelle un ami. La conversation est réelle. Il se sent mieux.",
        vocabulary: [
          { term: "le téléphone", meaning: "the phone" },
          { term: "sourient", meaning: "smile" },
          { term: "parfaite", meaning: "perfect" },
          { term: "triste", meaning: "sad" },
          { term: "réelle", meaning: "real" }
        ],
        questions: [
          {
            prompt: "Que pense Amir en voyant les photos ?",
            choices: [
              "« Leur vie est parfaite. »",
              "« Une photo n'est pas une journée. »",
              "« Je vais appeler tout de suite. »",
              "« Je suis très content. »"
            ],
            correct: 0,
            why: "Amir sees smiling photos and thinks his friends' lives are perfect. That thought makes him sad. The sentence about the photo comes from his sister."
          },
          {
            prompt: "Que dit sa sœur ?",
            choices: [
              "Les photos sont toujours vraies.",
              "Amir doit regarder plus longtemps.",
              "Une photo n'est pas une journée.",
              "Il ne doit plus avoir d'amis."
            ],
            correct: 2,
            why: "She says a photo is not a whole day. A smile in a picture does not show everything."
          },
          {
            prompt: "Comment Amir se sent-il à la fin ?",
            choices: [
              "Plus triste",
              "Seul, sans conversation",
              "Fatigué de marcher",
              "Mieux, après une conversation réelle"
            ],
            correct: 3,
            why: "He puts the phone down and calls a friend. The conversation is real, and he feels better: « Il se sent mieux »."
          }
        ]
      },
      A2: {
        minutes: 2,
        text: "Les réseaux sociaux montrent des moments choisis. On voit les vacances, rarement les doutes. Maya compare ses études aux publications de sa classe. Elle dort moins, parce qu'elle regarde l'écran dans son lit. Elle décide d'une règle simple : pas de téléphone après 22 h, et trente minutes par jour pour les applications. Elle garde le contact avec ses amis. Elle protège aussi son attention.",
        vocabulary: [
          { term: "moments choisis", meaning: "selected moments" },
          { term: "les doutes", meaning: "doubts" },
          { term: "compare", meaning: "compares" },
          { term: "une règle", meaning: "a rule" },
          { term: "son attention", meaning: "her attention" }
        ],
        questions: [
          {
            prompt: "Que montrent souvent les réseaux sociaux ?",
            choices: [
              "Tous les doutes de la journée",
              "Des moments choisis, comme les vacances",
              "Seulement les devoirs",
              "La nuit complète de Maya"
            ],
            correct: 1,
            why: "The feed shows selected moments. Holidays appear often; doubts rarely do. The picture is incomplete."
          },
          {
            prompt: "Pourquoi Maya dort-elle moins ?",
            choices: [
              "Elle compare ses études et elle regarde l'écran dans son lit.",
              "Elle se couche à 22 h depuis longtemps.",
              "Elle n'a plus d'applications.",
              "Elle ne parle plus à sa classe."
            ],
            correct: 0,
            why: "She compares her studies with her classmates' posts and looks at the screen in bed, so she sleeps less."
          },
          {
            prompt: "Quelle règle choisit-elle ?",
            choices: [
              "Supprimer tous ses amis",
              "Regarder les applications toute la nuit",
              "Pas de téléphone après 22 h, et trente minutes par jour",
              "Ne plus protéger son attention"
            ],
            correct: 2,
            why: "She keeps contact with her friends, but limits time: no phone after 10 p.m., and thirty minutes a day for the apps."
          }
        ]
      },
      B1: {
        minutes: 3,
        text: "Les réseaux sociaux ne sont pas seulement un divertissement. Ils organisent la comparaison. L'esprit mesure alors sa valeur sur des images incomplètes : un corps, un voyage, une réussite. Cette comparaison est rapide et rarement juste, car le contexte manque.\n\nPourtant, les plateformes sont aussi des lieux de lien, surtout quand on est loin. La question utile n'est pas « faut-il tout arrêter ? ». C'est « qu'est-ce que cet usage me fait, aujourd'hui ? ». Si l'on se sent plus petit après dix minutes, c'est une information. On peut changer l'heure, la durée, ou les comptes que l'on suit.",
        vocabulary: [
          { term: "un divertissement", meaning: "entertainment" },
          { term: "la comparaison", meaning: "comparison" },
          { term: "le contexte", meaning: "the context" },
          { term: "lieux de lien", meaning: "places of connection" },
          { term: "cet usage", meaning: "this way of using them" }
        ],
        questions: [
          {
            prompt: "Pourquoi la comparaison est-elle rarement juste ?",
            choices: [
              "Parce qu'elle dure plusieurs heures",
              "Parce que le contexte manque",
              "Parce que les voyages n'existent pas",
              "Parce que les plateformes empêchent tout lien"
            ],
            correct: 1,
            why: "The mind judges a whole person from incomplete images. Without context, a body, a trip, or a success is not a fair measure of value."
          },
          {
            prompt: "Quelle question le texte recommande-t-il ?",
            choices: [
              "Faut-il tout arrêter ?",
              "Qui a la plus belle réussite ?",
              "Qu'est-ce que cet usage me fait, aujourd'hui ?",
              "Comment publier plus vite ?"
            ],
            correct: 2,
            why: "The useful question is about today's effect, not a total ban. Platforms can still be a link when people are far away."
          },
          {
            prompt: "Se sentir « plus petit » après dix minutes signifie quoi ici ?",
            choices: [
              "Que l'on doit suivre plus de comptes",
              "Que l'application est un divertissement neutre",
              "Que l'on a besoin d'un nouveau voyage",
              "Que l'usage donne une information, et qu'on peut le modifier"
            ],
            correct: 3,
            why: "Feeling smaller is treated as information. One can change the hour, the length of time, or the accounts one follows."
          }
        ]
      },
      B2: {
        minutes: 4,
        text: "Le fil d'actualité récompense ce qui retient le regard, pas ce qui représente une vie. Les émotions fortes — envie, indignation, honte — circulent plus vite que les récits ordinaires. À force d'exposition, certaines personnes internalisent une norme impossible, puis attribuent leur malaise à un défaut personnel.\n\nNommer le mécanisme change déjà la lecture : ce n'est pas « je suis en retard », c'est « je compare mon intériorité à la vitrine de quelqu'un ». Une hygiène numérique mûre ne repose pas sur la pureté, mais sur l'intention. On choisit des comptes qui élargissent le monde, on limite les heures fragiles — le réveil, le coucher — et l'on réserve le soutien véritable à des échanges où l'on peut répondre, nuancer, et être vu.",
        vocabulary: [
          { term: "fil d'actualité", meaning: "news feed" },
          { term: "internalisent", meaning: "take in as their own" },
          { term: "une norme impossible", meaning: "an impossible standard" },
          { term: "hygiène numérique", meaning: "digital hygiene" },
          { term: "heures fragiles", meaning: "vulnerable hours" }
        ],
        questions: [
          {
            prompt: "Que récompense le fil d'actualité, selon le texte ?",
            choices: [
              "Ce qui représente fidèlement une vie",
              "Les récits ordinaires avant tout",
              "Ce qui retient le regard",
              "Le soutien véritable entre amis"
            ],
            correct: 2,
            why: "The feed rewards whatever holds the eye. Strong emotions such as envy, outrage, and shame travel faster than ordinary stories."
          },
          {
            prompt: "Que change le fait de nommer le mécanisme ?",
            choices: [
              "La lecture : on voit une comparaison, pas seulement un retard personnel",
              "Il supprime l'envie et la honte",
              "Il rend la norme impossible plus vraie",
              "Il interdit tous les comptes"
            ],
            correct: 0,
            why: "Naming the mechanism shifts the sentence from « I am behind » to « I am comparing my inner life with someone's shop window »."
          },
          {
            prompt: "Sur quoi repose une hygiène numérique mûre ?",
            choices: [
              "Sur la pureté et l'arrêt total",
              "Sur l'intention, les limites et des échanges où l'on peut répondre",
              "Sur plus d'exposition le matin et le soir",
              "Sur le refus de nuancer"
            ],
            correct: 1,
            why: "Mature use is not purity. It is intention: accounts that widen the world, limits at waking and bedtime, and real support in conversations where one can answer and be seen."
          }
        ]
      }
    }
  },
  {
    id: "estime",
    title: "L'estime de soi",
    translation: "Self-esteem",
    summary: "How you speak to yourself after a mistake.",
    icon: "person",
    passages: {
      A1: {
        minutes: 1,
        text: "Nina rate une recette. Elle dit : « Je suis nulle. » Son père répond : « La recette est ratée. Toi, tu apprends. » Nina recommence. Le gâteau est meilleur. L'estime de soi, c'est se respecter après une erreur. Une erreur n'est pas toute la personne.",
        vocabulary: [
          { term: "rate", meaning: "fails, messes up" },
          { term: "nulle", meaning: "useless, no good" },
          { term: "une erreur", meaning: "a mistake" },
          { term: "se respecter", meaning: "to respect oneself" },
          { term: "la personne", meaning: "the person" }
        ],
        questions: [
          {
            prompt: "Que dit Nina après la recette ?",
            choices: [
              "« La recette est ratée. »",
              "« Je suis nulle. »",
              "« Le gâteau est meilleur. »",
              "« Toi, tu apprends. »"
            ],
            correct: 1,
            why: "Nina talks about her whole self: « Je suis nulle ». Her father talks about the recipe instead, and says that she is learning."
          },
          {
            prompt: "Que fait Nina ensuite ?",
            choices: [
              "Elle recommence, et le gâteau est meilleur.",
              "Elle jette tous les gâteaux.",
              "Elle ne parle plus à son père.",
              "Elle dit que la personne est une erreur."
            ],
            correct: 0,
            why: "She tries again. « Recommence » means she starts once more, and the cake is better."
          },
          {
            prompt: "Qu'est-ce que l'estime de soi, dans ce texte ?",
            choices: [
              "Ne jamais faire d'erreur",
              "Réussir le gâteau du premier coup",
              "Dire « je suis nulle » souvent",
              "Se respecter après une erreur"
            ],
            correct: 3,
            why: "Self-esteem here is respect after a mistake. « Une erreur n'est pas toute la personne »: a mistake is not the whole person."
          }
        ]
      },
      A2: {
        minutes: 2,
        text: "L'estime de soi n'est pas se trouver parfait. C'est se traiter avec respect. Karim reçoit une mauvaise note. Sa première phrase est dure : « Je ne vaux rien. » Il la remplace par une phrase précise : « Je n'ai pas compris ce chapitre. Je peux demander de l'aide. » Il sépare le résultat de sa valeur. Cette habitude est lente, mais elle change la façon de continuer.",
        vocabulary: [
          { term: "parfait", meaning: "perfect" },
          { term: "une mauvaise note", meaning: "a bad grade" },
          { term: "précise", meaning: "specific" },
          { term: "sa valeur", meaning: "his worth" },
          { term: "habitude", meaning: "habit" }
        ],
        questions: [
          {
            prompt: "Quelle est la première phrase de Karim ?",
            choices: [
              "« Je peux demander de l'aide. »",
              "« Je n'ai pas compris ce chapitre. »",
              "« Je ne vaux rien. »",
              "« Je suis parfait. »"
            ],
            correct: 2,
            why: "His first sentence is harsh and global: « Je ne vaux rien », I am worth nothing. He then replaces it."
          },
          {
            prompt: "Par quoi remplace-t-il cette phrase ?",
            choices: [
              "Par une phrase précise sur le chapitre et l'aide",
              "Par une phrase encore plus dure",
              "Par le silence total",
              "Par « je suis parfait »"
            ],
            correct: 0,
            why: "The new sentence is specific: he did not understand this chapter, and he can ask for help. It names the problem, not his whole worth."
          },
          {
            prompt: "Qu'est-ce qu'il sépare ?",
            choices: [
              "Ses amis et sa famille",
              "Le respect et l'habitude",
              "Le résultat et sa valeur",
              "La note et le chapitre seulement, sans changer sa phrase"
            ],
            correct: 2,
            why: "He separates the result from his worth. The habit is slow, but it changes how he continues."
          }
        ]
      },
      B1: {
        minutes: 3,
        text: "L'estime de soi se construit moins dans les compliments que dans la façon dont on se parle après une difficulté. Une voix intérieure très critique promet parfois de la motivation. En réalité, elle augmente la honte et réduit l'envie d'essayer.\n\nLes travaux sur l'autocompassion montrent un autre chemin : reconnaître la douleur, rappeler que l'erreur est humaine, puis choisir une action juste. Ce n'est pas de l'indulgence vide. On peut dire « ce travail n'est pas assez clair » sans dire « je suis insuffisant ». La première phrase ouvre une correction. La seconde ferme la personne.",
        vocabulary: [
          { term: "voix intérieure", meaning: "inner voice" },
          { term: "la honte", meaning: "shame" },
          { term: "l'autocompassion", meaning: "self-compassion" },
          { term: "indulgence vide", meaning: "empty indulgence" },
          { term: "une correction", meaning: "a correction" }
        ],
        questions: [
          {
            prompt: "Où se construit surtout l'estime de soi, selon le texte ?",
            choices: [
              "Dans le nombre de compliments",
              "Dans la façon de se parler après une difficulté",
              "Dans une voix qui augmente la honte",
              "Dans le refus de toute correction"
            ],
            correct: 1,
            why: "The text says self-esteem is built less by compliments than by the way one speaks to oneself after a difficulty."
          },
          {
            prompt: "Quel est l'effet réel d'une voix intérieure très critique ?",
            choices: [
              "Elle garantit la motivation.",
              "Elle ouvre toujours une correction précise.",
              "Elle augmente la honte et réduit l'envie d'essayer.",
              "Elle remplace l'erreur humaine."
            ],
            correct: 2,
            why: "A harsh inner voice sometimes promises motivation. In reality it increases shame and makes the person less willing to try."
          },
          {
            prompt: "Pourquoi « ce travail n'est pas assez clair » est-elle une meilleure phrase ?",
            choices: [
              "Elle ferme la personne.",
              "Elle dit « je suis insuffisant » autrement.",
              "Elle évite toute action.",
              "Elle ouvre une correction, sans juger toute la personne."
            ],
            correct: 3,
            why: "Self-compassion here is not empty kindness. The sentence about the work can be corrected. The sentence « je suis insuffisant » closes the person."
          }
        ]
      },
      B2: {
        minutes: 4,
        text: "L'estime de soi stable ne dépend pas d'un succès continu. Elle repose sur une identité plus large que la performance : on peut être un ami fiable, un apprenant lent, une personne qui répare ses erreurs. Quand l'estime est contingente — « je vaux quelque chose seulement si je réussis » — chaque échec devient une menace.\n\nLe perfectionnisme entretient ce lien. Il protège de la honte à court terme et épuise à long terme. Cultiver l'estime, c'est élargir les preuves que l'on retient sur soi, accepter une évaluation précise de son travail, et maintenir le respect quand le résultat déçoit. La valeur de la personne n'est pas une note que le monde met à jour.",
        vocabulary: [
          { term: "succès continu", meaning: "unbroken success" },
          { term: "contingente", meaning: "conditional, dependent" },
          { term: "une menace", meaning: "a threat" },
          { term: "perfectionnisme", meaning: "perfectionism" },
          { term: "déçoit", meaning: "disappoints" }
        ],
        questions: [
          {
            prompt: "De quoi l'estime stable dépend-elle ici ?",
            choices: [
              "D'un succès sans interruption",
              "D'une identité plus large que la performance",
              "D'une note mise à jour par le monde",
              "Du perfectionnisme à court terme"
            ],
            correct: 1,
            why: "Stable self-esteem does not require continuous success. It rests on a wider identity: a reliable friend, a slow learner, a person who repairs mistakes."
          },
          {
            prompt: "Que se passe-t-il quand l'estime est contingente ?",
            choices: [
              "L'échec devient une menace.",
              "La performance n'a plus d'importance.",
              "La honte disparaît tout de suite.",
              "La personne ne réussit plus jamais."
            ],
            correct: 0,
            why: "If worth exists only when one succeeds, every failure feels like a threat, not like information about a task."
          },
          {
            prompt: "Comment le texte décrit-il le perfectionnisme ?",
            choices: [
              "Il élargit les preuves que l'on retient sur soi.",
              "Il maintient le respect quand le résultat déçoit.",
              "Il protège de la honte un moment, puis il épuise.",
              "Il sépare la valeur de la personne et la note."
            ],
            correct: 2,
            why: "Perfectionism keeps worth tied to success. It shields against shame in the short term and wears the person out over time."
          }
        ]
      }
    }
  },
  {
    id: "sommeil",
    title: "Le sommeil",
    translation: "Sleep",
    summary: "Why rest changes mood, memory, and the next day.",
    icon: "moon",
    passages: {
      A1: {
        minutes: 1,
        text: "Paul se couche tard. Le matin, il est fatigué et irritable. Le soir suivant, il éteint la lumière à vingt-trois heures. Il ne regarde pas son téléphone dans le lit. Il lit deux pages. Il dort mieux. Le sommeil aide le corps et l'humeur.",
        vocabulary: [
          { term: "se couche", meaning: "goes to bed" },
          { term: "fatigué", meaning: "tired" },
          { term: "irritable", meaning: "irritable" },
          { term: "la lumière", meaning: "the light" },
          { term: "l'humeur", meaning: "mood" }
        ],
        questions: [
          {
            prompt: "Comment est Paul le matin, au début ?",
            choices: [
              "Calme et content",
              "Fatigué et irritable",
              "Déjà au lit à vingt-trois heures",
              "En train de lire deux pages"
            ],
            correct: 1,
            why: "He goes to bed late, so in the morning he is tired and irritable. Those two words describe his mood before he changes his evening."
          },
          {
            prompt: "Que fait-il le soir suivant ?",
            choices: [
              "Il regarde son téléphone dans le lit.",
              "Il se couche encore plus tard.",
              "Il éteint la lumière, sans téléphone, et il lit deux pages.",
              "Il ne dort pas du tout."
            ],
            correct: 2,
            why: "The next evening the light goes off at eleven. He does not look at his phone in bed, and he reads two pages."
          },
          {
            prompt: "Qu'est-ce que le sommeil aide ?",
            choices: [
              "Seulement le travail du soir",
              "Le téléphone",
              "La lumière",
              "Le corps et l'humeur"
            ],
            correct: 3,
            why: "After the new routine he sleeps better. The last sentence says sleep helps the body and one's mood, « l'humeur »."
          }
        ]
      },
      A2: {
        minutes: 2,
        text: "Le sommeil n'est pas un luxe. Sans assez d'heures, on comprend moins bien, on oublie, et les émotions deviennent plus fortes. Aïcha révise jusqu'à une heure du matin. Le lendemain, elle relit la même page trois fois. Elle change sa routine : même heure de coucher, chambre sombre, et les messages pour le matin. Après une semaine, elle est encore occupée, mais plus claire. Dormir fait partie du travail d'apprendre.",
        vocabulary: [
          { term: "un luxe", meaning: "a luxury" },
          { term: "révise", meaning: "reviews, studies" },
          { term: "la même page", meaning: "the same page" },
          { term: "chambre sombre", meaning: "dark room" },
          { term: "plus claire", meaning: "clearer" }
        ],
        questions: [
          {
            prompt: "Que se passe-t-il sans assez de sommeil ?",
            choices: [
              "On comprend moins bien et les émotions deviennent plus fortes.",
              "On apprend plus vite.",
              "On oublie moins.",
              "Les messages deviennent calmes."
            ],
            correct: 0,
            why: "Without enough hours, understanding drops, memory slips, and emotions get stronger. Sleep is not called a luxury."
          },
          {
            prompt: "Quel problème Aïcha voit-elle le lendemain ?",
            choices: [
              "Elle se lève trop tôt pour une semaine.",
              "Elle relit la même page trois fois.",
              "Sa chambre est déjà sombre.",
              "Elle n'a plus de routine."
            ],
            correct: 1,
            why: "She studies until 1 a.m. The next day she reads the same page three times. Tiredness makes learning slower, not faster."
          },
          {
            prompt: "Qu'est-ce qui fait partie du travail d'apprendre ?",
            choices: [
              "Réviser toute la nuit",
              "Lire les messages dans le lit",
              "Dormir",
              "Changer de page sans comprendre"
            ],
            correct: 2,
            why: "Her new routine is a steady bedtime, a dark room, and messages left for the morning. The text says sleeping is part of the work of learning."
          }
        ]
      },
      B1: {
        minutes: 3,
        text: "Le sommeil prépare la mémoire et régule l'humeur. Une nuit courte ne rend pas seulement fatigué : elle rend les soucis plus bruyants et la patience plus courte. Beaucoup de personnes essaient de rattraper le repos le week-end, mais un horaire très irrégulier perturbe l'horloge interne.\n\nUne hygiène simple reste efficace : se lever à une heure proche chaque jour, réserver le lit au sommeil, et éloigner les écrans dans la dernière demi-heure. Si les pensées tournent, les écrire sur une feuille les sort de la boucle pour un moment. Le but n'est pas un sommeil parfait. C'est un rythme que le corps peut reconnaître.",
        vocabulary: [
          { term: "régule", meaning: "regulates" },
          { term: "horloge interne", meaning: "internal clock" },
          { term: "hygiène simple", meaning: "a simple routine of care" },
          { term: "la boucle", meaning: "the loop" },
          { term: "un rythme", meaning: "a rhythm" }
        ],
        questions: [
          {
            prompt: "Quel effet une nuit courte a-t-elle, en plus de la fatigue ?",
            choices: [
              "Elle allonge la patience.",
              "Elle rend les soucis plus bruyants.",
              "Elle règle l'horloge interne.",
              "Elle garantit un sommeil parfait."
            ],
            correct: 1,
            why: "A short night does more than make a person tired. Worries get louder, and patience gets shorter."
          },
          {
            prompt: "Pourquoi « rattraper » le sommeil seulement le week-end pose-t-il problème ?",
            choices: [
              "Parce qu'un horaire très irrégulier perturbe l'horloge interne",
              "Parce que le lit doit servir aux écrans",
              "Parce que la mémoire n'a pas besoin de rythme",
              "Parce que les pensées s'arrêtent le vendredi"
            ],
            correct: 0,
            why: "Sleeping in only on weekends can make the schedule very irregular. That disturbs the body clock the text calls « l'horloge interne »."
          },
          {
            prompt: "Quel est le but proposé ?",
            choices: [
              "Un sommeil parfait chaque nuit",
              "Écrire toute la nuit sur une feuille",
              "Regarder les écrans dans le lit",
              "Un rythme que le corps peut reconnaître"
            ],
            correct: 3,
            why: "The goal is not perfect sleep. It is a rhythm the body can recognize: a similar wake time, a bed kept for sleep, and screens away in the last half hour."
          }
        ]
      },
      B2: {
        minutes: 4,
        text: "Privé de sommeil, le cerveau traite moins bien l'ambiguïté émotionnelle : un visage neutre peut sembler hostile, une remarque banale peut paraître grave. Cette sensibilité explique pourquoi l'irritabilité et l'anxiété augmentent après plusieurs nuits courtes, sans qu'un nouveau problème soit apparu dans la vie.\n\nLe sommeil n'est donc pas un décor de la santé mentale ; il en est une condition. Les conseils classiques — régularité, obscurité, limite des stimulants — comptent, mais la pression de « bien dormir » peut elle-même maintenir l'éveil. Une approche plus souple consiste à protéger le rythme du matin, à sortir du lit si l'on rumine longtemps, et à considérer une mauvaise nuit comme un incident, non comme la preuve d'un problème durable. La récupération se joue souvent sur plusieurs jours.",
        vocabulary: [
          { term: "ambiguïté émotionnelle", meaning: "emotional ambiguity" },
          { term: "une condition", meaning: "a condition, a requirement" },
          { term: "maintenir l'éveil", meaning: "keep one awake" },
          { term: "rumine", meaning: "ruminates, turns thoughts over" },
          { term: "un incident", meaning: "a single incident" }
        ],
        questions: [
          {
            prompt: "Que peut faire un cerveau privé de sommeil, d'après le texte ?",
            choices: [
              "Lire un visage neutre comme hostile",
              "Supprimer toute ambiguïté",
              "Rendre les remarques banales plus douces",
              "Créer un problème nouveau dans la vie"
            ],
            correct: 0,
            why: "With too little sleep, a neutral face can seem hostile and an ordinary remark can seem serious. Irritability can rise even when life itself has not added a new problem."
          },
          {
            prompt: "Quelle place le texte donne-t-il au sommeil ?",
            choices: [
              "Un décor secondaire de la santé mentale",
              "Une condition de la santé mentale",
              "Un stimulant parmi d'autres",
              "Une preuve qu'on est en échec"
            ],
            correct: 1,
            why: "Sleep is not the scenery around mental health. The text calls it a condition: something mental health depends on."
          },
          {
            prompt: "Pourquoi la pression de « bien dormir » peut-elle nuire ?",
            choices: [
              "Elle remplace la régularité du matin.",
              "Elle prouve qu'un problème est durable.",
              "Elle peut elle-même maintenir l'éveil.",
              "Elle oblige à ruminer dans le lit."
            ],
            correct: 2,
            why: "Classic advice still matters, but pressure to sleep perfectly can keep the person awake. A bad night is framed as an incident, and recovery often takes several days."
          }
        ]
      }
    }
  },
  {
    id: "soutien",
    title: "Le soutien social",
    translation: "Social Support",
    summary: "Asking for help, and staying with someone who needs it.",
    icon: "users",
    passages: {
      A1: {
        minutes: 1,
        text: "Lina est triste. Elle reste seule dans sa chambre. Son ami Hugo envoie un message : « Je suis là. » Lina répond. Ils marchent ensemble. Elle parle un peu. Hugo ne donne pas de solution. Il écoute. Lina se sent moins seule. Le soutien, c'est parfois juste être là.",
        vocabulary: [
          { term: "triste", meaning: "sad" },
          { term: "seule", meaning: "alone" },
          { term: "un message", meaning: "a message" },
          { term: "écoute", meaning: "listens" },
          { term: "soutien", meaning: "support" }
        ],
        questions: [
          {
            prompt: "Où est Lina au début ?",
            choices: [
              "Elle marche avec Hugo.",
              "Elle est seule dans sa chambre.",
              "Elle donne une solution.",
              "Elle est moins triste dehors."
            ],
            correct: 1,
            why: "Lina is sad and stays alone in her room. « Seule » means alone. Hugo's message comes after that."
          },
          {
            prompt: "Que fait Hugo ?",
            choices: [
              "Il explique la solution complète.",
              "Il ne répond pas.",
              "Il écoute, sans donner de solution.",
              "Il reste dans sa chambre à elle."
            ],
            correct: 2,
            why: "They walk together and Lina talks a little. Hugo does not give a solution. He listens. Being there is the support."
          },
          {
            prompt: "Comment Lina se sent-elle à la fin ?",
            choices: [
              "Plus seule",
              "Très en colère",
              "Sans ami",
              "Moins seule"
            ],
            correct: 3,
            why: "« Moins seule » means less alone. The last line says support is sometimes just being there: « juste être là »."
          }
        ]
      },
      A2: {
        minutes: 2,
        text: "Demander de l'aide est difficile. On pense : « Je dérange. » Pourtant, le soutien social protège la santé. Yanis dit à son collègue : « Cette semaine est lourde. Tu as dix minutes ? » Le collègue écoute, puis propose une aide concrète. Yanis accepte la moitié. Il apprend qu'un besoin clair est plus facile à entendre qu'un silence. Être soutenu ne veut pas dire être faible.",
        vocabulary: [
          { term: "Je dérange", meaning: "I'm bothering you" },
          { term: "protège", meaning: "protects" },
          { term: "lourde", meaning: "heavy" },
          { term: "une aide concrète", meaning: "practical help" },
          { term: "faible", meaning: "weak" }
        ],
        questions: [
          {
            prompt: "Quelle pensée rend la demande difficile ?",
            choices: [
              "« Tu as dix minutes ? »",
              "« Je dérange. »",
              "« Cette semaine est lourde. »",
              "« Je suis faible. »"
            ],
            correct: 1,
            why: "People hesitate because they think « Je dérange », I'm being a bother. The text says social support protects health anyway."
          },
          {
            prompt: "Comment Yanis demande-t-il de l'aide ?",
            choices: [
              "Il reste silencieux.",
              "Il refuse toute aide.",
              "Il dit que la semaine est lourde et il demande dix minutes.",
              "Il dit qu'il est faible."
            ],
            correct: 2,
            why: "His request is clear and limited: the week is heavy, and he asks for ten minutes. A clear need is easier to hear than silence."
          },
          {
            prompt: "Qu'est-ce que Yanis apprend ?",
            choices: [
              "Accepter de l'aide veut dire être faible.",
              "Il doit accepter toute l'aide, sans limite.",
              "Un collègue ne peut pas écouter.",
              "Un besoin clair s'entend mieux qu'un silence, et être soutenu n'est pas une faiblesse."
            ],
            correct: 3,
            why: "He accepts half of the practical help. The closing idea is direct: being supported does not mean being weak."
          }
        ]
      },
      B1: {
        minutes: 3,
        text: "Le soutien social prend plusieurs formes. Le soutien émotionnel écoute sans corriger trop vite. Le soutien pratique propose un geste : un repas, un trajet, une relecture. Le soutien d'information aide à comprendre une situation. Ces formes ne se remplacent pas toujours.\n\nUne personne épuisée a parfois besoin d'un dîner avant un conseil. Encore faut-il pouvoir nommer le besoin, et avoir autour de soi des relations assez sûres. Cultiver ce réseau avant la crise — un message, un café, une présence régulière — rend l'aide plus naturelle le jour où elle devient nécessaire.",
        vocabulary: [
          { term: "soutien émotionnel", meaning: "emotional support" },
          { term: "un geste", meaning: "a practical gesture" },
          { term: "épuisée", meaning: "exhausted" },
          { term: "relations assez sûres", meaning: "relationships that feel safe enough" },
          { term: "avant la crise", meaning: "before the crisis" }
        ],
        questions: [
          {
            prompt: "Que fait le soutien émotionnel, selon le texte ?",
            choices: [
              "Il corrige la personne très vite.",
              "Il écoute sans corriger trop vite.",
              "Il remplace toujours le soutien pratique.",
              "Il attend la crise pour commencer."
            ],
            correct: 1,
            why: "Emotional support listens without rushing to correct. Practical support is a gesture, and information support helps someone understand. They are not always interchangeable."
          },
          {
            prompt: "De quoi une personne épuisée peut-elle avoir besoin d'abord ?",
            choices: [
              "D'un long conseil avant toute aide",
              "D'un dîner avant un conseil",
              "D'une relation peu sûre",
              "De nommer seulement la crise des autres"
            ],
            correct: 1,
            why: "Someone exhausted may need dinner before advice. The order of help matters, and the need still has to be named."
          },
          {
            prompt: "Pourquoi cultiver le réseau avant la crise ?",
            choices: [
              "Pour rendre l'aide plus naturelle le jour où elle est nécessaire",
              "Pour éviter tout message régulier",
              "Pour remplacer un repas par une théorie",
              "Pour ne plus avoir de relations sûres"
            ],
            correct: 0,
            why: "A message, a coffee, or a regular presence before the crisis makes help feel more natural when it becomes necessary."
          }
        ]
      },
      B2: {
        minutes: 4,
        text: "Le soutien social n'est pas la somme des contacts. Une personne très entourée peut se sentir invisible si personne n'accueille ce qu'elle vit vraiment. La qualité du lien compte davantage que le nombre : peut-on y être imparfait, y être contredit avec respect, y être aidé sans humiliation ?\n\nRecevoir du soutien demande une compétence souvent sous-estimée. Il faut tolérer la dépendance passagère, formuler une demande précise, et accepter que l'autre ne devine pas. Offrir du soutien demande moins de solutions immédiates, plus de questions, et la capacité à rester quand le problème ne se règle pas vite. Ces échanges, répétés, deviennent une protection discrète pour la santé mentale.",
        vocabulary: [
          { term: "la somme des contacts", meaning: "the total number of contacts" },
          { term: "invisible", meaning: "invisible" },
          { term: "sous-estimée", meaning: "underestimated" },
          { term: "dépendance passagère", meaning: "temporary dependence" },
          { term: "protection discrète", meaning: "quiet protection" }
        ],
        questions: [
          {
            prompt: "Pourquoi une personne très entourée peut-elle se sentir invisible ?",
            choices: [
              "Parce que le nombre de contacts est trop faible",
              "Parce que personne n'accueille ce qu'elle vit vraiment",
              "Parce qu'elle refuse toute question",
              "Parce que l'aide sans humiliation est automatique"
            ],
            correct: 1,
            why: "Support is not a headcount. Someone can be surrounded and still feel invisible if no one receives what they are actually living."
          },
          {
            prompt: "Qu'est-ce qui est sous-estimé dans le fait de recevoir du soutien ?",
            choices: [
              "La compétence que cela demande",
              "Le nombre de solutions immédiates",
              "La capacité à deviner à la place de l'autre",
              "Le refus de toute dépendance"
            ],
            correct: 0,
            why: "Receiving help takes skill: allowing a temporary dependence, making a precise request, and accepting that the other person cannot guess."
          },
          {
            prompt: "Comment le texte décrit-il le fait d'offrir du soutien ?",
            choices: [
              "Multiplier les solutions avant d'écouter",
              "Partir dès que le problème dure",
              "Moins de solutions immédiates, plus de questions, et rester",
              "Humilier avec respect pour aider plus vite"
            ],
            correct: 2,
            why: "Offering support means fewer instant solutions, more questions, and staying when the problem is not fixed quickly. Repeated, these exchanges become a quiet protection."
          }
        ]
      }
    }
  }
];

window.TYF = {
  levels: LEVELS,
  topics: TOPICS
};
