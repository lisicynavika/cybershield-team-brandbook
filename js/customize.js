/* Участник 2: палитры, шрифты, переключение размера предпросмотра, копирование HEX. */
(function(){'use strict';
 function choose(group,value){
  document.querySelectorAll('['+group+']').forEach(button=>{
   const active=button.getAttribute(group)===value;
   button.classList.toggle('active',active);
   button.setAttribute('aria-pressed',String(active));
  });
 }
 document.addEventListener('click',async event=>{
  const palette=event.target.closest('[data-palette]');
  const font=event.target.closest('[data-font]');
  if(palette)window.CyberShield.change('paletteId',palette.dataset.palette);
  if(font)window.CyberShield.change('fontId',font.dataset.font);
  const device=event.target.closest('[data-device]');
  if(device){
   choose('data-device',device.dataset.device);
   document.querySelectorAll('.palette-test').forEach(node=>node.classList.toggle('mobile-view',device.dataset.device==='mobile'));
  }
  const typeDevice=event.target.closest('[data-type-device]');
  if(typeDevice){
   choose('data-type-device',typeDevice.dataset.typeDevice);
   document.querySelectorAll('.type-sample').forEach(node=>node.classList.toggle('mobile-view',typeDevice.dataset.typeDevice==='mobile'));
  }
  const copy=event.target.closest('[data-copy-color]');
  if(copy){
   const palette=window.CyberShield.palettes[window.CyberShield.getState().paletteId];
   const hex=palette[copy.dataset.copyColor];
   try{
    if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(hex)}
    else{const tmp=document.createElement('textarea');tmp.value=hex;tmp.style.position='fixed';tmp.style.left='-9999px';document.body.appendChild(tmp);tmp.select();if(!document.execCommand('copy'))throw Error('copy unavailable');tmp.remove()}
    window.CyberShield.toast('Цвет '+hex+' скопирован');
   }catch(e){window.CyberShield.toast('HEX: '+hex+'. Можно выделить и скопировать вручную.')}
  }
 });
})();
