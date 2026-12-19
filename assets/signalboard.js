// Fixed 20-day Fieldwork comparison. Annual values match the bundled demo.
(() => {
  'use strict';
  const decision=document.querySelector('#decision');
  if(!decision) return;
  const find=id=>document.getElementById(id);
  const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  function update(){
    const lift=Number(find('sales-lift').value);
    const keep=decision.querySelector('input[name=elmridge]:checked').value==='yes';
    const net=(sales,renewals)=>Math.round((sales*lift+renewals*25)*80/10000)-20*650;
    const reminders=net(140400,171600-(keep?0:16800));
    const texts=net(149400,164400);
    const diff=reminders-texts;
    const max=Math.max(reminders,texts);
    find('lift-value').textContent=lift+' pp';
    find('sales-lift').setAttribute('aria-valuetext',lift+' percentage points');
    find('reminders').textContent=usd.format(reminders);
    find('texts').textContent=usd.format(texts);
    find('reminders-bar').style.width=reminders*100/max+'%';
    find('texts-bar').style.width=texts*100/max+'%';
    const result=diff===0?'Both plans tie at '+usd.format(reminders)+'.':
      (diff>0?'Invoice reminders lead by ':'Arrival texts lead by ')+usd.format(Math.abs(diff))+'.';
    find('result').textContent=result+' '+(keep?
      (diff===0?'One more point of sales lift favors arrival texts.':'The model includes a $3,360 benefit from the Elmridge renewal.'):
      'Removing the assumed benefit from Elmridge reduces the reminders plan by $3,360.');
  }
  decision.addEventListener('input',update);
  find('restart').addEventListener('click',()=>{
    find('sales-lift').value=15;
    decision.querySelector('[value="yes"]').checked=true;
    update();
  });
  update();
  decision.hidden=false;
})();
