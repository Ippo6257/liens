# Petits morceaux de HTML réutilisés par les trois langues.

def rows_list(items):
    return '\n    <ol class="rows">' + "".join(items) + '\n    </ol>'

def row_simple(lettre, titre, texte):
    return f'''
      <li class="row reveal"><span class="row-num">{lettre}</span><div class="side"><h3>{titre}</h3></div><p class="detail">{texte}</p></li>'''

def service(lettre, titre, intro, toi, nous, note, lbl_toi, lbl_nous):
    n = f'<p class="note">{note}</p>' if note else ""
    return f'''
      <li class="row reveal">
        <span class="row-num">{lettre}</span>
        <div class="side"><h3>{titre}</h3>{n}</div>
        <div class="detail">
          <p>{intro}</p>
          <div class="duo">
            <div><strong>{lbl_toi}</strong>{toi}</div>
            <div><strong>{lbl_nous}</strong>{nous}</div>
          </div>
        </div>
      </li>'''

def etape(n, titre, texte, duree, lbl_duree):
    return f'''
      <li class="row reveal">
        <span class="row-num">{n}</span>
        <div class="side"><h3>{titre}</h3><p class="kicker" style="margin-top:.6rem">{lbl_duree} : {duree}</p></div>
        <div class="detail">{texte}</div>
      </li>'''

def faq(qr):
    return "\n".join(
        f'    <details class="reveal"><summary><span class="num">{i+1:02d}</span><span>{q}</span></summary><div class="rep"><p>{r}</p></div></details>'
        for i, (q, r) in enumerate(qr))

def hero(kicker, h1, lead, extra=""):
    return f'''
<section class="hero">
  <div class="wrap"><div class="inner">
    <p class="kicker">{kicker}</p>
    <h1>{h1}</h1>
    <p class="lead">{lead}</p>{extra}
  </div></div>
</section>
'''

def todo(t):
    return f'<span class="todo">{t}</span>'
