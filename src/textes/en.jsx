import config from '../config.js'
import { Lien, LienEmail, LienInstagram } from '../composants/Liens.jsx'

// Tous les textes du site : anglais.
// Un texte simple est entre guillemets. Un texte avec de l'italique ou un lien est entre <> et </>.
export default {
  code: "en",
  chemins: {
    accueil: "/en",
    services: "/en/services",
    methode: "/en/how-we-work",
    faq: "/en/faq",
    candidater: "/en/apply",
    legal: "/en/legal",
  },
  ancres: {
    confidentialite: "privacy",
    commission: "commission",
  },
  meta: {
    accueil: {
      titre: `${config.nom} · Creator account management`,
      description: "We handle your account, your socials and your messages so you can focus on your content.",
    },
    services: {
      titre: `Services · ${config.nom}`,
      description: "Account management, social media strategy and chatting. What we actually do, week after week.",
    },
    methode: {
      titre: `How we work · ${config.nom}`,
      description: "The steps, from the first chat to the first month. The commission explained plainly, and how we protect your privacy.",
    },
    faq: {
      titre: `FAQ · ${config.nom}`,
      description: "Contract, length, cancelling, anonymity, account access, payments: the real questions, clear answers.",
    },
    candidater: {
      titre: `Apply · ${config.nom}`,
      description: "Fill in the form and we'll get back to you by call or by message, no strings attached.",
    },
    legal: {
      titre: `Legal notice and privacy · ${config.nom}`,
      description: "Legal notice and privacy policy, the simple version.",
    },
  },
  menu: {
    accueil: "Home",
    services: "Services",
    methode: "How we work",
    faq: "FAQ",
    candidater: "Apply",
  },
  // Noms courts, pour la barre du bas sur téléphone
  menuCourt: {
    accueil: "Home",
    services: "Services",
    methode: "Steps",
    faq: "FAQ",
    candidater: "Apply",
  },
  interface: {
    ensuite: "Next",
    choisirLangue: "Choose a language",
    pages: "Site pages",
    allerAuContenu: "Skip to content",
    menuPrincipal: "Main menu",
    notePied: "We answer ourselves. No bots, no call centre.",
    contact: "Contact",
    surInstagram: "on Instagram",
    leReste: "The rest",
    mentions: "Legal notice",
    confidentialite: "Privacy",
    bas: "Adults only",
  },
  fin: {
    surtitre: "So, what now",
    titre: <>Shall we <em>talk</em>?</>,
    texte: "Fill in the form and we'll get back to you by call or by message, whichever you prefer. If it's not a fit, we'll tell you straight.",
    bouton: "Apply",
  },
  simulateur: {
    question: "Your fans spend",
    toi: "You keep",
    nous: "Our share",
    plateforme: "The platform",
    precision: "A worked example, not an income promise.",
  },
  accueil: {
    surtitre: "Creator management",
    titre: <>You create.<br /><em>We handle</em> the rest.</>,
    intro: "We take care of your OnlyFans account, your socials and your messages. You make the content, and you stay in control of everything.",
    bouton: "Apply",
    petit: "Takes a few minutes. We reply to everyone.",
    partage: {
      titre: "Who does what",
      toi: "You",
      nous: "Us",
      taches: [
        { texte: "Shoot your photos and videos", qui: "toi" },
        { texte: "Write the captions", qui: "nous" },
        { texte: "Post at the right time", qui: "nous" },
        { texte: "Set your limits", qui: "toi" },
        { texte: "Handle prices and promos", qui: "nous" },
        { texte: "Reply to your fans", qui: "nous" },
        { texte: "Approve before posting", qui: "toi" },
        { texte: "Track what works", qui: "nous" },
      ],
    },
    essentiel: {
      titre: "The contract, in plain words",
      faits: [
        { valeur: "40%", texte: "our share of what you receive after the platform" },
        { valeur: "€0", texte: "to pay before we start" },
        { valeur: "3 months", texte: "renewable, the first one is a trial" },
        { valeur: "1 email", texte: "is enough to stop, no notice period" },
      ],
    },
    argent: {
      titre: <>You earn, <em>we earn</em>.</>,
      texte: "Move the slider to see how your fans' spending is split.",
      lien: "The commission in detail",
    },
    metiers: {
      surtitre: "What we take on",
      titre: <>Three jobs,<br />one team.</>,
      liste: [
        {
          id: "compte",
          titre: "Your account",
          texte: "Pricing, subscriptions, paid content, posting schedule. We handle it every week and you see everything.",
        },
        {
          id: "reseaux",
          titre: "Your socials",
          texte: "Instagram, TikTok, X, Reddit. We prepare the ideas, captions and schedule. You approve before anything goes out.",
        },
        {
          id: "messages",
          titre: "Your messages",
          texte: "A trained team member replies to your fans, following your rules. That's often where most of the income comes from.",
        },
      ],
      lien: "Service by service, in detail",
    },
    pourQui: {
      surtitre: "Who it's for",
      note: "If any of this sounds like you, we should talk.",
      titre: <>For creators who want to <em>hand things off</em>.</>,
      paragraphes: [
        "You already have an account and you spend more time answering messages than creating. Or you want to start, without becoming a social media manager, an accountant and a support desk all at once.",
        "We're not necessarily looking for the biggest accounts. We're looking for consistent creators who know what they want to show and what they don't.",
        "You must be 18 or older. We verify your identity before anything is signed, no exceptions.",
      ],
    },
    compte: {
      surtitre: "What we'll never do",
      titre: <>Your account stays <em>yours</em>.</>,
      paragraphes: [
        "The account is in your name and the money lands in your bank account, not ours. We invoice our commission afterwards.",
        "We never post anything you haven't approved, we don't show your face if you don't want to, and we don't keep your content if you leave.",
      ],
      lien: "How we work, step by step",
    },
  },
  services: {
    surtitre: "Services",
    titre: <>What we do,<br /><em>in practice</em>.</>,
    intro: "No magic formula. Here's what happens every week when you work with us, and what we expect from you in return.",
    ceQueTuFais: "What you do",
    ceQuonFait: "What we do",
    liste: [
      {
        id: "compte",
        numero: "01",
        titre: "Account management",
        intro: "We run your account like a small shop: what's in the window, what's paid, at what price, and when.",
        toi: "You produce content on a schedule we set together, and drop it in a shared folder.",
        nous: "We post, set prices and promos, prepare mass messages and check every week what works and what doesn't.",
        note: "A written update every Monday, two minutes to read.",
      },
      {
        id: "reseaux",
        numero: "02",
        titre: "Social media strategy",
        intro: "Socials bring people in, without getting you banned. Each platform has its rules, we know them and stick to them.",
        toi: "You shoot videos and photos from a list of ideas we send you. You always have the final say.",
        nous: "We write captions, pick posting times, follow trends and handle posting if you give us access.",
        note: "If an idea doesn't feel like you, you say no. Simple.",
      },
      {
        id: "messages",
        numero: "03",
        titre: "Chatting",
        intro: "A team member replies to your fans on your behalf. Before we start, we write a guide together: your tone, your limits, what you sell and what you don't.",
        toi: "You fill in that guide at the start, then update it whenever you like. You can read the conversations at any time.",
        nous: "We reply every day, offer your content at the right moment and flag any weird or pushy messages.",
        note: "Nobody goes outside your guide. If it happens, tell us and we fix it the same day.",
      },
    ],
    outils: {
      surtitre: "What about tools?",
      titre: <>Everything is <em>visible</em> on your side.</>,
      paragraphes: [
        "You keep your logins. You can sign in whenever you want and see messages, sales and posts. We never change your password without telling you.",
        "For day-to-day chat we use Instagram or WhatsApp, whichever you prefer. Your files sit in a shared folder that only the people working on your account can open.",
      ],
    },
  },
  methode: {
    surtitre: "How we work",
    titre: <>From the first chat<br />to the <em>first month</em>.</>,
    intro: "At every step you know what's happening, what it costs you and how to stop if it's not working for you.",
    etapesTitre: "The steps",
    duree: "Time:",
    etapes: [
      {
        numero: "01",
        titre: "The first chat",
        paragraphes: [
          "A video or voice call, camera off if you prefer, or simply by message: the call isn't required. You tell us where you're at, we explain how we work. No commitment.",
        ],
        duree: "your choice",
      },
      {
        numero: "02",
        titre: "Account audit",
        paragraphes: [
          "If you already have an account, we look at your numbers, prices and socials. We send back a simple document: what works, what we'd change, what's realistic to aim for.",
          "No promised figures. We'll also tell you if we don't think we can help.",
        ],
        duree: "48 hours",
      },
      {
        numero: "03",
        titre: "The contract",
        paragraphes: [
          "We send you the contract before you sign, so you can read it, have someone check it and ask questions. Commission, length and how to end it are all in writing.",
          "We verify your identity and age at this stage.",
        ],
        duree: "as long as you need",
      },
      {
        numero: "04",
        titre: "Onboarding",
        paragraphes: [
          "We fill in your guide together: what you show, what you never show, your tone, your hours, which countries to block if you don't want to be recognised. We set up access and the shared folder.",
        ],
        duree: "2 to 3 days",
      },
      {
        numero: "05",
        titre: "The first month",
        paragraphes: [
          "We start posting and messaging. Weekly check-ins during that month, because that's when we adjust the most. At the end, an honest review: we carry on, change things, or stop.",
        ],
        duree: "4 weeks",
      },
    ],
    commission: {
      surtitre: "The commission",
      note: "The question everyone asks. Might as well answer it clearly.",
      titre: <>We make money <em>when you do</em>.</>,
      intro: <>We take <strong>40%</strong> of what you actually receive, meaning after the platform's cut (20% on OnlyFans). No joining fee, no subscription to pay us.</>,
      suite: [
        "The money goes into your bank account. We send you an invoice at the start of each month showing the calculation, and you can check every line in your dashboard.",
        "The percentage is the same for everyone at the same level of service. If we offer you something different, it's in the contract.",
      ],
    },
    confidentialite: {
      surtitre: "Confidentiality",
      titre: "Your real name stays private.",
      paragraphes: [
        "Only the people working on your account know who you are. They sign a confidentiality agreement. Your real name and personal details are never shared. To promote the agency, we may use your stage name and photos you have approved: it's written in black and white in the contract.",
        "If you want to stay anonymous, we help you do it: no face, no recognisable tattoos, blocked countries, a username unrelated to your other accounts.",
        "If you leave, we delete your content and documents from our folders and confirm it in writing.",
      ],
    },
  },
  faq: {
    surtitre: "FAQ",
    titre: <>The questions<br />we <em>actually get</em>.</>,
    intro: "If yours isn't here, message us. We answer ourselves.",
    groupes: [
      { titre: "The contract", questions: [0, 1, 2] },
      { titre: "Money", questions: [5, 7] },
      { titre: "Your privacy and your account", questions: [3, 4, 6] },
    ],
    questions: [
      {
        question: "Do I have to sign a contract?",
        reponse: "Yes, always. That's what protects you: commission, length, what we do and how to stop are all written down. You get it before signing and can have anyone you like look it over.",
      },
      {
        question: "How long am I committed for?",
        reponse: "The contract runs for 3 months, renewable. The first month works as a trial: at the end we review it together and either side can decide to stop.",
      },
      {
        question: "How do I stop if it's not working for me?",
        reponse: "Send us a written message (by email). There is no notice period for you: that message is enough. We hand back all your access, change passwords with you and delete your files on our side. No hidden penalties. If we are the ones ending it, we keep managing your account for 30 days so you have time to get organised.",
      },
      {
        question: "Can I stay anonymous?",
        reponse: "Yes. Lots of creators never show their face. We adapt the strategy: framing, username, blocking countries or regions, socials kept apart from your personal life. Your real name is never used: to promote ourselves, we only use your stage name and photos you have approved.",
      },
      {
        question: "Who has access to my account?",
        reponse: "You, first and always. Then only the team members working on it, and you know who they are. You can cut anyone's access at any time.",
      },
      {
        question: "How do I get paid?",
        reponse: "Directly by the platform, into your bank account, same as now. We never touch your money. We invoice our commission every month.",
      },
      {
        question: "Will someone reply to my fans for me?",
        reponse: "If you want, yes, following the guide we write with you. You can also keep the messages yourself and hand us everything else. You can read every conversation.",
      },
      {
        question: "Do I pay anything before we start?",
        reponse: "No. We only get paid on what you earn. If anyone asks you for money upfront, be careful, with us or anywhere else.",
      },
    ],
  },
  candidater: {
    surtitre: "Apply",
    titre: <>Tell us<br />about <em>you</em>.</>,
    intro: "A few questions, a few minutes. We read every answer and get back to you, even if it's a no.",
    age: "You must be 18 or older to apply.",
    donnees: <>Your answers are only used to review your application. <Lien vers="legal" ancre="confidentialite">What we do with them</Lien>.</>,
    ecrire: <>Rather write? <LienInstagram>Instagram</LienInstagram> or <LienEmail>email</LienEmail>.</>,
    suite: {
      titre: "What happens next?",
      etapes: [
        "We read your application.",
        "We get back to you by call or by message, whichever you prefer.",
        "You decide. Nothing is binding before the contract.",
      ],
    },
    titreFormulaire: "Application form",
    bientot: <><strong>The form is coming soon.</strong></>,
    enAttendant: <>In the meantime, email us at <LienEmail /> or message us on Instagram (<LienInstagram />).</>,
    sansJs: "Turn on JavaScript to see the form, or email us.",
  },
  legal: {
    surtitre: "The legal bit",
    titre: <>Legal notice<br />&amp; <em>privacy</em>.</>,
    intro: "The short, readable version. If anything's unclear, message us.",
    miseAJour: "Last updated 1 December 2026",
    blocs: [
      {
        titre: "Legal notice",
        paragraphes: [],
        parties: [
          {
            titre: "Who publishes this site",
            paragraphes: [
              <>Publisher: {config.nom}<br />Contact: <LienEmail /><br />Publication manager: {config.nom}</>,
            ],
          },
          {
            titre: "Who hosts this site",
            paragraphes: [
              "GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.",
            ],
          },
          {
            titre: "Content",
            paragraphes: [
              "The text and design of this site belong to us. This site contains no adult content. Our services are for adults only.",
            ],
          },
        ],
      },
      {
        id: "confidentialite",
        titre: "Privacy policy",
        paragraphes: [
          "We follow the GDPR (the EU data protection regulation) and the applicable data protection law. In plain terms:",
        ],
        parties: [
          {
            titre: "What we collect",
            paragraphes: [
              "Only what you give us in the application form or by message: your first name or username, how to reach you, links to your accounts and your answers. This site uses no advertising cookies and no analytics. It only remembers your language in your browser, so it doesn't ask again.",
            ],
          },
          {
            titre: "Why",
            paragraphes: [
              "To review your application and get back to you. Your request is what allows us to do this (pre-contractual steps). We don't sell anything or share anything for marketing.",
            ],
          },
          {
            titre: "How long",
            paragraphes: [
              "If we don't work together, we delete your application after 3 months. If we do, your data is kept for the length of the contract, then for as long as accounting law requires.",
            ],
          },
          {
            titre: "Who else sees it",
            paragraphes: [
              "The form runs on Google Forms (Google), which stores answers for us. The site's fonts load from Google Fonts, which sends your IP address to Google. The site is hosted by GitHub. Each provider has its own privacy policy.",
            ],
          },
          {
            titre: "Your rights",
            paragraphes: [
              <>You can ask at any time to see, correct, delete, restrict or get a copy of your data. Just email <LienEmail />. We reply within one month at most.</>,
              "If you think we're not respecting your rights, you can file a complaint with the relevant data protection authority.",
            ],
          },
        ],
      },
    ],
    note: "If this translation and the French version differ, the French version applies.",
  },
}
