import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('carousel');
    if(carousel==null){
        console.log("element not found");
    }
    console.log("found");
    let isDragging = false; 
    let startX; 
    let scrollLeft;

carousel.addEventListener('mousedown', e => {
  isDragging = true;
  startX = e.pageX;
  scrollLeft = carousel.scrollLeft;
  carousel.style.cursor = 'grabbing';
});

carousel.addEventListener('mouseup', () => {
  isDragging = false;
  carousel.style.cursor = 'grab';
});

carousel.addEventListener('mouseleave', () => {
  isDragging = false;
  carousel.style.cursor = 'grab';
});

carousel.addEventListener('mousemove', e => {
  if (!isDragging) return;
  const x = e.pageX;
  const walk = (x - startX) * 1.5;
  carousel.scrollLeft = scrollLeft - walk;
});

});

const btn=document.getElementById("menu-btn");
const menu=document.getElementById("mobile")

btn.addEventListener('click',()=>{
    btn.classList.toggle('open');
    menu.classList.toggle('hidden');



})