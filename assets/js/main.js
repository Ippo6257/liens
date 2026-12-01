(function () {
  var C = window.CONFIG || {};
  document.documentElement.classList.add("js");

  var estVide = function (v) { return !v || /^\[.*\]$/.test(v); };

  // Nom de l'agence dans le titre de l'onglet
  if (C.nom) document.title = document.title.replace("[NOM_AGENCE]", C.nom);


  // Choix de la langue : écran à la première visite, puis on retient le choix
  var langue = document.documentElement.lang;
  var versions = {};
  versions[langue] = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".langues a[hreflang]").forEach(function (a) {
    versions[a.getAttribute("hreflang")] = a.getAttribute("href");
    a.addEventListener("click", function () { memoriser(a.getAttribute("hreflang")); });
  });
  function memoriser(l) { try { localStorage.setItem("langue", l); } catch (e) {} }
  function lire() { try { return localStorage.getItem("langue"); } catch (e) { return null; } }
  var choix = lire();
  var estAccueilFr = langue === "fr" && /(^|\/)(index\.html)?$/.test(location.pathname);

  if (choix && choix !== langue && versions[choix] && estAccueilFr) {
    location.replace(versions[choix]);
    return;
  }
  if (!choix && document.querySelector(".langues")) {
    var noms = { fr: "Français", en: "English", es: "Español" };
    var ecran = document.createElement("div");
    ecran.className = "choix-langue";
    ecran.setAttribute("role", "dialog");
    ecran.setAttribute("aria-modal", "true");
    ecran.setAttribute("aria-labelledby", "choix-titre");
    var logo = document.querySelector(".site-header .logo img");
    var icone = logo ? logo.getAttribute("src").replace("logo-texte", "logo-icone") : "";
    var html = '<div class="choix-boite">' + (icone ? '<img class="choix-logo" src="' + icone + '" alt="' + (C.nom || "") + '">' : "") +
      '<p class="choix-titre" id="choix-titre">Choisis ta langue<br><em>Choose your language</em><br>Elige tu idioma</p><div class="choix-boutons">';
    ["fr", "en", "es"].forEach(function (l) {
      html += '<a class="btn' + (l === langue ? "" : " btn-ghost") + '" href="' + versions[l] + '" data-l="' + l + '">' + noms[l] + "</a>";
    });
    ecran.innerHTML = html + "</div></div>";
    ecran.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        memoriser(a.getAttribute("data-l"));
        if (a.getAttribute("data-l") === langue) { e.preventDefault(); ecran.remove(); document.body.style.overflow = ""; }
      });
    });
    document.body.appendChild(ecran);
    document.body.style.overflow = "hidden";
    ecran.querySelector("a").focus();
  }

  // Textes : <span data-c="nom"></span>
  document.querySelectorAll("[data-c]").forEach(function (el) {
    var v = C[el.getAttribute("data-c")];
    if (v) el.textContent = el.getAttribute("data-c") === "instagram" ? "@" + v.replace(/^@/, "") : v;
  });

  // Liens : <a data-lien="email"> / <a data-lien="instagram">
  document.querySelectorAll("[data-lien]").forEach(function (el) {
    var cle = el.getAttribute("data-lien");
    var v = C[cle];
    if (estVide(v)) return;
    if (cle === "email") el.href = "mailto:" + v;
    if (cle === "instagram") el.href = "https://www.instagram.com/" + v.replace(/^@/, "") + "/";
  });

  // Formulaire de candidature (Google Forms ou Tally)
  var zone = document.getElementById("tally");
  var tally = C["formulaire_" + document.documentElement.lang] || C.formulaire;
  if (zone) {
    if (estVide(tally)) {
      zone.querySelector(".form-fallback").hidden = false;
    } else {
      var f = document.createElement("iframe");
      var sep = tally.indexOf("?") === -1 ? "?" : "&";
      f.src = tally + sep + (tally.indexOf("docs.google.com") !== -1 ? "embedded=true" : "transparentBackground=1&hideTitle=1");
      f.title = zone.getAttribute("data-titre") || "";
      f.loading = "lazy";
      if (tally.indexOf("docs.google.com") !== -1) f.style.minHeight = "1500px"; // formulaire long : pas de défilement dans le cadre
      zone.innerHTML = "";
      zone.appendChild(f);
    }
  }

  // Menu mobile
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", ouvert);
      btn.textContent = ouvert ? btn.getAttribute("data-fermer") : btn.getAttribute("data-ouvrir");
    });
  }

  // Année du footer
  document.querySelectorAll("[data-annee]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Bouton fixe : on le cache quand un autre bouton « Candidater » est à l'écran
  var fixe = document.querySelector(".cta-fixe");
  if (fixe && "IntersectionObserver" in window) {
    var visibles = new Set();
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target); });
      fixe.classList.toggle("cache", visibles.size > 0);
    });
    document.querySelectorAll('main a.btn[href="' + fixe.getAttribute("href") + '"]').forEach(function (b) { obs.observe(b); });
  }

  // Téléphone : services et étapes repliables (on touche un titre pour l'ouvrir)
  document.querySelectorAll(".rows").forEach(function (liste) {
    if (!liste.querySelector(".row > div.detail")) return;
    liste.classList.add("pliables");
    liste.querySelectorAll(".row").forEach(function (row, n) {
      var titre = row.querySelector(".side h3");
      if (!titre) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "row-titre";
      b.setAttribute("aria-expanded", "false");
      b.innerHTML = '<span class="row-num">' + (row.querySelector(".row-num") || {}).textContent + "</span><h3>" + titre.textContent + "</h3>";
      b.addEventListener("click", function () {
        var ouvert = row.classList.toggle("ouvert");
        b.setAttribute("aria-expanded", ouvert);
      });
      row.insertBefore(b, row.firstChild);
    });
  });

  // Apparition douce au scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
