/* Хранение черновика. Файл лида. Безопасная обработка localStorage. */
(function(){'use strict';
 window.CSStorage={
  read(key,demo){let state={...demo};try{const raw=localStorage.getItem(key);if(raw!==null){const data=JSON.parse(raw);if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Corrupted state');for(const k of Object.keys(demo))if(typeof data[k]===typeof demo[k])state[k]=data[k];}return {state,issue:'',enabled:true};}catch(e){return {state,issue:'Не удалось прочитать черновик: хранилище недоступно или повреждено. Можно продолжить работу без сохранения.',enabled:false};}},
  save(key,state){try{localStorage.setItem(key,JSON.stringify(state));return {ok:true};}catch(e){return {ok:false};}},
  clear(key){try{localStorage.removeItem(key);return true;}catch(e){return false;}}
 };
})();
