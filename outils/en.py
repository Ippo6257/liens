from blocs import *

CODE = "en"
DIR = "en/"
ROOT = "../"
SLUGS = {"accueil": "index.html", "services": "services.html", "methode": "how-we-work.html",
         "faq": "faq.html", "candidater": "apply.html", "legal": "legal.html"}
ANCRES = {"privacy": "privacy", "commission": "commission"}
NAV = {"accueil": "Home", "services": "Services", "methode": "How we work",
       "faq": "FAQ", "candidater": "Apply"}
UI = {
    "skip": "Skip to content", "menu": "Menu", "fermer": "Close", "nav": "Main menu",
    "note_pied": "We answer ourselves. No bots, no call centre.",
    "contact": "Contact", "sur_insta": "on Instagram", "reste": "The rest",
    "mentions": "Legal notice", "confidentialite": "Privacy",
    "bas": "Adults only",
}

RACCOURCIS = [("services", "What we do", "Account, socials, messages"), ("methode", "How we work", "The steps and the commission"), ("faq", "FAQ", "Contract, payments, anonymity"), ("candidater", "Apply", "A few minutes")]

FIN = '''
<section class="fin">
  <div class="wrap reveal">
    <p class="kicker">So, what now</p>
    <h2>Shall we <em>talk</em>?</h2>
    <p class="lead">Fill in the form and we'll get back to you by call or by message, whichever you prefer. If it's not a fit, we'll tell you straight.</p>
    <p><a class="btn" href="@@candidater@@">Apply</a></p>
  </div>
</section>
'''

ACCUEIL = hero("Creator management", "You create.<br><em>We handle</em> the rest.",
  "We take care of your OnlyFans account, your socials and your messages. You make the content, and you stay in control of everything.",
  '''
    <div class="actions">
      <a class="btn" href="@@candidater@@">Apply</a>
      <span class="petit">Takes a few minutes. We reply to everyone.</span>
    </div>''') + '''
<section class="section">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="kicker">01 / What we take on</p>
      <h2>Three jobs,<br>one team.</h2>
    </div>''' + rows_list([
  row_simple("A", "Your account", "Pricing, subscriptions, paid content, posting schedule. We handle it every week and you see everything."),
  row_simple("B", "Your socials", "Instagram, TikTok, X, Reddit. We prepare the ideas, captions and schedule. You approve before anything goes out."),
  row_simple("C", "Your messages", "A trained team member replies to your fans, following your rules. That's often where most of the income comes from."),
]) + '''
    <p class="reveal" style="margin-top:2rem"><a class="btn btn-ghost" href="@@services@@">Service by service, in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal">
      <p class="kicker">02 / Who it's for</p>
      <p class="note">If any of this sounds like you, we should talk.</p>
    </div>
    <div class="prose reveal">
      <h2>For creators who want to <em>hand things off</em>.</h2>
      <p>You already have an account and you spend more time answering messages than creating. Or you want to start, without becoming a social media manager, an accountant and a support desk all at once.</p>
      <p>We're not necessarily looking for the biggest accounts. We're looking for consistent creators who know what they want to show and what they don't.</p>
      <p>You must be 18 or older. We verify your identity before anything is signed, no exceptions.</p>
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
      <p class="kicker">03 / Who you'll talk to</p>
      <p class="pull">“I'd rather manage a few accounts, and do it well.”</p>
      <p class="todo" style="display:inline-block;margin-top:.8rem">[À REMPLIR : phrase d'exemple, remplace-la par la tienne]</p>
      <p style="margin-top:1.5rem"><span class="todo">[À REMPLIR]</span> Two or three sentences about you: your first name, how long you've done this, why you started the agency. Not a CV, just what a creator wants to know before calling you.</p>
      <p class="note">Creator reviews will go here, once they agree to have them published.</p>
    </div>
  </div>
</section>

<section class="section sombre">
  <div class="wrap cols cols-inv">
    <div class="reveal">
      <p class="kicker">04 / What we'll never do</p>
      <h2>Your account stays <em>yours</em>.</h2>
    </div>
    <div class="prose reveal">
      <p>The account is in your name and the money lands in your bank account, not ours. We invoice our commission afterwards.</p>
      <p>We never post anything you haven't approved, we don't show your face if you don't want to, and we don't keep your content if you leave.</p>
      <p><a href="@@methode@@">How we work, step by step</a></p>
    </div>
  </div>
</section>
''' + FIN

