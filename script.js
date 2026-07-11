// 모바일 햄버거 메뉴
(function(){
  const menuBtn=document.querySelector('.menu');
  const nav=document.querySelector('.nav nav');
  if(!menuBtn||!nav)return;
  function closeMenu(){
    nav.removeAttribute('style');
    menuBtn.textContent='☰';
    menuBtn.setAttribute('aria-expanded','false');
  }
  menuBtn.setAttribute('aria-expanded','false');
  menuBtn.addEventListener('click',()=>{
    const isOpen=menuBtn.getAttribute('aria-expanded')==='true';
    if(isOpen){closeMenu();}
    else{
      Object.assign(nav.style,{display:'flex',flexDirection:'column',position:'absolute',top:'62px',left:'0',right:'0',background:'rgba(255,255,255,.98)',padding:'20px 24px',gap:'18px',borderBottom:'1px solid #eee',zIndex:'100',boxShadow:'0 8px 24px rgba(0,0,0,.08)'});
      menuBtn.textContent='✕';
      menuBtn.setAttribute('aria-expanded','true');
    }
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('click',e=>{if(!e.target.closest('.nav'))closeMenu();});
})();

document.querySelectorAll('.faq button').forEach(button=>button.addEventListener('click',()=>{
  const item=button.parentElement;
  document.querySelectorAll('.faq article').forEach(article=>{if(article!==item)article.classList.remove('open')});
  item.classList.toggle('open');
}));

document.querySelectorAll('.buy').forEach(button=>button.addEventListener('click',()=>{
  const original=button.textContent;
  button.textContent='✓ 선택되었습니다';
  setTimeout(()=>button.textContent=original,1600);
}));
