'use strict';
{
const $=i=>document.getElementById(i), fr=(n,d=0)=>n.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const PDF='Rapport_Activite_Journee_Excellence_Yacolo_2026.pdf';

/* ---- Données ---- */
const SEQ=[
 ['07h30','09h00','Accueil et préparation',"Enregistrement des candidats, installation des invités et des officiels, briefing technique et sécurité.",'invites','Invités installés sous la tribune'],
 ['09h00','09h15','Bénédiction traditionnelle',"Cérémonie conduite par les autorités coutumières."],
 ['09h15','10h10','Ouverture officielle',"Allocutions, présentation du règlement et de la grille d'évaluation.",'promoteur','Une officielle et le promoteur à la tribune'],
 ['10h10','12h15','Épreuve pratique de saignée',"Les candidats passent sur la parcelle devant le jury. En parallèle : projets de développement de Yacolo, présentation des partenaires et visite des officiels sur le site.",'epreuve','Candidats et jury sous les hévéas',1],
 ['12h30','13h15','Délibération du jury',"Pendant ce temps, planteurs et saigneurs échangent lors de « Et si on se parlait ? », puis l'édition 2027 est présentée."],
 ['13h15','14h20','Résultats et remise des prix',"Proclamation du classement, prix aux lauréats, distinction des meilleurs élèves, photo officielle et clôture.",'prix','Remise des prix',1],
 ['14h20','15h30','Collation',"Un moment d'échanges entre tous les participants."]];
/* nom, théorie /11, ouverture /6, saignée /10, note */
const TOP=[['KONAN Abbo Junior',9,6,8,85],['YAO Affouet Anne-Marie',8,6,8,81],['KONAN Yao Joslain',7,6,8,77],["N'GORAN Kouakou Romaric",8,6,6,74],["KOUASSI N'Guettia Mitherant",6,5,8,70]];
const ELEVES=[['CP1','GUEU Mahou Jashon',9.44],['CP2','GOHON Vianney Lucas',9.30],['CE1','AHOUTOU Jaurame',9.24],['CE2',"N'GORAN Amoin Gnamien",8.29],['CM1','GOHON David Manace',9.17],['CM2','SORE Pengd Wende Abdias',7.88]];
const FB=[['2 nov. · Hommage',721],['1er déc. · J-11',1000],['5 déc. · Préparatifs',1500],['6 déc. · Programme',2500],['9 déc. · J-3',1100],['13 déc. · Bilan',328]];
const PH=[['podium','Les cinq meilleurs saigneurs avec les officiels'],['epreuve',"L'épreuve de saignée"],['parcelle',"Jury et candidats sur la parcelle"],['prix','La remise des prix'],['candidate','La seule candidate récompensée'],['eleve1',"L'excellence scolaire à l'honneur"],['eleve2',"Un sac d'école pour une élève"],['autorites','Les autorités à la tribune'],['chefferie','La chefferie de Yacolo'],['officiels','Les invités au premier rang'],['promoteur','Une officielle et le promoteur'],['invites','Les invités et le public']];

/* ---- Contenus ---- */
const mins=h=>{const[a,b]=h.split('h');return a*60+ +b}, dur=(a,b)=>{const m=mins(b)-mins(a),h=m/60|0,r=m%60;return h?h+' h'+(r?' '+String(r).padStart(2,'0'):''):r+' min'};
$('tl').innerHTML=SEQ.map(([a,b,t,d,i,alt,k])=>`<li${k?' class="key"':''}><time>${a}<span>jusqu'à ${b} · ${dur(a,b)}</span></time><div><h3>${t}</h3><p>${d}</p></div>${i?`<img src="img/${i}.jpg" alt="${alt}" loading="lazy">`:''}</li>`).join('');
$('tb5').innerHTML=TOP.map((t,i)=>`<tr><td>${i<3?`<span class="pill">${i?i+1+'e':'1er'}</span>`:i+1+'e'}</td><td>${t[0]}</td><td class="n">${t[1]+t[2]+t[3]}/27</td><td class="n"><b>${t[4]}</b></td></tr>`).join('');
$('tbE').innerHTML=ELEVES.map(e=>`<tr><td><span class="pill">${e[0]}</span></td><td>${e[1]}</td><td class="n"><b>${fr(e[2],2)}</b></td></tr>`).join('');
$('gal').innerHTML=PH.map((p,i)=>`<button type="button" data-i="${i}"><img src="img/${p[0]}.jpg" alt="" loading="lazy"><span>${p[1]}</span></button>`).join('');

/* ---- Graphiques, tracés à la première ouverture de l'onglet ---- */
const C={gold:'#eebf45',green:'#55cf78',blue:'#6cc5e8',orange:'#f2954a',grey:'#7fa08a'}, done={};
const values={id:'values',afterDatasetsDraw(c){const o=c.options.plugins.values;if(!o)return;const x=c.ctx,h=c.options.indexAxis=='y';x.save();x.fillStyle='#eff6ed';x.font="700 14px Montserrat,sans-serif";x.textAlign=h?'left':'center';x.textBaseline=h?'middle':'bottom';c.getDatasetMeta(0).data.forEach((b,i)=>x.fillText(o[i],h?b.x+7:b.x,h?b.y:b.y-5));x.restore()}};
const bar=(id,labels,data,colors,txt,max,h)=>new Chart($(id),{type:'bar',plugins:[values],data:{labels,datasets:[{data,backgroundColor:colors,borderRadius:6,maxBarThickness:h?26:70}]},options:{maintainAspectRatio:false,indexAxis:h?'y':'x',plugins:{legend:{display:false},tooltip:{enabled:false},values:txt},scales:{[h?'x':'y']:{display:false,min:0,max},[h?'y':'x']:{grid:{display:false},border:{display:false},ticks:{autoSkip:false,maxRotation:0}}}}});
const CH={
 synthese(){bar('chMob',['Objectif','Inscrits','En lice'],[30,40,21],[C.grey,C.green,C.gold],['≈ 30','40+','21'],46);
  bar('chFb',FB.map(f=>f[0]),FB.map(f=>f[1]),FB.map(f=>f[1]==2500?C.gold:C.grey),FB.map(f=>fr(f[1])),3700,1)},
 laureats(){const ds=[['Théorie (11)',1,C.gold],['Ouverture (6)',2,C.green],['Saignée (10)',3,C.blue]];
  new Chart($('chPhase'),{type:'bar',data:{labels:TOP.map((t,i)=>(i?i+1+'e':'1er')+' '+t[0].split(' ')[0]),datasets:ds.map(d=>({label:d[0],data:TOP.map(t=>t[d[1]]),backgroundColor:d[2],borderColor:'#132d1e',borderWidth:1,maxBarThickness:28}))},options:{maintainAspectRatio:false,indexAxis:'y',plugins:{legend:{position:'bottom',labels:{boxWidth:14}},tooltip:{callbacks:{label:c=>` ${c.dataset.label} : ${c.raw} points`}}},scales:{x:{stacked:true,max:27,grid:{color:'#24483480'},ticks:{stepSize:9}},y:{stacked:true,grid:{display:false}}}}})},
 eleves(){bar('chEl',ELEVES.map(e=>e[0]),ELEVES.map(e=>e[2]),C.blue,ELEVES.map(e=>fr(e[2],2)),10.8)}
};
if(window.Chart){Chart.defaults.color='#c6dac9';Chart.defaults.font.family="'Segoe UI',system-ui,sans-serif";Chart.defaults.font.size=13.5;Chart.defaults.animation=false}

/* ---- Onglets ---- */
const tabs=[...document.querySelectorAll('.tab')];
function show(id,move){
 if(!tabs.some(t=>t.id=='t-'+id))id='synthese';
 tabs.forEach(t=>{const on=t.id=='t-'+id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;$(t.id.slice(2)).hidden=!on;if(on){const r=t.parentNode;r.scrollTo({left:t.offsetLeft-r.clientWidth/2+t.offsetWidth/2})}});
 if(CH[id]&&!done[id]&&window.Chart){done[id]=1;CH[id]()}
 if(move){const n=document.querySelector('nav');if(n.getBoundingClientRect().top<=0)scrollTo(0,document.querySelector('header').offsetHeight)}
}
tabs.forEach((t,i)=>{
 t.onclick=()=>{const id=t.id.slice(2);show(id,1);try{history.replaceState(null,'','#'+id)}catch(e){}};
 t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=tabs[(i+d+tabs.length)%tabs.length];n.click();n.focus()}}});
