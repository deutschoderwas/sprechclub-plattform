// ---------- GRAMMATIK-BLÖCKE (Julia 01.12.: Regel klar + visuell → Übung zur Regel → SOFORT sprechen, Schritt für Schritt) ----------
if(T.bloecke){
  const gChip=(t,c)=>`<span class="g-chip ${c||''}">${t}</span>`;
  const gSatz=(arr)=>`<div class="g-satz">${arr.map(x=>Array.isArray(x)?gChip(x[0],x[1]):`<span class="g-txt">${x}</span>`).join(' ')}</div>`;
  const gBau=(b)=>`<div class="g-bau">
      <div class="g-zwei"><div class="g-lab">Zwei Sätze</div><div class="g-alt">${b.s1}</div><div class="g-alt">${b.s2}</div></div>
      <div class="g-pfeil">→</div>
      <div class="g-eins"><div class="g-lab">Ein Satz</div>${gSatz(b.neu)}</div></div>`;
  const gTab=(t)=>`<table class="g-tab"><thead><tr>${t.kopf.map(k=>`<th>${k}</th>`).join('')}</tr></thead><tbody>${t.zeilen.map((z,ri)=>`<tr>${z.map((c,ci)=>`<td class="${(t.hl||[]).some(h=>h[0]===ri&&h[1]===ci)?'hl':''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const legende=`<div class="g-leg">${gChip('Nomen','nomen')}${gChip('der / die / das …','pron')}${gChip('Verb am Ende','verb')}</div>`;

  // Start: zwei Sätze → einer
  if(T.start){ SL.push(()=>{const s=T.start; return `<div class="slide">
    <span class="kicker">Was fällt euch auf?</span>
    <div class="s-h">${s.frage}</div>
    <div class="g-start">${foto(s.bild,T.emoji)}<div>${gBau(s)}${legende}
      ${sg('Lest beide Versionen laut. Was ist anders? Dann tippt „Auflösung“.')}
      <button class="ghost" onclick="this.nextElementSibling.classList.add('show');this.remove()">Auflösung</button>
      <div class="feedback info">${s.aufloesung}</div></div></div></div>`;}); }

  // Wofür?
  if(T.wozu){ SL.push(()=>`<div class="slide">
    <span class="kicker">Wofür brauche ich das?</span>
    <div class="s-h">${T.wozu.titel}</div>
    <div class="g-wozu">${T.wozu.karten.map(k=>`<div class="g-wk">${foto(k.bild,'')}<b>${k.t}</b><div class="g-bsp">${k.bsp}</div></div>`).join('')}</div></div>`);
    anw('wozu'); }

  // Blöcke: Regel → Übung → Sprechen
  T.bloecke.forEach((b,bi)=>{
    SL.push(()=>`<div class="slide g-regel">
      <span class="kicker">Regel ${bi+1} von ${T.bloecke.length}</span>
      <div class="s-h">${b.titel}</div>
      <p class="s-sub">${b.kurz}</p>
      ${b.bau?gBau(b.bau)+legende:''}
      ${b.tabelle?gTab(b.tabelle):''}
      ${b.beispiele?`<div class="g-bsps">${b.beispiele.map(x=>gSatz(x)).join('')}</div>`:''}
      ${b.merk?`<div class="dow-hand g-merk">${b.merk}</div>`:''}</div>`);
    SL.push(()=>`<div class="slide">
      <span class="kicker">Üben · Regel ${bi+1}</span>
      <div class="s-h">${b.uebung.titel}</div>
      ${sg(b.uebung.hinweis||'Lest den Satz laut. Entscheidet zusammen – dann tippt.')}
      <div class="g-ueb">${b.uebung.items.map((it,ii)=>`<div class="g-item" id="g${bi}_${ii}">
        <div class="g-q">${it.s.replace('___','<span class="g-luecke">___</span>')}</div>
        <div class="g-opts">${it.o.map((o,oi)=>`<button class="opt" onclick="gPruef(${bi},${ii},${oi},this)">${o}</button>`).join('')}</div>
        <div class="g-warum"></div></div>`).join('')}</div></div>`);
    SL.push(()=>`<div class="slide anw">
      <span class="kicker">Jetzt ihr! · Fragt euch gegenseitig</span>
      <div class="s-h">${b.sprechen.titel}</div>
      <p class="s-sub">A fragt B, B fragt C, C fragt A. Antwortet mit einem ganzen Satz – und fragt einmal nach: „Wieso?“</p>
      <div class="g-sprech">${b.sprechen.fragen.map((f,fi)=>`<div class="g-sk"><span class="nr">${fi+1}</span><div><div class="g-f">${f.f}</div><div class="g-a">Antwort: <i>${f.a}</i></div></div></div>`).join('')}</div></div>`);
  });

  // Spiel: Wer oder was ist das?
  if(T.spiel){ SL.push(()=>{const s=T.spiel; return `<div class="slide">
    <span class="kicker">Spiel · Alles zusammen</span>
    <div class="s-h">${s.titel}</div>
    ${sg(s.regel)}
    <div class="g-kat">${s.kategorien.map(k=>`<span>${k}</span>`).join('')}</div>
    <div class="g-sprech">${s.starter.map((x,i)=>`<div class="g-sk"><span class="nr">${i+1}</span><div class="g-f">${x}</div></div>`).join('')}</div>
    <div class="g-bsp" style="margin-top:12px"><b>Beispiel:</b> ${s.beispiel}</div>
    <button class="done-btn" onclick="winPts(10,this)">Erraten! +10 Punkte</button></div>`;}); }
}
