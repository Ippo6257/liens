from blocs import *

CODE = "fr"
DIR = ""
ROOT = ""
SLUGS = {"accueil": "index.html", "services": "services.html", "methode": "methode.html",
         "faq": "faq.html", "candidater": "candidater.html", "legal": "mentions-legales.html"}
ANCRES = {"privacy": "confidentialite", "commission": "commission"}
NAV = {"accueil": "Accueil", "services": "Services", "methode": "Comment on travaille",
       "faq": "FAQ", "candidater": "Candidater"}
UI = {
    "skip": "Aller au contenu", "menu": "Menu", "fermer": "Fermer", "nav": "Menu principal",
    "note_pied": "On répond nous-mêmes. Pas de robot, pas de standard.",
    "contact": "Contact", "sur_insta": "sur Instagram", "reste": "Le reste",
    "mentions": "Mentions légales", "confidentialite": "Confidentialité",
    "bas": "Réservé aux personnes majeures",
}

RACCOURCIS = [("services", "Ce qu'on fait", "Compte, réseaux, messages"), ("methode", "Comment on travaille", "Les étapes et la commission"), ("faq", "Questions fréquentes", "Contrat, paiements, anonymat"), ("candidater", "Candidater", "Quelques minutes")]

FIN = '''
<section class="fin">
  <div class="wrap reveal">
    <p class="kicker">Et maintenant</p>
    <h2>On en <em>parle</em> ?</h2>
    <p class="lead">Tu remplis le formulaire, on te recontacte par appel ou par message, comme tu préfères. Si ça ne colle pas, on te le dit franchement.</p>
    <p><a class="btn" href="@@candidater@@">Candidater</a></p>
  </div>
</section>
'''

ACCUEIL = hero("Gestion de créatrices", "Tu crées.<br><em>On gère</em> le reste.",
  "On s'occupe de ton compte OnlyFans, de tes réseaux et de tes messages. Toi, tu fais le contenu, et tu gardes la main sur tout.",
  '''
    <div class="actions">
      <a class="btn" href="@@candidater@@">Candidater</a>
      <span class="petit">Quelques minutes. On répond à tout le monde.</span>
    </div>''') + '''
<section class="section">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="kicker">01 / Ce qu'on prend en charge</p>
      <h2>Trois métiers,<br>une seule équipe.</h2>
    </div>''' + rows_list([
  row_simple("A", "Le compte", "Prix, abonnements, contenus payants, calendrier de publication. On s'en occupe chaque semaine et tu vois tout."),
  row_simple("B", "Les réseaux", "Instagram, TikTok, X, Reddit. On prépare les idées, les légendes et le planning. Tu valides avant que ça parte."),
  row_simple("C", "Les messages", "Une personne formée répond à tes abonnés selon tes règles. C'est souvent là que se joue la plus grosse partie des revenus."),
]) + '''
    <p class="reveal" style="margin-top:2rem"><a class="btn btn-ghost" href="@@services@@">Le détail, service par service</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal">
      <p class="kicker">02 / Pour qui</p>
      <p class="note">Si tu te reconnais dans au moins un des cas, on devrait se parler.</p>
    </div>
    <div class="prose reveal">
      <h2>Pour les créatrices qui veulent <em>déléguer</em>.</h2>
      <p>Tu as déjà un compte et tu passes plus de temps à répondre aux messages qu'à créer. Ou tu veux te lancer, mais sans t'improviser community manager, comptable et service client en même temps.</p>
      <p>On ne cherche pas forcément les plus gros comptes. On cherche des créatrices régulières, qui savent ce qu'elles veulent montrer et ce qu'elles ne veulent pas.</p>
      <p>Il faut avoir 18 ans ou plus. On vérifie ton identité avant toute signature, sans exception.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap moi">
    <figure class="reveal">
      <img src="@@root@@assets/img/manager.webp" alt="[À REMPLIR : prénom du manager]" width="800" height="1000" loading="lazy" decoding="async">
      <figcaption>[À REMPLIR : ta photo, en WebP, 800 × 1000 px]</figcaption>
    </figure>
    <div class="prose reveal">
      <p class="kicker">03 / Qui te répond</p>
      <p class="pull">« Je préfère gérer peu de comptes, et bien. »</p>
      <p class="todo" style="display:inline-block;margin-top:.8rem">[À REMPLIR : phrase d'exemple, remplace-la par la tienne]</p>
      <p style="margin-top:1.5rem"><span class="todo">[À REMPLIR]</span> Deux ou trois phrases sur toi : ton prénom, depuis quand tu fais ce métier, pourquoi tu as monté l'agence. Pas de CV, juste ce qu'une créatrice a envie de savoir avant de t'appeler.</p>
      <p class="note">Les avis de créatrices viendront ici, quand on aura leur accord pour les publier.</p>
    </div>
  </div>
</section>

<section class="section sombre">
  <div class="wrap cols cols-inv">
    <div class="reveal">
      <p class="kicker">04 / Ce qu'on ne fera jamais</p>
      <h2>Ton compte reste <em>à toi</em>.</h2>
    </div>
    <div class="prose reveal">
      <p>Le compte est à ton nom et l'argent arrive sur ton compte bancaire, pas sur le nôtre. On te facture notre commission ensuite.</p>
      <p>On ne publie rien que tu n'as pas validé, on ne montre pas ton visage si tu ne veux pas, et on ne garde pas tes contenus si tu pars.</p>
      <p><a href="@@methode@@">Comment on travaille, étape par étape</a></p>
    </div>
  </div>
</section>
''' + FIN

