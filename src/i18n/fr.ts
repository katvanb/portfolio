const fr = {

  home: {

    hero: {

      eyebrow: "DESIGNEUSE ET INGÉNIEURE",

      name: "Katherine Gaspare",

      paragraphs: [

        "Un produit commence rarement avec le brief, alors je suis le fil :",

        "Je parle à celles et ceux qui connaissent le métier, je demande comment ça fonctionne aujourd'hui, où ça casse et pourquoi on en est arrivé là. Je cartographie les dépendances, je questionne les hypothèses et j'entre dans le détail quand il compte.",

        "Je n'ai pas besoin de décider de tout. Juste comprendre assez pour aider à prendre les bonnes décisions.",

      ],

    },


    work: {

      eyebrow: "PROJETS SÉLECTIONNÉS",

      projects: [

        {
          title: "D'une idée à une plateforme de certification évolutive",
          tags: ["stratégie produit", "design de systèmes", "architecture", "ux entreprise"],
          link: `${import.meta.env.BASE_URL}fr/work/credential-platform/`,
          image: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/mini.jpg`
        },

        {
          title: "Des achats assistés vers le libre-service",
          tags: ["découverte produit", "ux complexe", "libre-service", "systèmes métier"],
          link: `${import.meta.env.BASE_URL}fr/work/b2b-commerce/`,
          image: `${import.meta.env.BASE_URL}images/case-studies/b2b-commerce/2x/mini.jpg`
        }

      ],

      action: "Voir l'étude de cas"

    },


    experience: {

      eyebrow: "EXPÉRIENCE",

      entries: [

        {
          role: "Designer Produit",
          company: "Bertoni Solutions GmbH",
          period: "Nov 2021 — Aujourd'hui",
          summary:
            "Design de bout en bout de produits SaaS, e-commerce et systèmes institutionnels. Découverte avec les parties prenantes, exigences, parcours, documentation et accompagnement de l'ingénierie et du QA.",
        },

        {
          role: "Designer Produit freelance",
          company: "Red Activa",
          period: "2022",
          summary:
            "Landing page responsive pour une entreprise de services financiers, conçue et développée dans Webflow avec une équipe de deux développeurs.",
        },

        {
          role: "Designer UX/UI",
          company: "cloutZOO",
          period: "Mars 2020 — Juil. 2021",
          summary:
            "Expériences mobiles et web pour un réseau social qui connectait les personnes à des services et des emplois.",
        },

      ],

    },


    closing: {

      quote: "Amenez-moi la situation.",

      sub: "Comprenons ce qui se passe réellement, déterminons ce qui compte et décidons de la suite à donner.",

      workWithMe: "Travaillons ensemble",

      copied: "Email copié",

    }

  },

  footer: {

    email: "Email",

    linkedin: "LinkedIn",

    resume: "CV",

    credit: "Conçu + codé par Katherine",

    copied: "Copié",

    cursorEmail: "Choper mon e-mail",
    
    cursorLinkedIn: "À très vite ! ",

    cursorResume: "Découvrir mon CV",

  },

  controls: {

    language: "Changer de langue",

    theme: "Changer de thème",

    accent: "Changer la couleur d'accent",

    surpriseMe: "Surprends-moi",

    toggleSidebar: "Afficher ou masquer la barre latérale",

    files: "Fichiers du portfolio",

  },

  underConstruction: {
    badge: "Bientôt disponible",
    title: "Cette page est en cours de construction",
    description: "Je travaille sur quelque chose ici. Revenez bientôt.",
    backLabel: "Voir mon travail",
  },
  caseStudy: {
    role: "Rôle",
    timeline: "Chronologie",
    team: "Équipe",
    focus: "Focus",
    readingTimeSuffix: "min de lecture",
    sectionsAriaLabel: "Sections de l'étude de cas",
  },
  components: {
    demoViewer: {
      ariaLabel: 'Démo interactive',
      tabsLabel: 'Démos disponibles',
      loading: 'La démo se chargera au défilement',
      externalLink: 'Ouvrir dans un nouvel onglet',
    },
  },
  credentialPlatform: {
    hero: {
      tag: "PLATEFORME DE CERTIFICATS · SECTEUR ÉDUCATION ET ENTREPRISE",
      title: "D'une institution linéaire à un système multi-organisation",
      description: [
        "Une plateforme B2B qui aide les émetteurs de certificats à gérer et vérifier des certificats numériques à l'aide de standards mondiaux tels que Blockchain, Open Badges et les Verifiable Credentials du W3C.",
        "Je l'ai construite de zéro (0 → 1) et j'ai conçu le fonctionnement des organisations, des rôles, des permissions, des règles de crédits et des parcours, afin que les certificats puissent être délivrés à grande échelle sans chaos opérationnel."
      ],
      role: "Product Designer",
      timeline: "2 ans · 3 livraisons de fonctionnalités (2 produit + 1 technique) · 4e itération en planification",
      team: "PM (manager direct) · 1 UI/UX Designer · 2 développeurs · 1 QA",
      focus: "2 fondatrices (ingénieures système) avec le mandat de répliquer un concurrent du secteur",
      ndaText:
        "Les détails ont été généralisés afin de protéger la confidentialité du client.",
      heroImage: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Hero.jpg`
    },

    challenge: {
      eyebrow: "Le Défi",
      title: "Émettre des certificats à grande échelle était manuel, lent et non traçable",
      paragraphs: [
        "Une entreprise de solutions technologiques pour le secteur éducatif voulait construire de zéro une plateforme B2B permettant aux établissements scolaires, aux entreprises et aux organismes certificateurs d'émettre, gérer et vérifier des certificats numériques —diplômes, certificats, badges et micro-certifications— en s'appuyant sur des standards internationaux tels que Blockchain, Open Badges et les Certificats Vérifiables du W3C.",
        "Le projet partait de zéro. Il n'y avait aucune plateforme antérieure. Les établissements émettaient manuellement : les données dans des tableurs, les designs dans des outils externes, envoyés un par un par e-mail ou en impression physique."
      ],
      painsTitle: "DOULEURS",
      pains: [
        {
          title: "Émission manuelle et lente",
          text: "Saisir les données une par une dans les certificats, avec des designs externes et un envoi manuel.",
          chip: "Données dans des tableurs"
        },
        {
          title: "Absence de traçabilité",
          text: "Personne ne savait avec certitude qui avait reçu quoi, qui l'avait attribué, quand, ni dans quel état. L'information existait, mais il fallait demander à des collègues ou écrire à la personne certifiée.",
          chip: "Designs dans des outils externes"
        },
        {
          title: "Pas d'auto-gestion pour l'établissement",
          text: "Les établissements dépendaient de processus manuels pour émettre, attribuer et suivre.",
          chip: "Un par un par e-mail ou impression"
        }
      ],
      latentTitle: "LATENTES",
      latent: [
        {
          title: "Fraude",
          text: "Aucun moyen de vérifier un certificat, sinon d'appeler l'établissement."
        },
        {
          title: "Impossibilité de passer à l'échelle",
          text: "Vers d'autres types d'établissements, reconnu dans les versions futures."
        }
      ],
      contextTitle: "Contexte business",
      contextLead: "Modèle B2B SaaS (paiement par certificat).",
      context: [
        "Échelle : 120 clients institutionnels en Colombie et en Europe.",
        "Volume : ~100 attributions actives par client.",
        "Modèle : Tarification par compte avec parcours de certification personnalisés."
      ],
      pivotLabel: "DÉFI DE CONCEPTION",
      pivotTitle: "Créer une plateforme de certificats.",
      pivot:
        "Concevoir les organisations, les rôles, les permissions et les plans afin d'émettre des certificats à grande échelle sans que l'opération ne s'effondre.",
      mandateLabel: "Mandat initial des parties prenantes",
      mandateTitle: "Répliquer le modèle d'un concurrent du secteur.",
      mandate:
        "Mon travail : transformer cette ambition en un système propriétaire, scalable et aligné sur les standards."
    },

    vision: {
      eyebrow: "Décision clé 1",
      title: "D'une Institution Linéaire à un Système Multi-Organisation",
      paragraphs: [
        "Au début, c'était une institution linéaire, puis, le modèle a muté en organisation + multi-organisation."
      ],
      comparison: {
        positiveLabel: "Multi-organisation",
        positive: [
          "Hiérarchie imbriquée (Plateforme > Établissement > Sous-organisation).",
          "Contrôle administratif granulaire à chaque niveau.",
          { lead: "Pourquoi :", text: "Cela a permis de passer à l'échelle tout en gardant un modèle mental simple pour l'utilisateur." }
        ],
        negativeLabel: "Modèle linéaire",
        negative: [
          "Un seul administrateur gère tout.",
          "Hiérarchie rigide et plate.",
          { lead: "Pourquoi cela a échoué :", text: "Impossible de passer à l'échelle pour plus de 120 organisations." }
        ]
      },
      beforeTitle: "Institution linéaire",
      beforeRoles: [
        "Responsable plateforme",
        "Administrateur principal",
        "Administrateur secondaire",
        "Opérateur",
        "Personne certifiée"
      ],
      afterTitle: "Organisation simple",
      afterRoles: [
        "Administrateur principal",
        "Administrateur secondaire",
        "Personne certifiée"
      ],
      multiTitle: "Multi-organisation",
      multiIntro:
        "Lorsqu'une organisation principale doit gérer un réseau d'entités avec leurs propres administrateurs et certifications :",
      orgAdmin:
        "Administrateur d'organisation — crée et gère les sous-organisations, demande des plans et redistribue les crédits",
      subLabel: "Sous-organisation",
      subRoles: [
        "Administrateur principal",
        "Administrateur secondaire",
        "Personne certifiée"
      ],
      decisionTitle: "La décision stratégique",
      decisionText:
        "J'ai proposé tous les rôles et toutes les hiérarchies, en m'appuyant sur le benchmark du concurrent et sur ce que les parties prenantes exprimaient comme un besoin (« je veux pouvoir voir cela », « cette personne a besoin de savoir tel ou tel chose »). Je n'ai pas reçu de modèle de rôles ; je l'ai conçu.",
      futureTitle: "Vision future",
      future: [
        "Portail de recherche de personnes certifiées",
        "Extension en marque blanche",
        "Adaptation à d'autres pays"
      ],
      screenshot: {
        id: "",
        label: "",
        note: "Diagramme du modèle de rôles montrant l'institution linéaire face à la structure multi-organisation.",
        src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/role%20model.png`,
      }
    },

    sharedCatalog: {
      eyebrow: "Décision clé 2",
      title: "Certificats Partagés, Attributions Spécifiques",
      question:
        "Lors de la conception de la multi-organisation, chaque sous-organisation a-t-elle ses propres certificats, ou partagent-elles le catalogue ?",
      positiveLabel: "Modèle partagé",
      positive: [
        "Les certificats sont globaux ; les attributions appartiennent à la sous-organisation.",
        {
          lead: "Pourquoi :",
          text: "Cela a permis de réutiliser les modèles au niveau institutionnel tout en gardant une propriété claire des données."
        }
      ],
      negativeLabel: "Modèle isolé",
      negative: [
        "Chaque sous-organisation gère ses propres certificats.",
        "Duplication du travail et des données."
      ],
      screenshots: [
        {
          id: "",
          label: "Liste des certificats",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/List%20of%20credentials.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/List%20of%20credentials.jpg`,
        },
        {
          id: "",
          label: "Liste des attributions",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/List%20of%20assignments.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/List%20of%20assignments.jpg`,
        },
        {
          id: "",
          label: "Attribution par lot - état vide",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Batch%20assign%20-%20empty%20state.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Batch%20assign%20-%20empty%20state.jpg`,
        },
        {
          id: "",
          label: "Attribution par lot - document téléversé",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Batch%20assign%20-%20uploaded%20document.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Batch%20assign%20-%20uploaded%20document.jpg`,
        },
        {
          id: "",
          label: "Attribuer à un lot existant - état vide",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assign%20to%20existing%20batch%20-%20empty%20state.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Assign%20to%20existing%20batch%20-%20empty%20state.jpg`,
        },
        {
          id: "",
          label: "Attribuer à un lot existant - vérification",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assign%20to%20existing%20batch%20-%20verification.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Assign%20to%20existing%20batch%20-%20verification.jpg`,
        }
      ]
    },

    creditDistribution: {
      eyebrow: "Décision clé 3",
      title: "Crédits Distribués vs. Consommation en Temps Réel",
      question:
        "Comment les crédits doivent-ils être gérés entre l'organisation principale et ses sous-organisations ?",
      positiveLabel: "Crédits distribués",
      positive: [
        "L'administrateur de la plateforme attribue un « budget » de crédits aux sous-organisations.",
        {
          lead: "Pourquoi :",
          text: "J'ai présenté les deux options ; les deux parties ont convenu que la distribution était le meilleur modèle mental."
        }
      ],
      negativeLabel: "Consommation en temps réel",
      negative: [
        "Déduire les crédits instantanément déroutait les administrateurs.",
        "Difficile de suivre la répartition du budget entre les sous-organisations."
      ]
    },

    systems: {
      eyebrow: "Pensée systémique",
      title: "Rôles, Permissions, Visibilité et Audit",
      matrixTitle: "Matrice de visibilité de l'historique par rôle",
      matrixColumns: ["Rôle", "Voir l'activité", "Attribuer des certificats", "Modifier l'historique"],
      matrixRows: [
        ["Admin plateforme", "Toutes les orgs", "Oui", "Non"],
        ["Admin organisation", "Sa propre org", "Sa propre org", "Non"],
        ["Personne certifiée", "Son propre historique", "Non", "Non"]
      ],
      matrixCaption:
        "J'ai conçu un modèle RBAC strict (contrôle d'accès basé sur les rôles) où la visibilité est restreinte de haut en bas.",
      uxDecision: {
        label: "Décision UX : modale d'historique vs. filtres",
        items: [
          {
            label: "Le compromis :",
            text: "Nous devions afficher l'historique de toute la plateforme, mais les utilisateurs avancés voulaient filtrer des centaines d'entrées."
          },
          {
            label: "La solution :",
            text: "Nous avons choisi de réutiliser la modale d'historique existante plutôt que de construire une vue complexe avec filtres."
          },
          {
            label: "Pourquoi :",
            text: "Cela privilégiait la visibilité pour l'utilisateur moyen, évitait la duplication de composants et maintenait une UX cohérente sans ajouter de dette technique inutile."
          }
        ]
      },
      stateParagraph:
        "J'ai conçu une machine à états qui suit le cycle de vie du certificat, de En attente à Accepté, avec 5 états intermédiaires pour garantir l'auditabilité.",
      docsTitle: "La documentation comme spécification d'implémentation",
      docs: [
        {
          title: "Diagrammes de flux",
          text: "Pour montrer les flux parallèles et la façon dont les actions d'un rôle affectent un autre."
        },
        {
          title: "Tableaux de visibilité",
          text: "De l'historique et des événements, déclinés par rôle."
        },
        {
          title: "Cas d'usage",
          text: "Avec un enregistrement de tous les événements et permissions impliquées."
        }
      ],
      screenshots: [
        {
          id: "",
          label: "Cycle de vie d'une attribution",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assignment%20life%20cycle.jpg`,
        },
        {
          id: "",
          label: "Règles du système",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/System%20rules.jpg`,
        }
      ]
    },

    leadership: {
      eyebrow: "leadership",
      title: "Gérer des Parties Prenantes Résistantes et S'aligner sur des Preuves",
      paragraph:
        "Les parties prenantes étaient deux fondateurs, ingénieurs système, avec le mandat de répliquer un concurrent. Ils n'avaient aucune règle métier définie : ils envoyaient des vidéos du concurrent en disant « ça devrait fonctionner comme ça ».",
      quote:
        "Je devais déterminer ce qui pouvait être ajusté, ce qui ne pouvait pas l'être, et proposer le modèle.",
      resistanceTitle: "Résistance",
      resistance: [
        {
          title: "Constante",
          text: "Les décisions étaient remises en question sans contexte technique."
        },
        {
          title: "Difficile à expliquer",
          text: "Comment les actions d'un rôle affectaient les rôles en dessous, ou comment gérer les cas hors du chemin nominal."
        },
        {
          title: "Des frictions aux pire moments",
          text: "Mon manager gérait l'essentiel, mais lorsqu'il était en congé, je prenais le relais."
        }
      ],
      managedTitle: "Comment je l'ai géré",
      managed: [
        {
          title: "Diagrammes de flux",
          text: "Pour qu'ils comprennent les flux parallèles et les effets croisés entre rôles."
        },
        {
          title: "Cas d'usage",
          text: "Avec un enregistrement des événements et des permissions."
        },
        {
          title: "Tableaux de visibilité",
          text: "De l'historique et des événements, déclinés par rôle."
        },
        {
          title: "Alignement par les preuves",
          text: "Sur la décision des crédits, j'ai présenté les deux options et les deux parties ont convenu de la distribution."
        }
      ],
      validationTitle: "Processus de validation",
      validation:
        "Environ 90% des revalidations ont eu lieu en réunion, puis je les renvoyais par e-mail pour en garder une trace — parce que quand quelque chose ne se passait pas comme prévu, la réponse était que ce n'avait pas été correctement expliqué.",
      debtTitle: "Dette technique",
      debt:
        "Durant une période où j'étais absente, des fonctionnalités ont été ajoutées sans vision systémique. Cela a généré une dette produit qui a affecté la scalabilité. Je l'ai détectée à mon retour et je l'ai documentée comme dette technique. Elle n'a pas été entièrement résolue à l'époque, mais elle est devenue visible sur la liste des améliorations.",
      closing:
        "Gérer ce contexte ne consistait pas à parler plus fort. Il consistait à rendre le système suffisamment lisible pour que les décisions puissent être évaluées sur des preuves et non sur des préférences."
    },

    tradeoffs: {
      eyebrow: "arbitrages",
      title: "Ce que Nous avons Sacrifié",
      intro:
        "Chaque décision de ce cas avait un coût. Voici celles que nous avons acceptées en connaissance de cause.",
      columns: ["Dimension", "Priorité", "Coût"],
      rows: [
        [
          "Flexibilité des rôles",
          "Au-dessus de la scalabilité",
          "Complexité des permissions et de la visibilité"
        ],
        [
          "Rigueur de l'audit",
          "Au-dessus de la scalabilité",
          "Un enchevêtrement d'interactions entre rôles"
        ],
        [
          "Vitesse de livraison",
          "Au-dessus de la scalabilité",
          "Dette produit"
        ],
        [
          "Absence de vision complète",
          "Les parties prenantes itéraient au fil de l'eau",
          "Difficulté à planifier l'architecture"
        ],
        [
          "Notifications en temps réel",
          "Écartées",
          "Uniquement des notifications par lots et des rappels"
        ]
      ]
    },

    impact: {
      eyebrow: "Impact",
      title: "Ce que Nous Savons (Sans Métriques Formelles)",
      limitationTitle: "Limitation",
      limitation:
        "L'entreprise n'a jamais défini de métriques formelles.\nLa mesure reposait sur la satisfaction des parties prenantes\n\nCe qui a été demandé par rapport à ce qui a été livré— et non sur le comportement des utilisateurs finaux.",
      columns: ["Domaine", "Avant", "Après", "Preuve"],
      rows: [
        [
          "Émission de certificats",
          "Manuelle, un par un",
          "Attribution individuelle ou par lot",
          "Fonctionnalité livrée"
        ],
        [
          "Traçabilité",
          "En demandant à des collègues ou par e-mail",
          "Historique d'activité par rôle, avec événements, heure et date",
          "Fonctionnalité livrée"
        ],
        [
          "Auto-gestion de l'établissement",
          "Dépendance à des processus manuels",
          "Les organisations et sous-organisations gèrent leurs propres attributions et crédits",
          "Fonctionnalité livrée"
        ],
        [
          "Vérification",
          "En appelant l'établissement",
          "Vérification par blockchain et standards W3C",
          "Fonctionnalité livrée"
        ],
        [
          "Scalabilité",
          "Institution linéaire",
          "Multi-organisation avec rôles et permissions",
          "Fonctionnalité livrée"
        ],
        [
          "Dette produit",
          "—",
          "Fonctionnalités ajoutées sans vision systémique",
          "Documentée, en attente de remédiation"
        ]
      ]
    },

    reflections: {
      eyebrow: "contribution",
      title: "En tant que Designer",
      contribution: [
        "Définir les rôles, hiérarchies et permissions à partir de zéro : ils ne venaient pas du brief.",
        "Concevoir le modèle multi-organisation avec certificats partagés et attributions spécifiques.",
        "Définir la logique des plans, des crédits et de la distribution entre sous-organisations.",
        "Documenter le système avec diagrammes, tableaux et cas d'usage qui ont servi de contrat d'implémentation.",
        "Tenir les décisions produit avec des preuves dans un contexte de forte friction avec les parties prenantes.",
        "Détecter et documenter la dette produit générée par des fonctionnalités ajoutées sans vision systémique."
      ]
    },

    demoViewer: {
      title: "Voir en action",
      tabs: {
        realTimeConsumption: {
          label: "Consommation en temps réel",
          description: "Suivez en temps réel la consommation des crédits entre les sous-organisations."
        },
        subOrganizations: {
          label: "Sous-organisations",
          description: "Gérer les crédits des sous-organisations"
        }
      }
    },
  },
  b2bCommerce: {
    hero: {
      tag: "B2B COMMERCE · DISTRIBUTION DE FOURNITURES DE LABORATOIRE",
      title: "De la vente assistée à l'auto-service",
      description: [
        "Un distributeur leader de matériels, réactifs et équipements de laboratoire en Espagne et au Portugal fonctionnait entièrement manuellement. Son ERP était interne : les employés l'utilisaient pour les achats et la gestion des stocks, mais les clients n'y avaient jamais accès.",
        "J'ai transformé cette opération manuelle et fragmentée en une plateforme de libre-service fiable et évolutive, tout en conservant une expérience familière, en réduisant au minimum la courbe d'apprentissage et sans obliger les clients à changer leurs habitudes de travail."
      ],
      role: "Product Designer (encadrant 1 UI/UX Designer et supervisant 3 développeurs)",
      timeline: "2 ans · 3 versions livrées · 4e en planification",
      team: "PM (manager direct) · PO client · Équipe technique · Marketing · Ventes · Opérations",
      focus: "Référence constante : Fisher Scientific, le concurrent principal",
      ndaText:
        "Les détails ont été généralisés afin de protéger la confidentialité du client.",
      heroImage: `${import.meta.env.BASE_URL}images/case-studies/b2b-commerce/2x/Hero.jpg`
    },

    challenge: {
      eyebrow: "Le Défi",
      title: "Un modèle d'affaires 100% manuel",
      paragraphs: [
        "Un distributeur leader de matériel, réactifs et équipements pour laboratoires du Pays Basque fonctionnait avec un processus entièrement manuel : commandes par téléphone et e-mail, catalogues en PDF, devis par e-mail et gestion des incidents sans plateforme. L'ERP était interne ; le client final n'y touchait jamais.",
        "Le premier problème était le coût opérationnel : chaque commande, réclamation, retour ou devis exigeait une intervention humaine. L'auto-service n'existait pas.",
        "La pression stratégique : le PDG voulait répliquer Fisher Scientific, son principal concurrent. Cela a posé une contrainte permanente — chaque décision produit était comparée à cette référence."
      ],
      objectivesTitle: "Objectifs business",
      objectiveGroups: [
        {
          version: "V1",
          items: [
            "Le client voit prix, descriptions et spécifications en temps réel.",
            "Le client peut commander sans assistance.",
            "Le client comprend les familles de produits, variantes et conditions.",
            "Le client sait quand demander un devis."
          ]
        },
        {
          version: "V2",
          items: [
            "Améliorer la recherche de produits.",
            "Permettre de générer des devis.",
            "Visualiser son propre historique d'achats et celui de ses contacts.",
            "Afficher les promotions et les appliquer.",
            "Connaître les délais de livraison et les statuts de commande."
          ]
        },
        {
          version: "V3",
          items: [
            "Améliorer le support technique et orienter chaque demande vers le bon département."
          ]
        }
      ],
      risksTitle: "Risques identifiés",
      risks: [
        {
          title: "Courbe d'adoption",
          text: "Les clients étaient habitués au processus manuel."
        },
        {
          title: "Données produit incomplètes",
          text: "Une information incomplète entraîne des achats erronés et des retours."
        },
        {
          title: "Trouver un produit",
          text: "Difficulté à trouver un produit ou des alternatives similaires."
        }
      ],
      pivot:
        "Transformer un processus de commande B2B manuel en un système en libre-service adopté, capable de gérer la complexité opérationnelle réelle."
    },

    vision: {
      title: "De la Digitalisation d'un Catalogue à un Système de Commerce",
      paragraphs: [
        "Ma première décision a été de définir la vision produit. Nous ne pouvions ni répliquer le catalogue PDF ni copier Fisher Scientific sans comprendre d'abord notre propre activité."
      ],
      discoveryTitle: "Découverte",
      discoveryStats: [
        { value: "28", label: "réunions en un mois" },
        { value: "6", label: "départements impliqués" },
        { value: "1", label: "jeu de critères unifié" }
      ],
      insightLabel: "L'insight clé",
      insight:
        "L'activité ne vendait pas des produits. Elle vendait l'accès aux produits, avec des règles de prix et des conditions propres à chaque client. La complexité n'était pas dans le catalogue, elle était dans les règles métier.",
      decisionLabel: "La décision stratégique",
      decision:
        "Au lieu de construire un e-commerce traditionnel, nous avons conçu un Système de Commerce avec un modèle produit unifié. L'utilisateur peut chercher un produit, l'acheter si le système le permet, ou demander un devis sinon.",
      flowTitle: "Flux ouvert",
      flow: [
        { step: "Chercher", text: "Trouver un produit par nom, référence, marque ou catégorie." },
        { step: "Acheter ou deviser", text: "Le système décide quel chemin est ouvert pour ce client et ce produit." },
        { step: "Historique", text: "Chaque devis et chaque commande alimentent l'historique du client." },
        { step: "Recommander", text: "Une commande complète peut être repassée, ou marquée comme favorite." }
      ],
      futureTitle: "Vision future",
      future:
        "Un système qui gère en auto-service les permissions des contacts qui supervisent d'autres contacts."
    },

    systems: {
      eyebrows: [
        "KEY DECISION 1",
        "KEY DECISION 2",
        "KEY DECISION 3",
        "KEY DECISION 4"
      ],
      indexLabels: [
        "Décision clé 1",
        "Décision clé 2",
        "Décision clé 3",
        "Décision clé 4"
      ],
      model: {
        title: "Modèle Client / Contact",
        text:
          "Nous avons découvert qu'un client se comporte comme une organisation avec plusieurs membres qui partagent les mêmes avantages. Chaque client a un code ; les contacts (employés) commandent avec ce code et en héritent des remises. Le client voit toute l'activité de ses contacts.",
        chain: ["ORGANISATION", "CONTACTS", "ACTIVITÉ"],
        tableTitle: "Ce que cela a permis",
        rows: [
          "Un historique d'achats par contact et consolidé.",
          "Une base pour les permissions futures.",
          "Un tunnel de commande pré-rempli, car plus de 85% des créateurs de commandes sont des employés, pas des propriétaires."
        ]
      },
      pdp: {
        title: "Page de Détail Produit",
        images: [
          "PDP 1 — Par défaut",
          "PDP 2 — Informations",
          "PDP 3 — Variantes",
          "PDP 4 — Produits de gamme"
        ],
        branchesTitle: "Branches",
        branches: [
          "Les variantes dépendent du produit, pas du client.",
          "Ce qui concerne le client est de savoir s'il a une remise par défaut sur ce produit.",
          "Et s'il peut demander un devis sur la commande complète pour obtenir un meilleur prix."
        ],
        affectsTitle: "Comment je l'ai géré",
        affects: [
          {
            label: "Remise par défaut",
            text: "Si le client a déjà une remise automatique sur ce produit."
          },
          {
            label: "Devis sur la commande complète",
            text: "Si le client peut demander un devis sur la commande complète pour obtenir un meilleur prix."
          }
        ]
      },
      orders: {
        title: "Complexité opérationnelle : Bons de Livraison",
        stat: {
          value: "65%",
          label: "des commandes ont été réparties sur plusieurs bons de livraison tout en appartenant à une seule commande."
        },
        chain: ["COMMANDE", "BON DE LIVRAISON", "LIGNE"]
      },
    },

    execution: {
      eyebrow: "LEADERSHIP",
      title: "Aligner l'organisation",
      mainIdeaLabel: "IDÉE CLÉ",
      mainIdea:
        "Le succès dépendait de deux conditions simultanées : qu'il soit techniquement possible de le construire et que les départements l'adoptent. Si l'une échouait, le produit était inutile.",
      resistanceTitle: "Gestion de la résistance",
      resistanceColumns: ["GROUPE", "POURQUOI LA RÉSISTANCE ?", "COMMENT CELA A ÉTÉ GÉRÉ", "RÉSULTAT / ÉTAT"],
      resistanceRows: [
        ["Ventes", "Les processus ne pouvaient pas être réalisés à 100 % sur la plateforme.", "Cartographier les parties du processus qui pouvaient être intégrées et celles qui ne le pouvaient pas, puis proposer un modèle hybride.", "Accepté : la plateforme ne remplace pas l'ensemble du processus ; elle est conçue pour coexister avec l'existant."],
        ["Marketing", "Ils voulaient des métriques spécifiques de Google Analytics.", "Implémenter d'abord les plus pertinentes et expliquer lesquelles étaient prioritaires.", "Cela reste en attente ; c'est reconnu comme une dette future."],
        ["CEO", "Il voulait copier Fisher Scientific.", "Utiliser le benchmark comme référence, pas comme copie ; trouver un terrain d'entente entre Marketing, Engineering et CEO.", "Une copie littérale est évitée et une solution viable est négociée."]
      ],
      takeaway: "Il s'agit de comprendre ce que chaque groupe défend et de traduire le projet dans son langage.",
      closing: "J'ai transformé les contraintes techniques et la résistance des départements en un système adopté en décidant ce qui pouvait être ajusté, ce qui ne le pouvait pas, et en proposant le modèle."
    },

    impact: {
      eyebrow: "IMPACT",
      title: "Ce que Nous Savons (Sans Métriques Formelles)",
      columns: ["Domaine", "Impact"],
      rows: [
        [
          "Processus commercial",
          "Est passé du téléphone, de l'e-mail et des PDF à une plateforme en libre-service pour les commandes et les devis."
        ],
        [
          "Modèle client",
          "Le projet a modélisé le client comme une organisation avec plusieurs contacts, et non comme une transaction individuelle isolée. Cela a permis les remises héritées, l'activité partagée et un paiement pré-rempli."
        ],
        [
          "Qualité des commandes",
          "Il a privilégié des commandes valides dès la première tentative, en acceptant l'arbitrage de l'absence d'achat en un clic."
        ],
        [
          "Opérations réelles",
          "Le détail de commande a été conçu comme une hiérarchie : commande → bon de livraison → ligne, car 65 % des commandes étaient réparties sur plusieurs bons de livraison."
        ],
        [
          "Découverte produit",
          "La recherche est devenue un outil de travail pour les acheteurs professionnels : nom, SKU, marque, catégorie et suggestions de produits similaires."
        ],
        [
          "Adoption organisationnelle",
          "Le projet n'a pas été imposé ; il a été négocié. Les ventes ont accepté un modèle hybride, le marketing a priorisé les métriques et la direction a utilisé Fisher Scientific comme référence, pas comme copie."
        ],
        [
          "Faisabilité technique",
          "La conception a été réalisée dans des contraintes réelles : limites de stockage, inventaire mis à jour toutes les deux semaines via Excel et images produits déconnectées des produits."
        ]
      ],
      quote:
        "Le système est devenu viable et capable de gérer la complexité réelle. Au final, l'architecture du modèle numérique de l'entreprise a été restructurée."
    },

    tradeoffs: {
      eyebrow: "TRADE-OFFS",
      title: "Ce que nous avons sacrifié",
      intro: "Chaque décision de ce cas avait un coût. Voici ceux que nous avons acceptés en connaissance de cause.",
      columns: ["DÉCISION CLÉ", "TRADE-OFF", "BÉNÉFICE"],
      rows: [
        ["Modèle client / contact", "Modéliser le client comme une organisation avec plusieurs contacts qui héritent des remises et partagent l'activité, plutôt que de traiter chaque achat comme une transaction individuelle isolée.", "Historique d'achat par contact et historique consolidé, une base pour les permissions futures, et un checkout pré-rempli — particulièrement important car la plupart des créateurs de commandes sont des employés, pas des propriétaires."],
        ["Page de détail produit", "Pas d'achat en un clic. La conception a renoncé au checkout à friction minimale pour les acheteurs qui savent déjà ce qu'ils veulent.", "Commandes valides dès la première tentative. Les règles métier contradictoires — remise automatique contre devis manuel — ont dû être réconciliées, réduisant les erreurs et les retours."],
        ["Complexité opérationnelle", "L'UI de détail de commande ne peut pas être une liste plate. Elle accepte une hiérarchie visuelle plus complexe : commande → bon de livraison → ligne.", "Refléter la réalité opérationnelle : 65 % des commandes sont divisées en plusieurs bons de livraison sans perdre la vue globale de la commande."],
        ["Outil de recherche", "La recherche n'a pas été conçue comme un simple champ de recherche, mais comme un outil de découverte pour les acheteurs professionnels.", "Recherche par nom, SKU, marque et catégorie, ainsi que des suggestions de produits similaires demandées par Marketing."]
      ]
    },

    futureVision: {
      eyebrow: "VISION FUTURE",
      title: "Vision produit stratégique",
      items: [
        { title: "Modèle économique", text: "Une réarchitecture du modèle économique numérique de l'entreprise, pas seulement une refonte UI/UX — sous de fortes contraintes techniques et une culture organisationnelle résistante au changement." },
        { title: "Système de permissions", text: "Un système qui prend en charge des permissions auto-gérées pour les contacts qui supervisent d'autres contacts." },
        { title: "Évolution du système", text: "Un système qui soutient le présent et permet le futur : permissions, approbations, analytics." }
      ],
      roadmapTitle: "Feuille de route sur 12 mois",
      roadmap: [
        { title: "Instrumenter l'analytics produit", text: "L'entreprise n'avait jamais défini de métriques formelles ; la mesure reposait sur la satisfaction des parties prenantes." },
        { title: "Gestion avancée des permissions pour les contacts", text: "Évolution naturelle du modèle organisation/contact déjà conçu." },
        { title: "Flux de retours et d'incidents", text: "En V1, les incidents n'avaient pas de plateforme ; les tickets sont désormais centralisés, mais le flux complet de retours reste ouvert." },
        { title: "Devis avec flux d'approbation automatisés", text: "Des flux d'approbation automatisés ouverts depuis la vision initiale." },
        { title: "Historique d'activité sur un devis", text: "Laissé ouvert." }
      ]
    },

    contribution: {
      eyebrow: "CONTRIBUTION",
      title: "En tant que designer",
      items: [
        "J'ai dirigé la conception d'une plateforme B2B en libre-service qui a remplacé un processus manuel de commandes et devis par téléphone, email et PDF.",
        "J'ai modélisé les clients comme des organisations avec plusieurs contacts, permettant les remises héritées, l'activité partagée et un checkout pré-rempli.",
        "J'ai conçu la page de détail produit autour de commandes valides, en acceptant le trade-off de l'absence d'achat en un clic pour réconcilier remises automatiques et devis manuels.",
        "J'ai conçu pour la complexité opérationnelle : une hiérarchie de détail de commande (commande → bon de livraison → ligne) afin que les bons de livraison fractionnés ne cassent pas l'expérience.",
        "J'ai conçu la recherche comme un outil de travail, et non comme un simple champ : nom, SKU, marque, catégorie et suggestions de produits similaires.",
        "J'ai aligné trois groupes résistants avec des réponses distinctes : Ventes (modèle hybride cartographiant ce qui pouvait ou non être intégré), Marketing (métriques Google Analytics pertinentes priorisées) et CEO (Fisher Scientific utilisé comme référence, pas comme copie).",
        "J'ai validé dans les contraintes : ateliers départementaux, revues de design avec les parties prenantes, prototypes de réponse du système et tests A/B avec les employés de l'entreprise (les utilisateurs réels n'étaient pas autorisés).",
        "J'ai supervisé 3 développeurs et réalisé les tests QA avec la personne QA afin de garantir que le livré corresponde aux cas d'usage, aux designs et aux règles métier.",
        "J'ai recueilli les retours après chaque déploiement pour itérer avec l'usage réel.",
        "J'ai laissé une feuille de route claire pour la suite : analytics produit, permissions avancées des contacts, flux de retours/incidents et approbations automatisées des devis."
      ]
    },

    demoViewer: {
      title: "La barre de recherche comme outil de travail",
      single: {
        label: "Prototype de recherche",
        description: "Essayez de combiner une requête avec des filtres, une référence (SKU), une marque ou une catégorie."
      }
    },
  },

};


export default fr;