T, N = "What you do", "What we do"
SERVICES = hero("02 / Services", "What we do,<br><em>in practice</em>.",
  "No magic formula. Here's what happens every week when you work with us, and what we expect from you in return.") + '''
<section class="section">
  <div class="wrap">''' + rows_list([
  service("01", "Account management",
    "We run your account like a small shop: what's in the window, what's paid, at what price, and when.",
    "You produce content on a schedule we set together, and drop it in a shared folder.",
    "We post, set prices and promos, prepare mass messages and check every week what works and what doesn't.",
    "A written update every Monday, two minutes to read.", T, N),
  service("02", "Social media strategy",
    "Socials bring people in, without getting you banned. Each platform has its rules, we know them and stick to them.",
    "You shoot videos and photos from a list of ideas we send you. You always have the final say.",
    "We write captions, pick posting times, follow trends and handle posting if you give us access.",
    "If an idea doesn't feel like you, you say no. Simple.", T, N),
  service("03", "Chatting",
    "A team member replies to your fans on your behalf. Before we start, we write a guide together: your tone, your limits, what you sell and what you don't.",
    "You fill in that guide at the start, then update it whenever you like. You can read the conversations at any time.",
    "We reply every day, offer your content at the right moment and flag any weird or pushy messages.",
    "Nobody goes outside your guide. If it happens, tell us and we fix it the same day.", T, N),
]) + '''
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal"><p class="kicker">What about tools?</p></div>
    <div class="prose reveal">
      <h2>Everything is <em>visible</em> on your side.</h2>
      <p>You keep your logins. You can sign in whenever you want and see messages, sales and posts. We never change your password without telling you.</p>
      <p>For day-to-day chat we use ''' + todo("[À REMPLIR : Telegram, WhatsApp…]") + '''. Your files sit in a shared folder that only the people working on your account can open.</p>
    </div>
  </div>
</section>
''' + FIN

D = "Time"
METHODE = hero("03 / How we work", "From the first chat<br>to the <em>first month</em>.",
  "At every step you know what's happening, what it costs you and how to stop if it's not working for you.") + '''
<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="kicker">The steps</p></div>''' + rows_list([
  etape("01", "The first chat", "<p>A video or voice call, camera off if you prefer, or simply by message: the call isn't required. You tell us where you're at, we explain how we work. No commitment.</p>", "your choice", D),
  etape("02", "Account audit", "<p>If you already have an account, we look at your numbers, prices and socials. We send back a simple document: what works, what we'd change, what's realistic to aim for.</p><p>No promised figures. We'll also tell you if we don't think we can help.</p>", todo("[À REMPLIR]"), D),
  etape("03", "The contract", "<p>We send you the contract before you sign, so you can read it, have someone check it and ask questions. Commission, length and how to end it are all in writing.</p><p>We verify your identity and age at this stage.</p>", "as long as you need", D),
  etape("04", "Onboarding", "<p>We fill in your guide together: what you show, what you never show, your tone, your hours, which countries to block if you don't want to be recognised. We set up access and the shared folder.</p>", todo("[À REMPLIR]"), D),
  etape("05", "The first month", "<p>We start posting and messaging. Weekly check-ins during that month, because that's when we adjust the most. At the end, an honest review: we carry on, change things, or stop.</p>", "4 weeks", D),
]) + '''
  </div>
</section>

<section class="section sombre" id="@@#commission@@">
  <div class="wrap cols">
    <div class="reveal">
      <p class="kicker">The commission</p>
      <p class="note">The question everyone asks. Might as well answer it clearly.</p>
    </div>
    <div class="prose reveal">
      <h2>We make money <em>when you do</em>.</h2>
      <p>We take <span class="todo">[À REMPLIR] %</span> of what you actually receive, meaning after the platform's cut (20% on OnlyFans). No joining fee, no subscription to pay us. <span class="todo">[À VALIDER]</span></p>
      <div class="calcul">
        Your fans spend ............. €100<br>
        The platform keeps ........... €20<br>
        You receive .................. €80<br>
        Our share ......... €80 × <b>[À REMPLIR] %</b>
      </div>
      <p style="margin-top:1.2rem">The money goes into your bank account. We send you an invoice at the start of each month showing the calculation, and you can check every line in your dashboard.</p>
      <p>The percentage is the same for everyone at the same level of service. If we offer you something different, it's in the contract.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal"><p class="kicker">Confidentiality</p></div>
    <div class="prose reveal">
      <h2>Your real name stays private.</h2>
      <p>Only the people working on your account know who you are. They sign a confidentiality agreement. We never talk about you to other creators, and we never feature you on this site without your written consent.</p>
      <p>If you want to stay anonymous, we help you do it: no face, no recognisable tattoos, blocked countries, a username unrelated to your other accounts.</p>
      <p>If you leave, we delete your content and documents from our folders and confirm it in writing.</p>
    </div>
  </div>
</section>
''' + FIN