T, N = "Ce que tu fais", "Ce qu'on fait"
SERVICES = hero("02 / Services", "Ce qu'on fait,<br><em>concrètement</em>.",
  "Pas de formule magique. Voilà ce qui se passe chaque semaine quand tu bosses avec nous, et ce qu'on attend de toi en retour.") + '''
<section class="section">
  <div class="wrap">''' + rows_list([
  service("01", "Gestion du compte",
    "On fait tourner ton compte comme une petite boutique : ce qui est en vitrine, ce qui est payant, à quel prix, et quand.",
    "Tu produis le contenu selon un planning qu'on fixe ensemble, et tu le déposes dans un dossier partagé.",
    "On publie, on règle les prix et les promos, on prépare les envois groupés et on regarde chaque semaine ce qui marche ou pas.",
    "Un point écrit chaque lundi, lisible en deux minutes.", T, N),
  service("02", "Stratégie réseaux sociaux",
    "Les réseaux servent à faire venir du monde, sans te faire bannir. Chaque plateforme a ses règles, on les connaît et on les respecte.",
    "Tu tournes les vidéos et les photos à partir d'une liste d'idées qu'on t'envoie. Tu gardes le dernier mot.",
    "On écrit les légendes, on choisit les horaires, on suit les tendances et on gère la publication si tu nous donnes l'accès.",
    "Si une idée ne te ressemble pas, tu dis non. Point.", T, N),
  service("03", "Chatting",
    "Une personne de l'équipe répond à tes abonnés en ton nom. Avant de commencer, on écrit ensemble un guide : ton ton, tes limites, ce que tu vends et ce que tu ne vends pas.",
    "Tu remplis ce guide au départ, puis tu le mets à jour quand tu veux. Tu peux relire les conversations à tout moment.",
    "On répond tous les jours, on propose tes contenus au bon moment et on te signale tout message bizarre ou insistant.",
    "Personne ne sort de ton guide. Si ça arrive, tu nous le dis et on corrige le jour même.", T, N),
]) + '''
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal"><p class="kicker">Et les outils ?</p></div>
    <div class="prose reveal">
      <h2>Tout est <em>visible</em> de ton côté.</h2>
      <p>Tu gardes tes accès. Tu peux te connecter quand tu veux, voir les messages, les ventes et les publications. On ne change jamais ton mot de passe sans te prévenir.</p>
      <p>Pour échanger au quotidien, on utilise ''' + todo("[À REMPLIR : Telegram, WhatsApp…]") + '''. Tes fichiers sont dans un dossier partagé auquel seules les personnes qui bossent sur ton compte ont accès.</p>
    </div>
  </div>
</section>
''' + FIN