addEventListener('hashchange',()=>show(location.hash.slice(1),1));
show(location.hash.slice(1));

/* ---- Photos ---- */
let cur=0;
const pic=i=>{cur=(i+PH.length)%PH.length;$('bi').src='img/'+PH[cur][0]+'.jpg';$('bi').alt=$('bc').textContent=PH[cur][1]};
$('gal').onclick=e=>{const b=e.target.closest('button');if(b){pic(+b.dataset.i);$('box').showModal()}};
$('bp').onclick=()=>pic(cur-1);$('bn').onclick=()=>pic(cur+1);
$('box').onkeydown=e=>{if(e.key=='ArrowLeft')pic(cur-1);if(e.key=='ArrowRight')pic(cur+1)};
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target==d||e.target.closest('[data-close]'))d.close()});

/* ---- Téléchargement : l'invitation LinkedIn s'affiche avant chaque téléchargement ---- */
const go=$('go'),msg=$('msg'),LBL='Télécharger le rapport (PDF, 5 Mo)';
document.querySelectorAll('.dl').forEach(b=>b.onclick=()=>{msg.textContent='';go.className='btn ghost';go.textContent=LBL;$('gate').showModal();$('lk').focus()});
$('lk').onclick=()=>{go.className='btn';msg.textContent='Merci ! Une fois le post liké et commenté, revenez ici pour télécharger.'};
go.onclick=()=>{
 const a=document.createElement('a');a.href=PDF;a.download=PDF;
 document.body.append(a);a.click();a.remove();msg.textContent='Merci ! Le téléchargement du rapport démarre.'};
}
