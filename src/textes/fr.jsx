import config from '../config.js'
import { Lien, LienEmail, LienInstagram } from '../composants/Liens.jsx'

// Tous les textes du site : français.
// Un texte simple est entre guillemets. Un texte avec de l'italique ou un lien est entre <> et </>.
export default {
  code: "fr",
  chemins: {
    accueil: "/",
    services: "/services",
    methode: "/methode",
    faq: "/faq",
    candidater: "/candidater",
    legal: "/mentions-legales",
  },
  ancres: {
    confidentialite: "confidentialite",
    commission: "commission",
  },
  meta: {
    accueil: {
      titre: `${config.nom} · Gestion de comptes de créatrices`,
      description: "On gère ton compte, tes réseaux et tes messages pour que tu puisses te concentrer sur ton contenu.",
    },
    services: {
      titre: `Services · ${config.nom}`,
      description: "Gestion du compte, stratégie réseaux sociaux et chatting. Ce qu'on fait concrètement, semaine après semaine.",
    },
    methode: {
      titre: `Comment on travaille · ${config.nom}`,
      description: "Les étapes, du premier échange au premier mois. La commission expliquée sans détour, et comment on protège ta vie privée.",
    },
    faq: {
      titre: `FAQ · ${config.nom}`,
      description: "Contrat, durée, résiliation, anonymat, accès au compte, paiements : les vraies questions, des réponses claires.",
    },
    candidater: {
      titre: `Candidater · ${config.nom}`,
      description: "Remplis le formulaire, on te recontacte par appel ou par message, sans engagement.",
    },
    legal: {
      titre: `Mentions légales et confidentialité · ${config.nom}`,
      description: "Mentions légales et politique de confidentialité, en version simple.",
    },
  },
  menu: {
    accueil: "Accueil",
    services: "Services",
    methode: "Comment on travaille",
    faq: "FAQ",
    candidater: "Candidater",
  },
  // Noms courts, pour la barre du bas sur téléphone
  menuCourt: {
    accueil: "Accueil",
    services: "Services",
    methode: "Étapes",
    faq: "FAQ",
    candidater: "Candidater",
  },
  interface: {
    ensuite: "Ensuite",
    choisirLangue: "Choisir la langue",
    pages: "Pages du site",
    allerAuContenu: "Aller au contenu",
    menuPrincipal: "Menu principal",
    notePied: "On répond nous-mêmes. Pas de robot, pas de standard.",
    contact: "Contact",
    surInstagram: "sur Instagram",
    leReste: "Le reste",
    mentions: "Mentions légales",
    confidentialite: "Confidentialité",
    bas: "Réservé aux personnes majeures",
  },
  fin: {
    surtitre: "Et maintenant",
    titre: <>On en <em>parle</em> ?</>,
    texte: "Tu remplis le formulaire, on te recontacte par appel ou par message, comme tu préfères. Si ça ne colle pas, on te le dit franchement.",
    bouton: "Candidater",
  },
  simulateur: {
    question: "Tes abonnés dépensent",
    toi: "Il te reste",
    nous: "Notre part",
    plateforme: "La plateforme",
    precision: "Un exemple de calcul, pas une promesse de revenus.",
  },
  accueil: {
    surtitre: "Gestion de créatrices",
    titre: <>Tu crées.<br /><em>On gère</em> le reste.</>,
    intro: "On s'occupe de ton compte OnlyFans, de tes réseaux et de tes messages. Toi, tu fais le contenu, et tu gardes la main sur tout.",
    bouton: "Candidater",
    petit: "Quelques minutes. On répond à tout le monde.",
    partage: {
      titre: "Qui fait quoi",
      toi: "Toi",
      nous: "Nous",
      taches: [
        { texte: "Tourner tes photos et vidéos", qui: "toi" },
        { texte: "Écrire les légendes", qui: "nous" },
        { texte: "Publier au bon moment", qui: "nous" },
        { texte: "Fixer tes limites", qui: "toi" },
        { texte: "Régler les prix et les promos", qui: "nous" },
        { texte: "Répondre aux abonnés", qui: "nous" },
        { texte: "Valider avant publication", qui: "toi" },
        { texte: "Suivre ce qui marche", qui: "nous" },
      ],
    },
    essentiel: {
      titre: "Le contrat, en clair",
      faits: [
        { valeur: "40 %", texte: "notre part, sur ce que tu touches après la plateforme" },
        { valeur: "0 €", texte: "à payer avant de commencer" },
        { valeur: "3 mois", texte: "renouvelables, le premier sert de test" },
        { valeur: "1 mail", texte: "suffit pour arrêter, sans préavis" },
      ],
    },
    argent: {
      titre: <>Tu gagnes, <em>on gagne</em>.</>,
      texte: "Bouge le curseur pour voir comment se partage ce que tes abonnés dépensent.",
      lien: "La commission en détail",
    },
    metiers: {
      surtitre: "Ce qu'on prend en charge",
      titre: <>Trois métiers,<br />une seule équipe.</>,
      liste: [
        {
          id: "compte",
          titre: "Le compte",
          texte: "Prix, abonnements, contenus payants, calendrier de publication. On s'en occupe chaque semaine et tu vois tout.",
        },
        {
          id: "reseaux",
          titre: "Les réseaux",
          texte: "Instagram, TikTok, X, Reddit. On prépare les idées, les légendes et le planning. Tu valides avant que ça parte.",
        },
        {
          id: "messages",
          titre: "Les messages",
          texte: "Une personne formée répond à tes abonnés selon tes règles. C'est souvent là que se joue la plus grosse partie des revenus.",
        },
      ],
      lien: "Le détail, service par service",
    },
    pourQui: {
      surtitre: "Pour qui",
      note: "Si tu te reconnais dans au moins un des cas, on devrait se parler.",
      titre: <>Pour les créatrices qui veulent <em>déléguer</em>.</>,
      paragraphes: [
        "Tu as déjà un compte et tu passes plus de temps à répondre aux messages qu'à créer. Ou tu veux te lancer, mais sans t'improviser community manager, comptable et service client en même temps.",
        "On ne cherche pas forcément les plus gros comptes. On cherche des créatrices régulières, qui savent ce qu'elles veulent montrer et ce qu'elles ne veulent pas.",
        "Il faut avoir 18 ans ou plus. On vérifie ton identité avant toute signature, sans exception.",
      ],
    },
    compte: {
      surtitre: "Ce qu'on ne fera jamais",
      titre: <>Ton compte reste <em>à toi</em>.</>,
      paragraphes: [
        "Le compte est à ton nom et l'argent arrive sur ton compte bancaire, pas sur le nôtre. On te facture notre commission ensuite.",
        "On ne publie rien que tu n'as pas validé, on ne montre pas ton visage si tu ne veux pas, et on ne garde pas tes contenus si tu pars.",
      ],
      lien: "Comment on travaille, étape par étape",
    },
  },
  services: {
    surtitre: "Services",
    titre: <>Ce qu'on fait,<br /><em>concrètement</em>.</>,
    intro: "Pas de formule magique. Voilà ce qui se passe chaque semaine quand tu bosses avec nous, et ce qu'on attend de toi en retour.",
    ceQueTuFais: "Ce que tu fais",
    ceQuonFait: "Ce qu'on fait",
    liste: [
      {
        id: "compte",
        numero: "01",
        titre: "Gestion du compte",
        intro: "On fait tourner ton compte comme une petite boutique : ce qui est en vitrine, ce qui est payant, à quel prix, et quand.",
        toi: "Tu produis le contenu selon un planning qu'on fixe ensemble, et tu le déposes dans un dossier partagé.",
        nous: "On publie, on règle les prix et les promos, on prépare les envois groupés et on regarde chaque semaine ce qui marche ou pas.",
        note: "Un point écrit chaque lundi, lisible en deux minutes.",
      },
      {
        id: "reseaux",
        numero: "02",
        titre: "Stratégie réseaux sociaux",
        intro: "Les réseaux servent à faire venir du monde, sans te faire bannir. Chaque plateforme a ses règles, on les connaît et on les respecte.",
        toi: "Tu tournes les vidéos et les photos à partir d'une liste d'idées qu'on t'envoie. Tu gardes le dernier mot.",
        nous: "On écrit les légendes, on choisit les horaires, on suit les tendances et on gère la publication si tu nous donnes l'accès.",
        note: "Si une idée ne te ressemble pas, tu dis non. Point.",
      },
      {
        id: "messages",
        numero: "03",
        titre: "Chatting",
        intro: "Une personne de l'équipe répond à tes abonnés en ton nom. Avant de commencer, on écrit ensemble un guide : ton ton, tes limites, ce que tu vends et ce que tu ne vends pas.",
        toi: "Tu remplis ce guide au départ, puis tu le mets à jour quand tu veux. Tu peux relire les conversations à tout moment.",
        nous: "On répond tous les jours, on propose tes contenus au bon moment et on te signale tout message bizarre ou insistant.",
        note: "Personne ne sort de ton guide. Si ça arrive, tu nous le dis et on corrige le jour même.",
      },
    ],
    outils: {
      surtitre: "Et les outils ?",
      titre: <>Tout est <em>visible</em> de ton côté.</>,
      paragraphes: [
        "Tu gardes tes accès. Tu peux te connecter quand tu veux, voir les messages, les ventes et les publications. On ne change jamais ton mot de passe sans te prévenir.",
        "Pour échanger au quotidien, on utilise Instagram ou WhatsApp, comme tu préfères. Tes fichiers sont dans un dossier partagé auquel seules les personnes qui bossent sur ton compte ont accès.",
      ],
    },
  },
  methode: {
    surtitre: "Comment on travaille",
    titre: <>Du premier échange<br />au <em>premier mois</em>.</>,
    intro: "Tu sais à chaque étape ce qui se passe, ce que ça te coûte et comment arrêter si ça ne te va pas.",
    etapesTitre: "Les étapes",
    duree: "Durée :",
    etapes: [
      {
        numero: "01",
        titre: "Le premier échange",
        paragraphes: [
          "Un appel vidéo ou vocal, caméra coupée si tu préfères, ou simplement par message : l'appel n'est pas obligatoire. Tu nous racontes où tu en es, on t'explique comment on bosse. Tu ne t'engages à rien.",
        ],
        duree: "comme tu veux",
      },
      {
        numero: "02",
        titre: "L'audit du compte",
        paragraphes: [
          "Si tu as déjà un compte, on regarde tes chiffres, tes prix et tes réseaux. On te renvoie un document simple : ce qui marche, ce qu'on changerait, ce qu'on peut raisonnablement viser.",
          "Pas de promesse chiffrée. On te dira aussi si on pense ne pas pouvoir t'aider.",
        ],
        duree: "48 heures",
      },
      {
        numero: "03",
        titre: "Le contrat",
        paragraphes: [
          "On t'envoie le contrat avant de signer, tu prends le temps de le lire, de le faire relire et de poser tes questions. La commission, la durée et la résiliation sont écrites noir sur blanc.",
          "On vérifie ton identité et ton âge à cette étape.",
        ],
        duree: "le temps qu'il te faut",
      },
      {
        numero: "04",
        titre: "L'onboarding",
        paragraphes: [
          "On remplit ensemble ton guide : ce que tu montres, ce que tu ne montres jamais, ton ton, tes horaires, les pays à bloquer si tu veux éviter d'être reconnue. On met en place les accès et le dossier partagé.",
        ],
        duree: "2 à 3 jours",
      },
      {
        numero: "05",
        titre: "Le premier mois",
        paragraphes: [
          "On démarre les publications et les messages. Point chaque semaine pendant ce mois-là, parce que c'est là qu'on ajuste le plus. À la fin, bilan honnête : on continue, on change des choses, ou on s'arrête.",
        ],
        duree: "4 semaines",
      },
    ],
    commission: {
      surtitre: "La commission",
      note: "La question que tout le monde se pose. Autant y répondre clairement.",
      titre: <>On gagne de l'argent <em>quand tu en gagnes</em>.</>,
      intro: <>On prend <strong>40 %</strong> de ce que tu touches réellement, c'est-à-dire après la part que garde la plateforme (20 % sur OnlyFans). Pas de frais d'entrée, pas d'abonnement à nous payer.</>,
      suite: [
        "L'argent arrive sur ton compte bancaire. On t'envoie une facture au début de chaque mois avec le détail du calcul, et tu peux vérifier chaque ligne dans ton tableau de bord.",
        "Le pourcentage est le même pour tout le monde au même niveau de service. Si on te propose autre chose, c'est écrit dans le contrat.",
      ],
    },
    confidentialite: {
      surtitre: "La confidentialité",
      titre: "Ton vrai nom ne circule pas.",
      paragraphes: [
        "Seules les personnes qui travaillent sur ton compte connaissent ton identité. Elles signent un engagement de confidentialité. Ton vrai nom et tes infos perso ne sont jamais partagés. Pour la promotion de l'agence, on peut utiliser ton pseudo et des photos que tu as approuvées : c'est écrit noir sur blanc dans le contrat.",
        "Si tu veux rester anonyme, on t'aide à le rester : pas de visage, pas de tatouages reconnaissables, blocage de certains pays, pseudo différent de tes autres comptes.",
        "Si tu pars, on supprime tes contenus et tes documents de nos dossiers, et on te le confirme par écrit.",
      ],
    },
  },
  faq: {
    surtitre: "FAQ",
    titre: <>Les questions<br />qu'on nous <em>pose vraiment</em>.</>,
    intro: "Si la tienne n'y est pas, écris-nous. On répond nous-mêmes.",
    groupes: [
      { titre: "Le contrat", questions: [0, 1, 2] },
      { titre: "L'argent", questions: [5, 7] },
      { titre: "Ta vie privée et ton compte", questions: [3, 4, 6] },
    ],
    questions: [
      {
        question: "Est-ce que je dois signer un contrat ?",
        reponse: "Oui, toujours. C'est ce qui te protège : la commission, la durée, ce qu'on fait et comment arrêter y sont écrits. Tu le reçois avant de signer et tu peux le faire relire par qui tu veux.",
      },
      {
        question: "Je m'engage pour combien de temps ?",
        reponse: "Le contrat dure 3 mois, renouvelable. On te propose d'abord le premier mois comme période test : à la fin, on fait le bilan ensemble et chacune des deux parties peut décider d'arrêter.",
      },
      {
        question: "Comment j'arrête si ça ne me convient plus ?",
        reponse: "Tu nous envoies un message écrit (par mail). Tu n'as aucun préavis à respecter : ce message suffit. On te rend tous tes accès, on change les mots de passe avec toi et on supprime tes fichiers chez nous. Pas de pénalité cachée. Si c'est nous qui arrêtons, on continue de gérer ton compte pendant 30 jours pour te laisser le temps de t'organiser.",
      },
      {
        question: "Je peux rester anonyme ?",
        reponse: "Oui. Beaucoup de créatrices ne montrent jamais leur visage. On adapte la stratégie : cadrages, pseudo, blocage de pays ou de régions, réseaux séparés de ta vie perso. Ton vrai nom n'est jamais utilisé : pour notre propre promotion, on se sert seulement de ton pseudo et de photos que tu as approuvées.",
      },
      {
        question: "Qui a accès à mon compte ?",
        reponse: "Toi d'abord, toujours. Ensuite uniquement les personnes de l'équipe qui bossent dessus, et tu sais qui elles sont. Tu peux couper un accès à tout moment.",
      },
      {
        question: "Comment je suis payée ?",
        reponse: "Directement par la plateforme, sur ton compte bancaire, comme aujourd'hui. On ne touche jamais ton argent. On t'envoie une facture pour notre commission chaque mois.",
      },
      {
        question: "Quelqu'un répond à mes abonnés à ma place ?",
        reponse: "Si tu le veux, oui, en suivant le guide qu'on écrit avec toi. Tu peux aussi garder les messages pour toi et ne nous confier que le reste. Tu peux relire toutes les conversations.",
      },
      {
        question: "Je dois payer quelque chose avant de commencer ?",
        reponse: "Non. On est payés uniquement sur ce que tu gagnes. Si quelqu'un te demande de l'argent avant de commencer, méfie-toi, chez nous comme ailleurs.",
      },
    ],
  },
  candidater: {
    surtitre: "Candidater",
    titre: <>Parle-nous<br />de <em>toi</em>.</>,
    intro: "Quelques questions, quelques minutes. On lit chaque réponse et on te recontacte, même si c'est pour dire non.",
    age: "Tu dois avoir 18 ans ou plus pour candidater.",
    donnees: <>Tes réponses servent uniquement à étudier ta candidature. <Lien vers="legal" ancre="confidentialite">Ce qu'on en fait</Lien>.</>,
    ecrire: <>Tu préfères écrire ? <LienInstagram>Instagram</LienInstagram> ou <LienEmail>mail</LienEmail>.</>,
    suite: {
      titre: "Et après ?",
      etapes: [
        "On lit ta candidature.",
        "On te recontacte par appel ou par message, comme tu préfères.",
        "Tu décides. Tu n'es engagée à rien avant le contrat.",
      ],
    },
    titreFormulaire: "Formulaire de candidature",
    bientot: <><strong>Le formulaire arrive bientôt.</strong></>,
    enAttendant: <>En attendant, écris-nous à <LienEmail /> ou sur Instagram (<LienInstagram />).</>,
    sansJs: "Active JavaScript pour afficher le formulaire, ou écris-nous par mail.",
  },
  legal: {
    surtitre: "Le légal",
    titre: <>Mentions légales<br />&amp; <em>confidentialité</em>.</>,
    intro: "La version courte et lisible. Si quelque chose n'est pas clair, écris-nous.",
    miseAJour: "Mis à jour le 1er décembre 2026",
    blocs: [
      {
        titre: "Mentions légales",
        paragraphes: [],
        parties: [
          {
            titre: "Qui édite ce site",
            paragraphes: [
              <>Éditeur : {config.nom}<br />Contact : <LienEmail /><br />Responsable de la publication : {config.nom}</>,
            ],
          },
          {
            titre: "Qui héberge ce site",
            paragraphes: [
              "GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.",
            ],
          },
          {
            titre: "Contenu",
            paragraphes: [
              "Les textes et la mise en page de ce site nous appartiennent. Ce site ne contient aucun contenu pour adultes. Nos services s'adressent uniquement à des personnes majeures.",
            ],
          },
        ],
      },
      {
        id: "confidentialite",
        titre: "Politique de confidentialité",
        paragraphes: [
          "On applique le RGPD (règlement européen sur la protection des données) et la loi applicable en matière de protection des données. En clair :",
        ],
        parties: [
          {
            titre: "Ce qu'on collecte",
            paragraphes: [
              "Uniquement ce que tu nous donnes dans le formulaire de candidature ou par message : ton prénom ou pseudo, tes moyens de contact, les liens vers tes comptes et tes réponses aux questions. Ce site n'utilise ni cookies publicitaires ni outil de mesure d'audience. Il retient seulement ta langue dans ton navigateur, pour ne pas te la redemander.",
            ],
          },
          {
            titre: "Pourquoi",
            paragraphes: [
              "Pour étudier ta candidature et te recontacter. C'est ta demande qui nous y autorise (mesures précontractuelles). On ne vend rien, on ne partage rien à des fins commerciales.",
            ],
          },
          {
            titre: "Combien de temps",
            paragraphes: [
              "Si on ne travaille pas ensemble, on supprime ta candidature au bout de 3 mois. Si on travaille ensemble, tes données sont gardées le temps du contrat, puis le temps imposé par la loi pour la comptabilité.",
            ],
          },
          {
            titre: "Qui d'autre les voit",
            paragraphes: [
              "Le formulaire est géré par Google Forms (Google), qui stocke les réponses pour nous. Les polices de caractères du site sont chargées depuis Google Fonts, ce qui transmet ton adresse IP à Google. Ce site est hébergé par GitHub. Ces prestataires ont leur propre politique de confidentialité.",
            ],
          },
          {
            titre: "Tes droits",
            paragraphes: [
              <>Tu peux à tout moment demander à voir tes données, les corriger, les supprimer, en limiter l'usage ou les récupérer. Il suffit d'écrire à <LienEmail />. On répond sous un mois maximum.</>,
              "Si tu penses qu'on ne respecte pas tes droits, tu peux déposer une plainte auprès de l'autorité de protection des données compétente.",
            ],
          },
        ],
      },
    ],
  },
}