FAQ = hero("04 / FAQ", "The questions<br>we <em>actually get</em>.",
  "If yours isn't here, message us. We answer ourselves.") + '''
<section class="section">
  <div class="wrap faq">
''' + faq([
 ("Do I have to sign a contract?",
  "Yes, always. That's what protects you: commission, length, what we do and how to stop are all written down. You get it before signing and can have anyone you like look it over."),
 ("How long am I committed for?",
  "The contract runs for " + todo("[À REMPLIR]") + ". The first month works as a trial: at the end we review it together and either side can decide to stop."),
 ("How do I stop if it's not working for me?",
  "Send us a written message (by email). The notice period is " + todo("[À REMPLIR]") + ". During that time we hand back all your access, change passwords with you and delete your files on our side. No hidden penalties."),
 ("Can I stay anonymous?",
  "Yes. Lots of creators never show their face. We adapt the strategy: framing, username, blocking countries or regions, socials kept apart from your personal life. This site never mentions a creator without written consent."),
 ("Who has access to my account?",
  "You, first and always. Then only the team members working on it, and you know who they are. You can cut anyone's access at any time."),
 ("How do I get paid?",
  "Directly by the platform, into your bank account, same as now. We never touch your money. We invoice our commission every month."),
 ("Will someone reply to my fans for me?",
  "If you want, yes, following the guide we write with you. You can also keep the messages yourself and hand us everything else. You can read every conversation."),
 ("Do I pay anything before we start?",
  "No. We only get paid on what you earn. If anyone asks you for money upfront, be careful, with us or anywhere else. " + todo("[À VALIDER]")),
]) + '''
  </div>
</section>
''' + FIN

CANDIDATER = hero("05 / Apply", "Tell us<br>about <em>you</em>.",
  "A few questions, a few minutes. We read every answer and get back to you, even if it's a no.") + '''
<section class="section">
  <div class="wrap cols">
    <div class="reveal">
      <p class="note">You must be 18 or older to apply.</p>
      <p style="margin-top:1.5rem;font-size:.92rem;color:var(--gris)">Your answers are only used to review your application. <a href="@@legal@@#@@#privacy@@">What we do with them</a>.</p>
      <p style="font-size:.92rem;color:var(--gris)">Rather write? <a href="#" data-lien="instagram">Instagram</a> or <a href="#" data-lien="email">email</a>.</p>
    </div>
    <div class="form-zone reveal" id="tally" data-titre="Application form">
      <div class="form-fallback" hidden>
        <p><strong>The form is coming soon.</strong></p>
        <p>In the meantime, email us at <a href="#" data-lien="email" data-c="email">[EMAIL]</a> or message us on Instagram (<a href="#" data-lien="instagram" data-c="instagram">[INSTAGRAM]</a>).</p>
      </div>
      <noscript><p class="form-fallback">Turn on JavaScript to see the form, or email us.</p></noscript>
    </div>
  </div>
</section>
'''