D = "Durée"
METHODE = hero("03 / Comment on travaille", "Du premier échange<br>au <em>premier mois</em>.",
  "Tu sais à chaque étape ce qui se passe, ce que ça te coûte et comment arrêter si ça ne te va pas.") + '''
<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="kicker">Les étapes</p></div>''' + rows_list([
  etape("01", "Le premier échange", "<p>Un appel vidéo ou vocal, caméra coupée si tu préfères, ou simplement par message : l'appel n'est pas obligatoire. Tu nous racontes où tu en es, on t'explique comment on bosse. Tu ne t'engages à rien.</p>", "comme tu veux", D),
  etape("02", "L'audit du compte", "<p>Si tu as déjà un compte, on regarde tes chiffres, tes prix et tes réseaux. On te renvoie un document simple : ce qui marche, ce qu'on changerait, ce qu'on peut raisonnablement viser.</p><p>Pas de promesse chiffrée. On te dira aussi si on pense ne pas pouvoir t'aider.</p>", todo("[À REMPLIR]"), D),
  etape("03", "Le contrat", "<p>On t'envoie le contrat avant de signer, tu prends le temps de le lire, de le faire relire et de poser tes questions. La commission, la durée et la résiliation sont écrites noir sur blanc.</p><p>On vérifie ton identité et ton âge à cette étape.</p>", "le temps qu'il te faut", D),
  etape("04", "L'onboarding", "<p>On remplit ensemble ton guide : ce que tu montres, ce que tu ne montres jamais, ton ton, tes horaires, les pays à bloquer si tu veux éviter d'être reconnue. On met en place les accès et le dossier partagé.</p>", todo("[À REMPLIR]"), D),
  etape("05", "Le premier mois", "<p>On démarre les publications et les messages. Point chaque semaine pendant ce mois-là, parce que c'est là qu'on ajuste le plus. À la fin, bilan honnête : on continue, on change des choses, ou on s'arrête.</p>", "4 semaines", D),
]) + '''
  </div>
</section>

<section class="section sombre" id="@@#commission@@">
  <div class="wrap cols">
    <div class="reveal">
      <p class="kicker">La commission</p>
      <p class="note">La question que tout le monde se pose. Autant y répondre clairement.</p>
    </div>
    <div class="prose reveal">
      <h2>On gagne de l'argent <em>quand tu en gagnes</em>.</h2>
      <p>On prend <span class="todo">[À REMPLIR] %</span> de ce que tu touches réellement, c'est-à-dire après la part que garde la plateforme (20 % sur OnlyFans). Pas de frais d'entrée, pas d'abonnement à nous payer. <span class="todo">[À VALIDER]</span></p>
      <div class="calcul">
        Tes abonnés dépensent ........ 100 €<br>
        La plateforme garde ........... 20 €<br>
        Tu touches .................... 80 €<br>
        Notre part .......... 80 € × <b>[À REMPLIR] %</b>
      </div>
      <p style="margin-top:1.2rem">L'argent arrive sur ton compte bancaire. On t'envoie une facture au début de chaque mois avec le détail du calcul, et tu peux vérifier chaque ligne dans ton tableau de bord.</p>
      <p>Le pourcentage est le même pour tout le monde au même niveau de service. Si on te propose autre chose, c'est écrit dans le contrat.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal"><p class="kicker">La confidentialité</p></div>
    <div class="prose reveal">
      <h2>Ton vrai nom ne circule pas.</h2>
      <p>Seules les personnes qui travaillent sur ton compte connaissent ton identité. Elles signent un engagement de confidentialité. On ne parle jamais de toi à d'autres créatrices, et on ne t'affiche pas sur ce site sans ton accord écrit.</p>
      <p>Si tu veux rester anonyme, on t'aide à le rester : pas de visage, pas de tatouages reconnaissables, blocage de certains pays, pseudo différent de tes autres comptes.</p>
      <p>Si tu pars, on supprime tes contenus et tes documents de nos dossiers, et on te le confirme par écrit.</p>
    </div>
  </div>
</section>
''' + FIN

