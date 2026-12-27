const K='portfolio-lang',d=document.documentElement;
function set(l){d.lang=l==='zh'?'zh-CN':'en';document.title=document.body.dataset[l]}
set(localStorage.getItem(K)==='zh'?'zh':'en');
document.getElementById('lang').onclick=()=>{const l=d.lang==='en'?'zh':'en';localStorage.setItem(K,l);set(l)}
