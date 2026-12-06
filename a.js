(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
for(var j=0;j<e.scripts.length;j++){if(e.scripts[j].src===r){return;}}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=114914140','ym');
ym(114914140,'init',{ssr:true,webvisor:true,clickmap:true,referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());
(function(){var g=document.createElement('script');g.async=1;g.src='https://www.googletagmanager.com/gtm.js?id=GTM-MR7S2746';document.head.appendChild(g);})();
function goal(n,m){try{ym(114914140,'reachGoal',n);}catch(x){}try{gtag('event',n==='booking'||n==='call'?'generate_lead':'contact',{method:m||n});}catch(x){}}
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
if(h.indexOf('tel:')===0)goal('call','phone');
else if(h.indexOf('alteg.io')>-1)goal('booking','altegio');
else if(h.indexOf('t.me/')>-1)goal('telegram');
else if(h.indexOf('wa.me/')>-1||h.indexOf('whatsapp')>-1)goal('whatsapp');
else if(h.indexOf('instagram.com')>-1)goal('instagram');},true);