LEGAL = hero("The legal bit", "Legal notice<br>&amp; <em>privacy</em>.",
  "The short, readable version. If anything's unclear, message us.") + '''
<section class="section">
  <div class="wrap cols">
    <div><p class="note">Last updated <span class="todo">[À REMPLIR : date]</span></p></div>
    <div class="prose legal">
      <h2>Legal notice</h2>
      <h3>Who publishes this site</h3>
      <p><span data-c="nom">[NOM_AGENCE]</span>, <span class="todo">[À REMPLIR : forme juridique, ex. SRL ou personne physique]</span><br>
      Company number: <span class="todo">[À REMPLIR]</span><br>
      VAT number: <span class="todo">[À REMPLIR]</span><br>
      Address: <span class="todo">[À REMPLIR]</span><br>
      Contact: <a href="#" data-lien="email" data-c="email">[EMAIL]</a><br>
      Publication manager: <span class="todo">[À REMPLIR]</span></p>
      <h3>Who hosts this site</h3>
      <p>GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.</p>
      <h3>Content</h3>
      <p>The text and design of this site belong to us. This site contains no adult content. Our services are for adults only.</p>

      <h2 id="@@#privacy@@">Privacy policy</h2>
      <p>We follow the GDPR (the EU data protection regulation) and the applicable data protection law. In plain terms:</p>
      <h3>What we collect</h3>
      <p>Only what you give us in the application form or by message: your first name or username, how to reach you, links to your accounts and your answers. This site uses no advertising cookies and no analytics. It only remembers your language in your browser, so it doesn't ask again. <span class="todo">[À VALIDER si tu ajoutes un outil de stats]</span></p>
      <h3>Why</h3>
      <p>To review your application and get back to you. Your request is what allows us to do this (pre-contractual steps). We don't sell anything or share anything for marketing.</p>
      <h3>How long</h3>
      <p>If we don't work together, we delete your application after <span class="todo">[À REMPLIR : ex. 6 mois]</span>. If we do, your data is kept for the length of the contract, then for as long as accounting law requires.</p>
      <h3>Who else sees it</h3>
      <p>The form runs on Google Forms (Google), which stores answers for us. The site's fonts load from Google Fonts, which sends your IP address to Google. The site is hosted by GitHub. Each provider has its own privacy policy.</p>
      <h3>Your rights</h3>
      <p>You can ask at any time to see, correct, delete, restrict or get a copy of your data. Just email <a href="#" data-lien="email" data-c="email">[EMAIL]</a>. We reply within one month at most.</p>
      <p>If you think we're not respecting your rights, you can file a complaint with the relevant data protection authority.</p>
      <p class="note">If this translation and the French version differ, the French version applies.</p>
    </div>
  </div>
</section>
'''

PAGES = {
  "accueil": ("[NOM_AGENCE] · Creator account management", "We handle your account, your socials and your messages so you can focus on your content.", ACCUEIL),
  "services": ("Services · [NOM_AGENCE]", "Account management, social media strategy and chatting. What we actually do, week after week.", SERVICES),
  "methode": ("How we work · [NOM_AGENCE]", "The steps, from the first chat to the first month. The commission explained plainly, and how we protect your privacy.", METHODE),
  "faq": ("FAQ · [NOM_AGENCE]", "Contract, length, cancelling, anonymity, account access, payments: the real questions, clear answers.", FAQ),
  "candidater": ("Apply · [NOM_AGENCE]", "Fill in the form and we'll get back to you by call or by message, no strings attached.", CANDIDATER),
  "legal": ("Legal notice and privacy · [NOM_AGENCE]", "Legal notice and privacy policy, the simple version.", LEGAL),
}
