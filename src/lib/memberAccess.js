// Enlaces y datos para registradas. Sin sesión, cada enlace lleva a crear cuenta y vuelve a esta página.
// Es una invitación visual: los datos siguen en el HTML, así que no protege información privada.
const links=[...document.querySelectorAll('[data-member-href]')].map((link)=>({link,guest:link.getAttribute('href'),member:link.dataset.memberHref}));
const apply=(session)=>{
  const signedIn=!!session?.user;
  links.forEach(({link,guest,member})=>{
    link.setAttribute('href',signedIn?member:guest);
    if(signedIn&&!member.startsWith('#')){link.setAttribute('target','_blank');link.setAttribute('rel','noopener noreferrer');}
    else{link.removeAttribute('target');link.removeAttribute('rel');}
  });
  document.querySelectorAll('[data-members]').forEach((el)=>{el.hidden=!signedIn;});
  document.querySelectorAll('[data-guests]').forEach((el)=>{el.hidden=signedIn;});
};
window.addEventListener('yamaa-auth',(event)=>apply(event.detail?.session));
import('./supabase.js').then(({supabase})=>supabase.auth.getSession()).then(({data})=>apply(data.session)).catch(()=>apply(null));
