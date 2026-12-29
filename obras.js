// obras.js - v2.79: frases de las obras nuevas y terminadas. Lo usan la web (cdsn-web) y puede usarlo el periódico (cdsn-papel):
//   <script src="https://ortemedder.github.io/cdsn-web/obras.js"></script>
// Las frases: # obra, @ sistema, & quien firma la licencia. En OB_INI, g valen para todas; o, orbitales; p, planetarias.
(()=>{
const ESTADO_MAYOR=[];   // nombres de los miembros del Estado Mayor que firman, p. ej. ["CMDR UNO","CMDR DOS"]; vacío = firma «el Estado Mayor»
const OB_INI={g:["Tras conseguir las licencias necesarias, firmadas por &, comienza la construcción de # en @.","Tras el pago de las tasas pertinentes a **Brewer Corporation**, comienza la construcción de # en @.","Pagadas las tasas a **Brewer Corporation** y con la licencia firmada por &, arrancan las obras de # en @.","& firma la licencia: luz verde a # en @. Se buscan pilotos con bodega grande.","Firmados los planos y sellados los permisos, arrancan las obras de # en @.","Llegan a @ los primeros cargueros con material: empieza a levantarse #.","Colocada la primera piedra de # en @. El café de la caseta de obra ya está hecho."],
 o:["Las primeras vigas de # ya flotan en la órbita de @. Se ruega no aparcar debajo.","Con la licencia orbital firmada por &, los remolcadores empiezan a ensamblar # en @."],
 p:["Terminado el estudio del terreno, las excavadoras entran en @ para construir #.","Allanado el suelo y vallado el solar, comienzan los trabajos de # en @."]};
const OB_FIN=["Tras la revisión del equipo de arquitectos e ingenieros, se autoriza la apertura de # en @.","Superada la última inspección, # abre sus puertas en @.","Los ingenieros firman el final de obra: # ya está en servicio en @.","Retirados los andamios y cortada la cinta, queda inaugurada # en @.","Probadas las luces, el aire y las alarmas, los técnicos dan el visto bueno a # en @.","Revisada la pista y encendidas las balizas, se autoriza la apertura de # en @."];
const OB_DIA=["Día de grúas: con las licencias en regla, comienzan % en ~","El registro de obras no da abasto: licencias concedidas para % en ~","Se agotan los cascos amarillos: arrancan % en ~","Pagadas las tasas a **Brewer Corporation**, empiezan % en ~"];
const hash=t=>{let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;return h};
const dia=t=>new Date(t*1000).toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"});
// noticias = D.noticias de faccion.json (la más nueva al final). Devuelve Map: "hora|texto original" -> {fin, sis, obra, fac, frase} o {repe: clave de la terminada que ya salió}
// La frase y la firma salen del nombre de la obra y del sistema: con los mismos datos, siempre las mismas. Los nombres van entre ** **.
window.obrasFrases=noticias=>{const M=new Map(),FI={},D={},F=[];
  for(const n of [...noticias].filter(n=>n[2]=="obras").sort((a,b)=>a[0]-b[0])){const t=String(n[1]).replace(/\*\*/g,""),K=n[0]+"|"+n[1];
    const f=t.match(/^🎉\s*(.+?): terminada la obra (.+?)(?: · ahora es de (.+))?$/),i=t.match(/^🏗️?\s*(.+?): nueva obra (.+?)(?: \((orbital|planetaria)\))?$/),m=f||i;if(!m)continue;
    const k=m[1]+"|"+m[2],a=FI[k];if(a&&n[0]-a.t<2*86400){M.set(K,{repe:a.K});continue}   // ya salió como terminada: ni se repite ni vuelve a empezar
    if(f){const x={fin:true,sis:m[1],obra:m[2],fac:m[3]||""};M.set(K,x);FI[k]={t:n[0],K};F.push(x)}
    else{const x={fin:false,sis:m[1],obra:m[2],tipo:m[3]||""},d=D[dia(n[0])]=D[dia(n[0])]||{};M.set(K,x);(d[m[1]]=d[m[1]]||[]).push(x)}}
  let ult="";
  const pon=(L,x)=>{let i=hash(x.obra+x.sis)%L.length;if(L[i]==ult)i=(i+1)%L.length;ult=L[i];   // nunca la misma dos veces seguidas
    const v={"#":`**${x.obra}**`,"@":`**${x.sis}**`,"&":ESTADO_MAYOR.length?`**${ESTADO_MAYOR[hash(x.sis+"|"+x.obra)%ESTADO_MAYOR.length]}**, del Estado Mayor,`:"el Estado Mayor"};
    const t=ult.replace(/[#@&]/g,c=>v[c]).replace(/,,/g,",");x.frase=t.charAt(0).toUpperCase()+t.slice(1)};
  for(const x of F){pon(OB_FIN,x);if(x.fac)x.frase+=` La gestiona **${x.fac}**.`}
  for(const d of Object.values(D))for(const L of Object.values(d).sort((a,b)=>b.length-a.length))for(const x of L)pon(x.tipo?[...OB_INI[x.tipo=="planetaria"?"p":"o"],...OB_INI.g]:OB_INI.g,x);
  return M};
// titular de un día con obras en varios sistemas
window.obrasDia=(t,obras,sistemas)=>OB_DIA[Math.floor(t/86400)%OB_DIA.length].replace("%",`**${obras} obras nuevas**`).replace("~",sistemas+" sistemas");
window.OBRAS_ESTADO_MAYOR=ESTADO_MAYOR;
})();
