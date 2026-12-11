/* Участник 3: переключатель двух композиций и подготовка печати в PDF. */
(function(){'use strict';
 document.addEventListener('click',event=>{
  const layout=event.target.closest('[data-layout]');
  if(layout)window.CyberShield.change('layoutId',layout.dataset.layout);
  if(event.target.closest('[data-print]')){
   const s=window.CyberShield.getState();
   if(!s.name.trim()||!s.slogan.trim()){
    window.CyberShield.toast('Перед печатью заполните название бренда и слоган.');return;
   }
   window.print();
  }
 });
})();
