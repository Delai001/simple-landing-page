let nav_header = document.querySelector('.nav_header');

let links = document.querySelectorAll('.a');

nav_header.addEventListener('click', function(event){
	links.forEach(link =>{
		link.classList.remove('links')
	})

	if(event.target.classList.contains('a')){
		event.target.classList.toggle('links')
	}
})



let burger = document.querySelector('.burger');


let menu = document.querySelector('.menu');

let mob = document.querySelector('.mobile_nav')

burger.addEventListener('click', () =>{
  burger.classList.toggle('active');
  menu.classList.toggle('active')
  document.body.classList.toggle('lock')

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menu.classList.remove('active')
      burger.classList.remove('active')
      document.body.classList.remove('lock')
    }
  })
})  

 function closeMenu(){
  menu.classList.remove('active')
  burger.classList.remove('active')
 }


 mob.addEventListener('click', function(event){ 
    if(event.target.classList.contains('a')){
        closeMenu();
      }
    }) 


let track = document.querySelector('.parthers_track');

let parthers = document.querySelectorAll('.parthers-item');

let sum = 0;

let intervalId = null;

function updateSlider() {

    if (!parthers[sum]) return; 
    
    track.style.transform = `translateX(-${sum * 250}px)`;
    parthers.forEach(s => s.classList.remove('active'));
    parthers[sum].classList.add('active');
}

function handleSlider() {
    let width = window.innerWidth;

    if (width <= 480) {
        if (!intervalId) {
            intervalId = setInterval(() => {
                sum++;
                if (sum >= parthers.length) {
                    sum = 0;
                }
                updateSlider();
            }, 2000);
        }
    } else {
       
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
            sum = 0;
            track.style.transform = `translateX(0px)`;
            parthers.forEach(s => s.classList.remove('active'));
        }
    }
}

window.addEventListener('load', handleSlider);
window.addEventListener('resize', handleSlider);
