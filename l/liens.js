(function () {
  var id = document.body.getAttribute("data-creator");
  var params = new URLSearchParams(location.search);
  var src = (params.get("src") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30);

  function avecSource(url) {
    if (!src || !/^https?:\/\//.test(url)) return url;
    try {
      var u = new URL(url);
      u.searchParams.set("src", src);
      return u.toString();
    } catch (e) { return url; }
  }

  function afficher(c) {
    document.querySelector(".nom").textContent = c.nom || "";
    document.querySelector(".bio").textContent = c.bio || "";
    if (c.couleur) document.documentElement.style.setProperty("--accent", c.couleur);
    if (c.photo) {
      var img = document.querySelector(".photo");
      img.src = c.photo;
      img.alt = c.nom || "";
      img.hidden = false;
    }
    var ul = document.querySelector(".liens");
    (c.liens || []).forEach(function (l) {
      // Lien différent selon la source, si "parSource" est rempli
      var url = (l.parSource && src && l.parSource[src]) || l.url || "";
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.textContent = l.libelle || "Lien";
      if (!url || /^\[.*\]$/.test(url) || url.indexOf("[") !== -1) {
        a.className = "off";
        a.setAttribute("aria-disabled", "true");
      } else {
        a.href = avecSource(url);
        a.rel = "noopener";
      }
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  fetch("creators.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (data[id]) afficher(data[id]);
      else document.querySelector(".nom").textContent = "Page introuvable";
    })
    .catch(function () {
      document.querySelector(".nom").textContent = "Réessaie dans un instant";
    });
})();