FAQ = hero("04 / FAQ", "Les questions<br>qu'on nous <em>pose vraiment</em>.",
  "Si la tienne n'y est pas, écris-nous. On répond nous-mêmes.") + '''
<section class="section">
  <div class="wrap faq">
''' + faq([
 ("Est-ce que je dois signer un contrat ?",
  "Oui, toujours. C'est ce qui te protège : la commission, la durée, ce qu'on fait et comment arrêter y sont écrits. Tu le reçois avant de signer et tu peux le faire relire par qui tu veux."),
 ("Je m'engage pour combien de temps ?",
  "Le contrat dure " + todo("[À REMPLIR]") + ". On te propose d'abord le premier mois comme période test : à la fin, on fait le bilan ensemble et chacune des deux parties peut décider d'arrêter."),
 ("Comment j'arrête si ça ne me convient plus ?",
  "Tu nous envoies un message écrit (par mail). Le préavis est de " + todo("[À REMPLIR]") + ". Pendant ce temps on te rend tous tes accès, on change les mots de passe avec toi et on supprime tes fichiers chez nous. Pas de pénalité cachée."),
 ("Je peux rester anonyme ?",
  "Oui. Beaucoup de créatrices ne montrent jamais leur visage. On adapte la stratégie : cadrages, pseudo, blocage de pays ou de régions, réseaux séparés de ta vie perso. Ce site ne mentionne aucune créatrice sans accord écrit."),
 ("Qui a accès à mon compte ?",
  "Toi d'abord, toujours. Ensuite uniquement les personnes de l'équipe qui bossent dessus, et tu sais qui elles sont. Tu peux couper un accès à tout moment."),
 ("Comment je suis payée ?",
  "Directement par la plateforme, sur ton compte bancaire, comme aujourd'hui. On ne touche jamais ton argent. On t'envoie une facture pour notre commission chaque mois."),
 ("Quelqu'un répond à mes abonnés à ma place ?",
  "Si tu le veux, oui, en suivant le guide qu'on écrit avec toi. Tu peux aussi garder les messages pour toi et ne nous confier que le reste. Tu peux relire toutes les conversations."),
 ("Je dois payer quelque chose avant de commencer ?",
  "Non. On est payés uniquement sur ce que tu gagnes. Si quelqu'un te demande de l'argent avant de commencer, méfie-toi, chez nous comme ailleurs. " + todo("[À VALIDER]")),
]) + '''
  </div>
</section>
''' + FIN

CANDIDATER = hero("05 / Candidater", "Parle-nous<br>de <em>toi</em>.",
  "Quelques questions, quelques minutes. On lit chaque réponse et on te recontacte, même si c'est pour dire non.") + '''
<section class="section">
  <div class="wrap cols">
    <div class="reveal">
      <p class="note">Tu dois avoir 18 ans ou plus pour candidater.</p>
      <p style="margin-top:1.5rem;font-size:.92rem;color:var(--gris)">Tes réponses servent uniquement à étudier ta candidature. <a href="@@legal@@#@@#privacy@@">Ce qu'on en fait</a>.</p>
      <p style="font-size:.92rem;color:var(--gris)">Tu préfères écrire ? <a href="#" data-lien="instagram">Instagram</a> ou <a href="#" data-lien="email">mail</a>.</p>
    </div>
    <div class="form-zone reveal" id="tally" data-titre="Formulaire de candidature">
      <div class="form-fallback" hidden>
        <p><strong>Le formulaire arrive bientôt.</strong></p>
        <p>En attendant, écris-nous à <a href="#" data-lien="email" data-c="email">[EMAIL]</a> ou sur Instagram (<a href="#" data-lien="instagram" data-c="instagram">[INSTAGRAM]</a>).</p>
      </div>
      <noscript><p class="form-fallback">Active JavaScript pour afficher le formulaire, ou écris-nous par mail.</p></noscript>
    </div>
  </div>
</section>
'''

