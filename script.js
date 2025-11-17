document.addEventListener('DOMContentLoaded', function(){
  // small interactive flourish: animate hero heading
  const h = document.querySelector('.hero h1');
  if(h){
    h.style.opacity = 0;
    h.style.transform = 'translateY(8px)';
    setTimeout(()=>{h.style.transition='all 620ms cubic-bezier(.2,.9,.3,1)'; h.style.opacity=1; h.style.transform='translateY(0)';},120);
  }
});
