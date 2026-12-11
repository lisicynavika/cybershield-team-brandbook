/* Контракт общего состояния. Файл лида. */
(function(){'use strict';
 const KEY='brandbook-draft';
 const PALETTES={original:{id:'original',name:'КиберЩит · классика',note:'Основное фирменное сочетание: глубокий фиолетовый, сиреневый и мятный.',bg:'#F7F3FD',ink:'#392151',accent:'#5C3B7E',button:'#FFFFFF',extra:'#6AEEDE'},energy:{id:'energy',name:'Кибер-миссия',note:'Более энергичный вариант для игровых заданий, челленджей и событий.',bg:'#5C3B7E',ink:'#FFFFFF',accent:'#6AEEDE',button:'#243148',extra:'#A887D7'},light:{id:'light',name:'Светлый щит',note:'Лёгкая информационная палитра для памяток, полезных советов и обучения.',bg:'#F0FDFF',ink:'#27354B',accent:'#5C3B7E',button:'#FFFFFF',extra:'#90DEFF'}};
 const FONTS={inter:{name:'Inter',family:'Inter, Arial, sans-serif',desc:'Основной шрифт сайта и UI-кита: строгий, современный, хорошо читается.'},montserrat:{name:'Montserrat',family:'Montserrat, Arial, sans-serif',desc:'Дополнительный вариант конструктора: геометричный, энергичный, с кириллицей.'}};
 const DEMO={name:'КиберЩит',slogan:'Играем. Учимся. Защищаемся.',audience:'Дети от 5 лет, школьники и их родители',goal:'Помочь детям безопасно ориентироваться в цифровом мире, распознавать мошенничество и защищать личные данные через практику и игровые задания.',character:'Дружелюбный, смелый, технологичный',paletteId:'original',fontId:'inter',fontSize:42,fontWeight:800,layoutId:'a',previewText:'Моя цифровая безопасность начинается здесь!'};
 window.CSContract={KEY,PALETTES,FONTS,DEMO};
})();