LEGAL = hero("Le légal", "Mentions légales<br>&amp; <em>confidentialité</em>.",
  "La version courte et lisible. Si quelque chose n'est pas clair, écris-nous.") + '''
<section class="section">
  <div class="wrap cols">
    <div><p class="note">Mis à jour le <span class="todo">[À REMPLIR : date]</span></p></div>
    <div class="prose legal">
      <h2>Mentions légales</h2>
      <h3>Qui édite ce site</h3>
      <p><span data-c="nom">[NOM_AGENCE]</span>, <span class="todo">[À REMPLIR : forme juridique, ex. SRL ou personne physique]</span><br>
      Numéro d'entreprise : <span class="todo">[À REMPLIR]</span><br>
      Numéro de TVA : <span class="todo">[À REMPLIR]</span><br>
      Adresse : <span class="todo">[À REMPLIR]</span><br>
      Contact : <a href="#" data-lien="email" data-c="email">[EMAIL]</a><br>
      Responsable de la publication : <span class="todo">[À REMPLIR]</span></p>
      <h3>Qui héberge ce site</h3>
      <p>GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
      <h3>Contenu</h3>
      <p>Les textes et la mise en page de ce site nous appartiennent. Ce site ne contient aucun contenu pour adultes. Nos services s'adressent uniquement à des personnes majeures.</p>

      <h2 id="@@#privacy@@">Politique de confidentialité</h2>
      <p>On applique le RGPD (règlement européen sur la protection des données) et la loi applicable en matière de protection des données. En clair :</p>
      <h3>Ce qu'on collecte</h3>
      <p>Uniquement ce que tu nous donnes dans le formulaire de candidature ou par message : ton prénom ou pseudo, tes moyens de contact, les liens vers tes comptes et tes réponses aux questions. Ce site n'utilise ni cookies publicitaires ni outil de mesure d'audience. Il retient seulement ta langue dans ton navigateur, pour ne pas te la redemander. <span class="todo">[À VALIDER si tu ajoutes un outil de stats]</span></p>
      <h3>Pourquoi</h3>
      <p>Pour étudier ta candidature et te recontacter. C'est ta demande qui nous y autorise (mesures précontractuelles). On ne vend rien, on ne partage rien à des fins commerciales.</p>
      <h3>Combien de temps</h3>
      <p>Si on ne travaille pas ensemble, on supprime ta candidature au bout de <span class="todo">[À REMPLIR : ex. 6 mois]</span>. Si on travaille ensemble, tes données sont gardées le temps du contrat, puis le temps imposé par la loi pour la comptabilité.</p>
      <h3>Qui d'autre les voit</h3>
      <p>Le formulaire est géré par Google Forms (Google), qui stocke les réponses pour nous. Les polices de caractères du site sont chargées depuis Google Fonts, ce qui transmet ton adresse IP à Google. Ce site est hébergé par GitHub. Ces prestataires ont leur propre politique de confidentialité.</p>
      <h3>Tes droits</h3>
      <p>Tu peux à tout moment demander à voir tes données, les corriger, les supprimer, en limiter l'usage ou les récupérer. Il suffit d'écrire à <a href="#" data-lien="email" data-c="email">[EMAIL]</a>. On répond sous un mois maximum.</p>
      <p>Si tu penses qu'on ne respecte pas tes droits, tu peux déposer une plainte auprès de l'autorité de protection des données compétente.</p>
    </div>
  </div>
</section>
'''

PAGES = {
  "accueil": ("[NOM_AGENCE] · Gestion de comptes de créatrices", "On gère ton compte, tes réseaux et tes messages pour que tu puisses te concentrer sur ton contenu.", ACCUEIL),
  "services": ("Services · [NOM_AGENCE]", "Gestion du compte, stratégie réseaux sociaux et chatting. Ce qu'on fait concrètement, semaine après semaine.", SERVICES),
  "methode": ("Comment on travaille · [NOM_AGENCE]", "Les étapes, du premier échange au premier mois. La commission expliquée sans détour, et comment on protège ta vie privée.", METHODE),
  "faq": ("FAQ · [NOM_AGENCE]", "Contrat, durée, résiliation, anonymat, accès au compte, paiements : les vraies questions, des réponses claires.", FAQ),
  "candidater": ("Candidater · [NOM_AGENCE]", "Remplis le formulaire, on te recontacte par appel ou par message, sans engagement.", CANDIDATER),
  "legal": ("Mentions légales et confidentialité · [NOM_AGENCE]", "Mentions légales et politique de confidentialité, en version simple.", LEGAL),
}
