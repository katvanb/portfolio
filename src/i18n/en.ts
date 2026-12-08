const en = {

  home: {

    hero: {

      eyebrow: "DESIGNER & ENGINEER",

      name: "Katherine Gaspare",

      paragraphs: [

        "A product rarely starts with the brief, so I follow the thread:",

        "I talk to the people who know the business, I ask how things work today, where they break and why they got there. I map dependencies, question assumptions and get into the detail when it matters.",

        "I don't need to own every decision. Just understand enough to help make the right ones.",

      ],

    },


    work: {

      eyebrow: "SELECTED WORK",

      projects: [

        {
          title: "From an idea to a scalable credentialing platform",
          tags: ["product strategy", "system design", "architecture", "enterprise ux"],
          link: `${import.meta.env.BASE_URL}work/credential-platform/`,
          image: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/mini.jpg`
        },

        {
          title: "Turning a sales-assisted business into a self-service one",
          tags: ["product discovery", "complex ux", "self-service", "business systems"],
          link: `${import.meta.env.BASE_URL}work/b2b-commerce/`,
          image: `${import.meta.env.BASE_URL}images/case-studies/b2b-commerce/2x/mini.jpg`
        }

      ],

      action: "View case study"

    },


    experience: {

      eyebrow: "EXPERIENCE",

      entries: [

        {
          role: "Product Designer",
          company: "Bertoni Solutions GmbH",
          period: "Nov 2021 — Present",
          summary:
            "End-to-end design of SaaS, e-commerce and institutional systems. Discovery with stakeholders, requirements, flows, documentation and implementation support with engineering and QA.",
        },

        {
          role: "Freelance Product Designer",
          company: "Red Activa",
          period: "2022",
          summary:
            "Responsive landing page for a financial services company, designed and built in Webflow with a two-developer team.",
        },

        {
          role: "UX/UI Designer",
          company: "cloutZOO",
          period: "Mar 2020 — Jul 2021",
          summary:
            "Mobile and web experiences for a social networking platform connecting people with services and jobs.",
        },

      ],

    },


    closing: {

      quote: "Bring me the situation.",

      sub: "Let's understand what's actually going on, figure out what matters, and decide what to do next.",

      workWithMe: "Work with me",

      copied: "Email copied",

    }

  },

  footer: {

    email: "Email",

    linkedin: "LinkedIn",

    resume: "Resume",

    credit: "Designed + Coded by Katherine",

    copied: "Copied",

    cursorEmail: "Copy my Email",
    
    cursorLinkedIn: "See you there!",

    cursorResume: "Open in new tab",

  },

  controls: {

    language: "Change language",

    theme: "Toggle theme",

    accent: "Change accent color",

    surpriseMe: "Surprise me",

    toggleSidebar: "Toggle sidebar",

    files: "Portfolio files",

  },

  underConstruction: {
    badge: "Coming soon",
    title: "This page is under construction",
    description: "I'm working on something here. Check back soon.",
    backLabel: "View my work",
  },
  caseStudy: {
    role: "Role",
    timeline: "Timeline",
    team: "Team",
    focus: "Focus",
    readingTimeSuffix: "min read",
    sectionsAriaLabel: "Case study sections",
  },
  components: {
    demoViewer: {
      ariaLabel: 'Interactive demo',
      tabsLabel: 'Available demos',
      loading: 'Demo will load as you scroll',
      externalLink: 'Open in new tab',
    },
  },
  credentialPlatform: {
    hero: {
      tag: "CREDENTIAL PLATFORM · EDUCATION AND CORPORATE SECTOR",
      title: "From a linear institution to a multi-organization system",
      description: [
        "A B2B platform that helps credential issuers, manage, and verify digital credentials using global standards like Blockchain, Open Badges, and W3C Verifiable Credentials.",
        "I built it from scratch (0 → 1) and designed how organizations, roles, permissions, credit rules, and workflows work—so credentials can be issued at scale without operational chaos."
      ],
      role: "Product Designer",
      timeline: "2 years · 3 feature releases (2 product + 1 technical) · 4th iteration in planning",
      team: "PM (direct manager) · 1 UI/UX Designer · 2 engineers · 1 QA",
      focus: "2 founders (systems engineers) with a mandate to replicate a sector competitor",
      ndaText:
        "Details have been generalized to protect client confidentiality.",
      heroImage: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Hero.jpg`
    },

    challenge: {
      eyebrow: "The Challenge",
      title: "Issuing credentials at scale was manual, slow and untraceable",
      paragraphs: [
        "A technology company in the education sector wanted to build from scratch a B2B platform so that educational institutions, corporations and certifying bodies could issue, manage and verify digital credentials —degrees, certificates, badges and micro-credentials— using international standards such as Blockchain, Open Badges and W3C Verifiable Credentials.",
        "The project was 0 → 1. There was no prior platform. Institutions issued credentials manually: data in spreadsheets, designs in external tools, sent one by one by email or in physical print."
      ],
      painsTitle: "PAINS",
      pains: [
        {
          title: "Manual, slow issuance",
          text: "Moving data into certificates one by one, with external designs and manual sending.",
          chip: "Data in spreadsheets"
        },
        {
          title: "No traceability",
          text: "Nobody knew with certainty who received what, who assigned it, when, or in which state. The information existed, but you had to ask colleagues or email the accredited.",
          chip: "Designs in external tools"
        },
        {
          title: "No institutional self-service",
          text: "Institutions depended on manual processes to issue, assign and follow up.",
          chip: "one-by-one by email or print"
        }
      ],
      latentTitle: "LATENT ONES",
      latent: [
        {
          title: "Fraud",
          text: "There was no way to verify a credential except calling the institution."
        },
        {
          title: "Impossible to scale",
          text: "To other types of institution, recognized in future versions."
        }
      ],
      contextTitle: "Business context",
      contextLead: "B2B SaaS model (pay-per-credential).",
      context: [
        "Scale: 120 institutional clients across Colombia and Europe.",
        "Volume: ~100 active assignments per client.",
        "Model: Account-based pricing with custom certification tracks."
      ],
      pivotLabel: "DESIGN CHALLENGE",
      pivotTitle: "Building a certificate platform.",
      pivot:
        "Design the orgs, roles, permissions, and plans so credentials can be issued at scale without operational collapse.",
      mandateLabel: "Initial stakeholder mandate",
      mandateTitle: "Replicate a sector competitor’s model.",
      mandate:
        "My work: turn that ambition into a proprietary, scalable, standards-aligned system."
    },

    vision: {
      eyebrow: "Key Decision 1",
      title: "From Linear Institution to Multi-Organization System",
      paragraphs: [
        "At the beginning it was a linear institution, then, the model mutated into organization plus multi-organization."
      ],
      comparison: {
        positiveLabel: "Multi organization",
        positive: [
          "Nested hierarchy (Platform > Institution > Sub-org).",
          "Granular admin control at each level.",
          { lead: "Why:", text: "It scaled while keeping a simple mental model for the user." }
        ],
        negativeLabel: "Linear model",
        negative: [
          "Single admin manages everything.",
          "Rigid, flat hierarchy.",
          { lead: "Why it failed:", text: "Impossible to scale to 120+ organizations." }
        ]
      },
      beforeTitle: "Linear institution",
      beforeRoles: [
        "Platform owner",
        "Main administrator",
        "Secondary administrator",
        "Operator",
        "Accredited"
      ],
      afterTitle: "Simple organization",
      afterRoles: [
        "Main administrator",
        "Secondary administrator",
        "Accredited"
      ],
      multiTitle: "Multi-organization",
      multiIntro:
        "When a main organization needs to manage a network of entities with their own administrators and accreditations:",
      orgAdmin:
        "Organization administrator — creates and manages sub-organizations, requests plans and redistributes credits",
      subLabel: "Sub-organization",
      subRoles: [
        "Main administrator",
        "Secondary administrator",
        "Accredited"
      ],
      decisionTitle: "The strategic decision",
      decisionText:
        "I proposed every role and hierarchy, based on benchmarking the competitor and on what stakeholders expressed as a need (\"I want to be able to see this\", \"this person needs to know such and such\"). I did not receive a role model — I designed it.",
      futureTitle: "Future vision",
      future: [
        "Accredited search portal",
        "White-label expansion",
        "Adaptation to other countries"
      ],
      screenshot: {
        id: "",
        label: "",
        note: "Role model diagram showing linear institution vs multi-organization structure.",
        src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/role%20model.png`,
      }
    },

    sharedCatalog: {
      eyebrow: "Key Decision 2",
      title: "Shared Credentials, Specific Assignments",
      question:
        "When designing multi-organization, does each sub-organization have its own credentials, or do they share the catalog?",
      positiveLabel: "Shared model",
      positive: [
        "Credentials are global; assignments belong to the sub-org.",
        {
          lead: "Why:",
          text: "It allowed institutional reuse of templates while maintaining clear data ownership."
        }
      ],
      negativeLabel: "Isolated model",
      negative: [
        "Each sub-organization manages its own credentials.",
        "Duplication of work and data."
      ],
      screenshots: [
        {
          id: "",
          label: "List of credentials",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/List%20of%20credentials.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/List%20of%20credentials.jpg`,
        },
        {
          id: "",
          label: "List of assignments",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/List%20of%20assignments.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/List%20of%20assignments.jpg`,
        },
        {
          id: "",
          label: "Batch assign - empty state",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Batch%20assign%20-%20empty%20state.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Batch%20assign%20-%20empty%20state.jpg`,
        },
        {
          id: "",
          label: "Batch assign - uploaded document",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Batch%20assign%20-%20uploaded%20document.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Batch%20assign%20-%20uploaded%20document.jpg`,
        },
        {
          id: "",
          label: "Assign to existing batch - empty state",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assign%20to%20existing%20batch%20-%20empty%20state.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Assign%20to%20existing%20batch%20-%20empty%20state.jpg`,
        },
        {
          id: "",
          label: "Assign to existing batch - verification",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assign%20to%20existing%20batch%20-%20verification.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Assign%20to%20existing%20batch%20-%20verification.jpg`,
        }
      ]
    },

    creditDistribution: {
      eyebrow: "Key decision 3",
      title: "Distributed Credits vs. Real-Time Consumption",
      question:
        "How credits should be managed between the main organization and its sub-organizations?",
      positiveLabel: "Distributed credits",
      positive: [
        'Platform admin assigns a "budget" of credits to sub-orgs.',
        {
          lead: "Why:",
          text: "Presented both options; both sides agreed distribution was the better mental model."
        }
      ],
      negativeLabel: "Real-time consumption",
      negative: [
        "Deducting credits instantly confused administrators.",
        "Hard to track budget allocation across sub-orgs."
      ]
    },

    systems: {
      eyebrow: "System thinking",
      title: "Roles, Permissions, Visibility and Audit",
      matrixTitle: "History visibility matrix by role",
      matrixColumns: ["Role", "View activity", "Assign credentials", "Edit history"],
      matrixRows: [
        ["Platform Admin", "All orgs", "Yes", "No"],
        ["Org Admin", "Own org only", "Own org only", "No"],
        ["Accredited", "Own history", "No", "No"]
      ],
      matrixCaption:
        "Designed a strict RBAC (Role-Based Access Control) model where visibility is restricted top-down.",
      uxDecision: {
        label: "UX Decision: History Modal vs. Filters",
        items: [
          {
            label: "The Trade-off:",
            text: "We needed to show history across the platform, but power users wanted to filter hundreds of entries."
          },
          {
            label: "The Solution:",
            text: "We chose to reuse the existing History Modal instead of building a complex, filtered view."
          },
          {
            label: "Why:",
            text: "It prioritized visibility for average users, avoided component duplication, and maintained a consistent UX without adding unnecessary technical debt."
          }
        ]
      },
      stateParagraph:
        "I designed a state machine tracking the credential lifecycle from Pending to Accepted, with 5 intermediate states to ensure auditability.",
      docsTitle: "Documentation as an implementation specification",
      docs: [
        {
          title: "Flow diagrams",
          text: "To show parallel flows and how one role's actions affect another."
        },
        {
          title: "Visibility tables",
          text: "Of history and events, broken down by role."
        },
        {
          title: "Use cases",
          text: "With a full record of every event and permission involved."
        }
      ],
      screenshots: [
        {
          id: "",
          label: "Assignment life cycle",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assignment%20life%20cycle.jpg`,
        },
        {
          id: "",
          label: "System rules",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/System%20rules.jpg`,
        }
      ]
    },

    leadership: {
      eyebrow: "leadership",
      title: "Managing Resistant Stakeholders and Aligning on Evidence",
      paragraph:
        'The stakeholders were two founders, systems engineers, with a mandate to replicate a competitor. They had no defined business rules: they would send videos of the competitor saying "this is how it should work".',
      quote:
        "I had to determine what could be adjusted, what couldn’t, and propose the model.",
      resistanceTitle: "Resistance",
      resistance: [
        {
          title: "Constant",
          text: "Decisions were questioned without technical context."
        },
        {
          title: "Hard to explain",
          text: "How one role's actions affected the roles below it, and how to handle cases outside the happy path."
        },
        {
          title: "Friction at the worst moments",
          text: "My manager handled most of it, but when he was on vacation I stepped in."
        }
      ],
      managedTitle: "How I managed it",
      managed: [
        {
          title: "Flow diagrams",
          text: "So they could understand parallel flows and cross-role effects."
        },
        {
          title: "Use cases",
          text: "With a record of events and permissions."
        },
        {
          title: "Visibility tables",
          text: "Of history and events, broken down by role."
        },
        {
          title: "Alignment by evidence",
          text: "On the credit decision I presented both options and both sides agreed on distribution."
        }
      ],
      validationTitle: "Validation process",
      validation:
        "About 90% of reviews happened in the meeting, then I re-sent them by email to have a record —because when something did not turn out as expected, the claim was that it had not been explained properly.",
      debtTitle: "Technical debt",
      debt:
        "During a period I was not present, features were added without systemic vision. That generated product debt which affected scalability. I detected it when I returned and documented it as technical debt. It was not fully remediated at the time, but it became visible on the improvements list.",
      closing:
        "Managing this context was not about being louder. It was about making the system legible enough that decisions could be reviewed on evidence instead of on preference."
    },

    tradeoffs: {
      eyebrow: "trade-offs",
      title: "What We Sacrificed",
      intro:
        "Every decision in this case had a cost. These are the ones we accepted knowingly.",
      columns: ["Dimension", "Priority", "Cost"],
      rows: [
        [
          "Role flexibility",
          "Above scalability",
          "Complexity in permissions and visibility"
        ],
        [
          "Audit rigor",
          "Above scalability",
          "A thicket of interactions between roles"
        ],
        [
          "Delivery speed",
          "Above scalability",
          "Product debt"
        ],
        [
          "Lack of complete vision",
          "Stakeholders iterated as we went",
          "Difficulty planning the architecture"
        ],
        [
          "Real-time notifications",
          "Discarded",
          "Only batch notifications and reminders"
        ]
      ]
    },

    impact: {
      eyebrow: "Impact",
      title: "What We Know (Without Formal Metrics)",
      limitationTitle: "Limitation",
      limitation:
        "The company never defined formal metrics.\nMeasurement relied on stakeholder satisfaction\n\nWhat was requested vs. what was delivered— not on end-user behavior.",
      columns: ["Area", "Before", "After", "Evidence"],
      rows: [
        [
          "Credential issuance",
          "Manual, one by one",
          "Individual or batch assignment",
          "Shipped functionality"
        ],
        [
          "Traceability",
          "Asking colleagues or by email",
          "Activity history by role, with events, time and date",
          "Shipped functionality"
        ],
        [
          "Institutional self-service",
          "Dependence on manual processes",
          "Organizations and sub-organizations manage their own assignments and credits",
          "Shipped functionality"
        ],
        [
          "Verification",
          "Calling the institution",
          "Verification via blockchain and W3C standards",
          "Shipped functionality"
        ],
        [
          "Scalability",
          "Linear institution",
          "Multi-organization with roles and permissions",
          "Shipped functionality"
        ],
        [
          "Product debt",
          "—",
          "Features added without systemic vision",
          "Documented, still pending remediation"
        ]
      ]
    },

    reflections: {
      eyebrow: "contribution",
      title: "As a Designer",
      contribution: [
        "Defining roles, hierarchies and permissions from scratch —they did not come in the brief.",
        "Designing the multi-organization model with shared credentials and specific assignments.",
        "Defining the logic of plans, credits and distribution between sub-organizations.",
        "Documenting the system with diagrams, tables and use cases that served as the implementation contract.",
        "Holding product decisions with evidence in a high-friction stakeholder context.",
        "Detecting and documenting the product debt generated by features added without systemic vision."
      ]
    },

    demoViewer: {
      title: "See it in action",
      tabs: {
        realTimeConsumption: {
          label: "Real-time consumption",
          description: "Watch how credits are consumed in real time across sub-organizations"
        },
        subOrganizations: {
          label: "Sub-organizations",
          description: "Manage the sub-organizations' credits"
        }
      }
    },
  },
  b2bCommerce: {
    hero: {
      tag: "B2B COMMERCE · LABORATORY SUPPLY DISTRIBUTION",
      title: "From assisted selling to self-service",
      description: [
        "A leading distributor of lab materials, reagents, and equipment across Spain and Portugal relied on a fully manual process. Its ERP was internal only—used by employees for purchasing and inventory, never by customers.",
        "I transformed that fragmented manual operation into a reliable, scalable self-service platform while keeping the experience familiar, minimizing the learning curve, and avoiding forcing customers to change how they already worked."
      ],
      role: "Product Designer (leading 1 UI/UX Designer and supervising 3 developers)",
      timeline: "2 years · 3 versions shipped · 4th in planning",
      team: "PM (direct manager) · Client PO · Engineering · Marketing · Sales · Operations",
      focus: "Constant benchmark: Fisher Scientific, the main competitor",
      ndaText:
        "Details have been generalized to protect client confidentiality.",
      heroImage: `${import.meta.env.BASE_URL}images/case-studies/b2b-commerce/2x/Hero.jpg`
    },

    challenge: {
      eyebrow: "The Challenge",
      title: "A 100% manual business model",
      paragraphs: [
        "A leading distributor of laboratory materials, reagents and equipment in the Basque Country operated a completely manual process: orders by phone and email, catalogs in PDF, quotes by email, and incident management with no platform. The ERP was internal; the end customer never touched it.",
        "Problem number one was operational cost: every order, complaint, return or quote required human intervention. Self-service did not exist.",
        "The strategic pressure: the CEO wanted to replicate Fisher Scientific, the main competitor. That set a constant constraint — every product decision was compared against that benchmark."
      ],
      objectivesTitle: "Business objectives",
      objectiveGroups: [
        {
          version: "V1",
          items: [
            "The customer sees prices, descriptions and specifications in real time.",
            "The customer can place orders without assistance.",
            "The customer understands product families, variants and conditions.",
            "The customer knows when to request a quote."
          ]
        },
        {
          version: "V2",
          items: [
            "Improve product search.",
            "Allow generating quotes.",
            "Visualize own purchase history and that of contacts.",
            "Show promotions and apply them.",
            "Know delivery times and order statuses."
          ]
        },
        {
          version: "V3",
          items: [
            "Improve technical support and route every request to the right department."
          ]
        }
      ],
      risksTitle: "Identified risks",
      risks: [
        {
          title: "Adoption curve",
          text: "Customers were accustomed to the manual process."
        },
        {
          title: "Incomplete product data",
          text: "Incomplete information leads to wrong purchases and returns."
        },
        {
          title: "Findability",
          text: "Difficulty finding products or similar alternatives."
        }
      ],
      pivot:
        "Turn a manual B2B ordering process into an adopted self-service system that works for real operational complexity."
    },

    vision: {
      title: "From Digitizing a Catalog to Building a Commerce System",
      paragraphs: [
        "My first decision was to define the product vision. We could not replicate the PDF catalog or copy Fisher Scientific without first understanding our own business."
      ],
      discoveryTitle: "Discovery",
      discoveryStats: [
        { value: "28", label: "meetings in one month" },
        { value: "6", label: "departments involved" },
        { value: "1", label: "shared set of criteria" }
      ],
      insightLabel: "The key insight",
      insight:
        "The business did not sell products. It sold access to products, with pricing rules and conditions specific to each customer. The complexity was not in the catalog, it was in the business rules.",
      decisionLabel: "The strategic decision",
      decision:
        "Instead of building a traditional e-commerce, we designed a Commerce System with a unified product model. The user can search for a product, buy it if the system allows it, or request a quote if it does not.",
      flowTitle: "Opened flow",
      flow: [
        { step: "Search", text: "Find a product by name, SKU, brand or category." },
        { step: "Buy or quote", text: "The system decides which path is available for this customer and this product." },
        { step: "History", text: "Every quote and order accumulates activity on the customer record." },
        { step: "Reorder", text: "A whole order can be reordered, or marked as a favorite." }
      ],
      futureTitle: "Future vision",
      future:
        "A system that supports self-managed permissions for contacts who supervise other contacts."
    },

    systems: {
      eyebrows: [
        "KEY DECISION 1",
        "KEY DECISION 2",
        "KEY DECISION 3",
        "KEY DECISION 4"
      ],
      indexLabels: [
        "Key decision 1",
        "Key decision 2",
        "Key decision 3",
        "Key decision 4"
      ],
      model: {
        title: "Customer / Contact Model",
        text:
          "We discovered that a customer behaves like an organization with multiple members who share benefits. Each customer has a code; contacts (employees) purchase with that code and inherit its discounts. The customer sees all activity from their contacts.",
        chain: ["ORGANIZATION", "CONTACTS", "ACTIVITY"],
        tableTitle: "What allowed",
        rows: [
          "Purchase history per contact and consolidated.",
          "A foundation for future permissions.",
          "Pre-filled checkout — because more than 85% of order creators are employees, not owners."
        ]
      },
      pdp: {
        title: "Product Detail Page",
        images: [
          "PDP 1 — Default",
          "PDP 2 — Info",
          "PDP 3 — Variants",
          "PDP 4 — Family Products"
        ],
        branchesTitle: "Branches",
        branches: [
          "Variants depend on the product, not on the customer.",
          "What affects the customer is whether they have a default discount on that product.",
          "And whether they can request a quote for the whole order to get a better price."
        ],
        affectsTitle: "How I managed it",
        affects: [
          {
            label: "Default discount",
            text: "Whether the customer already has an automatic discount on that product."
          },
          {
            label: "Quote on the full order",
            text: "Whether the customer can request a quote for the complete order to obtain a better price."
          }
        ]
      },
      orders: {
        title: "Operational complexity: Delivery Notes",
        stat: {
          value: "65%",
          label: "of orders were split across several delivery notes while belonging to a single order."
        },
        chain: ["ORDER", "DELIVERY NOTE", "LINE"]
      },
    },

    execution: {
      eyebrow: "LEADERSHIP",
      title: "Aligning the Organization",
      mainIdeaLabel: "MAIN IDEA",
      mainIdea:
        "Success depended on two simultaneous conditions: that it was technically possible to build it and that the departments adopted it. If one failed, the product was useless.",
      resistanceTitle: "Resistance management",
      resistanceColumns: ["GROUP", "WHY RESISTANCE?", "HOW WAS MANAGED", "RESULT / STATE"],
      resistanceRows: [
        ["Sales", "The processes could not be done 100% on the platform.", "Map which parts of the process could be integrated and which could not, and propose a hybrid model.", "Accepted: the platform does not replace the entire process; it is designed to coexist with what already exists."],
        ["Marketing", "They wanted specific metrics from Google Analytics.", "Implement the most relevant ones first and explain which ones were a priority.", "It remains pending; it is recognized as a future debt."],
        ["CEO", "It wanted to copy Fisher Scientific.", "Use the benchmark as a reference, not as a copy; find the middle ground between Marketing, Engineering and CEO.", "A literal copy is avoided, and a viable solution is negotiated."]
      ],
      takeaway: "It's about understanding what each group stands for and translating the project into their language.",
      closing: "I turned technical constraints and departmental resistance into an adopted system by deciding what could be adjusted, what couldn’t, and proposing the model."
    },

    impact: {
      eyebrow: "IMPACT",
      title: "What We Know (Without Formal Metrics)",
      columns: ["Area", "Impact"],
      rows: [
        [
          "Commercial process",
          "Moved from phone, email, and PDFs to a self-service platform for orders and quotes."
        ],
        [
          "Customer model",
          "The project modeled the customer as an organization with multiple contacts, not as an isolated individual transaction. This enabled inherited discounts, shared activity, and pre-filled checkout."
        ],
        [
          "Order quality",
          "It prioritized valid orders on the first attempt, accepting the trade-off of no one-click purchasing."
        ],
        [
          "Real operations",
          "The order detail was designed as a hierarchy: order → delivery note → line, because 65% of orders split into multiple delivery notes."
        ],
        [
          "Product discovery",
          "Search became a work tool for professional buyers: name, SKU, brand, category, and similar-product suggestions."
        ],
        [
          "Organizational adoption",
          "The project was not imposed; it was negotiated. Sales accepted a hybrid model; Marketing prioritized metrics; the CEO used Fisher Scientific as a reference, not a copy."
        ],
        [
          "Technical feasibility",
          "Design was done within real constraints: storage limits, inventory updated biweekly via Excel, and product images disconnected from products."
        ]
      ],
      quote:
        "The system became viable, and capable of handling real complexity. In the end, the company's digital model architecture was restructured."
    },

    tradeoffs: {
      eyebrow: "TRADE-OFFS",
      title: "What We Sacrificed",
      intro: "Every decision in this case had a cost. These are the ones we accepted knowingly.",
      columns: ["KEY DECISION", "TRADE-OFF", "BENEFIT"],
      rows: [
        ["Customer / Contact Model", "Model the customer as an organization with multiple contacts who inherit discounts and share activity, rather than treating each purchase as an isolated individual transaction.", "Purchase history by contact and consolidated history, a foundation for future permissions, and pre-filled checkout — especially important because most people creating orders are employees, not owners."],
        ["Product detail page", "No one-click purchasing. The design gave up minimum-friction checkout for buyers who already know what they want.", "Orders valid on the first attempt. Conflicting business rules — automatic discount vs. manual quote — had to be reconciled, reducing errors and returns."],
        ["Operational complexity", "The order detail UI cannot be a flat list. It accepts a more complex visual hierarchy: order → delivery note → line.", "Reflecting operational reality: 65% of orders split into multiple delivery notes without losing the global view of the order."],
        ["Search tool", "Search was not designed as a simple search box, but as a discovery tool for professional buyers.", "Search by name, SKU, brand, and category, plus similar-product suggestions required by Marketing."]
      ]
    },

    futureVision: {
      eyebrow: "FUTURE VISION",
      title: "Strategic product vision",
      items: [
        { title: "Business model", text: "A re-architecture of the company's digital business model, not just a UI/UX redesign — under strong technical constraints and a change-resistant organizational culture." },
        { title: "Permissions system", text: "A system that supports self-managed permissions for contacts who supervise other contacts." },
        { title: "System evolution", text: "A system that supports the present and enables the future: permissions, approvals, analytics." }
      ],
      roadmapTitle: "12-month roadmap",
      roadmap: [
        { title: "Instrument product analytics", text: "The company had never defined formal metrics; measurement relied on stakeholder satisfaction." },
        { title: "Advanced permission management for contacts", text: "Natural evolution of the organization/contact model already designed." },
        { title: "Returns and incident flows", text: "In V1 incidents had no platform; tickets are now centralized, but the full returns flow remains open." },
        { title: "Quotes with automated approval flows", text: "Automated approval flows open from the initial vision." },
        { title: "Activity history on a quote", text: "Left open." }
      ]
    },

    contribution: {
      eyebrow: "CONTRIBUTION",
      title: "As a Designer",
      items: [
        "Led the design of a B2B self-service platform that replaced a manual phone/email/PDF ordering process for orders and quotes.",
        "Modeled customers as organizations with multiple contacts, enabling inherited discounts, shared activity, and pre-filled checkout.",
        "Designed the product detail page around valid orders, accepting the trade-off of no one-click purchasing to reconcile automatic discounts vs. manual quotes.",
        "Designed for operational complexity: order detail hierarchy (order → delivery note → line) so split delivery notes didn’t break the experience.",
        "Designed search as a work tool, not a simple search box: name, SKU, brand, category, and similar-product suggestions.",
        "Aligned three resistant groups with different responses: Sales (hybrid model mapping what could/couldn’t be integrated), Marketing (prioritized relevant Google Analytics metrics), and CEO (used Fisher Scientific as a reference, not a copy).",
        "Validated within constraints: departmental workshops, stakeholder design reviews, system-response prototypes, and A/B testing with company employees (real users not permitted).",
        "Supervised 3 developers and ran QA alongside the QA person to ensure shipped work matched use cases, designs, and business rules.",
        "Collected post-launch feedback after every deployment to iterate with real usage.",
        "Left a clear roadmap for future work: product analytics, advanced contact permissions, returns/incident flows, and automated quote approvals."
      ]
    },

    demoViewer: {
      title: "Search as a work tool",
      single: {
        label: "Search prototype",
        description: "Try combining a query with filters, SKU, brand, or category."
      }
    },
  },
};

export default en;
