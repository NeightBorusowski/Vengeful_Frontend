const cards = Array.from(document.querySelectorAll('.gallery-card'));
const lightbox = document.getElementById('lightbox');
const image = document.getElementById('lightboxImage');
const closeButton = document.getElementById('lightboxClose');
const prevButton = document.getElementById('lightboxPrev');
const nextButton = document.getElementById('lightboxNext');
let current = 0;
function show(index){current=(index+cards.length)%cards.length;image.src=cards[current].dataset.full}
function open(index){show(index);lightbox.classList.add('is-open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function close(){lightbox.classList.remove('is-open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow=''}
cards.forEach((card,index)=>card.addEventListener('click',()=>open(index)));
closeButton.addEventListener('click',close);prevButton.addEventListener('click',()=>show(current-1));nextButton.addEventListener('click',()=>show(current+1));
lightbox.addEventListener('click',e=>{if(e.target.dataset.close==='true')close()});
document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('is-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
