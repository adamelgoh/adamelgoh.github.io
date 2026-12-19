'use strict';
const $ = s => document.querySelector(s);
const menu = $('.mobile');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  $('#nav').classList.toggle('visible',open);
}
menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',e=>{if(!e.target.closest('.mobile'))toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    toggleMenu(false); menu.focus();
  }
});
if(document.body.classList.contains('home')){
  function mark(){
    let value='home';
    const atBottom=scrollY + innerHeight > document.documentElement.scrollHeight-12;
    if(atBottom || $('#contact').getBoundingClientRect().top<innerHeight*.46) value='contact';
    else if($('#about').getBoundingClientRect().top<innerHeight*.56) value='about';
    if($('#nav [aria-current]')?.dataset.section!==value){
      $('#nav [aria-current]')?.removeAttribute('aria-current');
      $('#nav [data-section="'+value+'"]').setAttribute('aria-current',value==='home'?'page':'location');
    }
  }
  window.addEventListener('scroll',mark,{passive:true});mark();
}
const copy=$('.copy');
let timer;
if(copy) copy.addEventListener('click',async()=>{
  const email=$('.address');
  clearTimeout(timer);
  try{
    await navigator.clipboard.writeText(email.textContent);
    copy.classList.add('done');copy.querySelector('span').textContent='Copied';
  }catch{
    const r=document.createRange();r.selectNodeContents(email);
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
    copy.querySelector('span').textContent='Email selected';
  }
  timer=setTimeout(()=>{copy.classList.remove('done');copy.querySelector('span').textContent=''},2200);
});

// This illustration uses Lakeview Electric's 13 weekly balances without the contract.
// Its assumptions mirror the full Cashline sample, which supports custom input.
if($('#experiment')){
  const base=[68000,74000,71000,79000,72000,62000,58000,65000,51000,69000,82000,76000,87000];
  const money=v=>(v<0?'−':'')+'$'+Math.abs(v).toLocaleString('en-US');
  const slider=$('#deposit');
  const reserve=25000;
  const balances=(pct,due)=>base.map((amount,i)=>{
    const w=i+1;
    const received=w<2?0:w<due?pct*1000:100000;
    const costs=w<2?0:36000+Math.min(w-1,4)*9000;
    return amount+received-costs;
  });
  function recalc(){
    const due=Number($('[name=payment]:checked').value),pct=Number(slider.value);
    const cash=balances(pct,due),low=Math.min(...cash),week=cash.indexOf(low)+1,cushion=low-reserve;
    $('#percent').textContent=pct+'%';
    $('#low').textContent=money(low);
    $('#ending').textContent=money(cash[12]);
    $('#gap').textContent=(cushion>0?'+':'')+money(cushion);
    $('#gap').className=cushion<0?'short':'covered';
    const min=Array.from({length:101},(_,i)=>i).find(d=>Math.min(...balances(d,due))>=reserve);
    $('#insight').textContent='Cash reaches its low in week '+week+'. '+(cushion<0?'A deposit of '+min+'% closes the '+money(-cushion)+' gap.':cushion===0?'The '+min+'% minimum leaves no cushion above reserve.':'The business stays at least '+money(cushion)+' above reserve.');
    const W=Math.max(235,$('#plot').clientWidth), H=W<480?205:252;
    const x=i=>46+(W-63)*i/12,y=v=>13+(150000-v)/200000*(H-46);
    const grid=[-50000,0,50000,100000,150000].map(v=>'<path d="M46 '+y(v)+'H'+(W-17)+'" stroke="#dce3e7"/><text x="37" y="'+(y(v)+4)+'" text-anchor="end">'+(v<0?'−':'')+'$'+Math.abs(v/1000)+(v?'k':'')+'</text>').join('');
    const marks=cash.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="'+(i===week-1?5:3)+'" fill="'+(i===week-1 && cushion<0?'#bf4c27':'#007c70')+'" stroke="#fff" stroke-width="1.3"><title>W'+(i+1)+' · '+money(v)+'</title></circle>'+((i%2===0||W>510)?'<text x="'+x(i)+'" y="'+(H-8)+'" text-anchor="middle">W'+(i+1)+'</text>':'')).join('');
    $('#plot').innerHTML='<svg aria-hidden="true" width="100%" height="'+H+'" viewBox="0 0 '+W+' '+H+'" fill="#52616c" font-size="11">'+grid+'<path d="M46 '+y(reserve)+'H'+(W-17)+'" stroke="#c26834" stroke-dasharray="5 4" stroke-width="1.6"/><polyline points="'+cash.map((v,i)=>x(i)+','+y(v)).join(' ')+'" fill="none" stroke="#007c70" stroke-linejoin="round" stroke-width="3"/>'+marks+'</svg>';
    $('#plot').setAttribute('role','img');
    $('#plot').setAttribute('aria-label','Weekly closing cash. '+cash.map((v,i)=>'Week '+(i+1)+' '+money(v)).join(', '));
  }
  $('#experiment').hidden=false;
  $('#experiment').addEventListener('input',recalc);
  $('#restart').addEventListener('click',()=>{slider.value='20';$('[name=payment][value="8"]').checked=true;recalc()});
  window.addEventListener('resize',recalc);
  recalc();
}
