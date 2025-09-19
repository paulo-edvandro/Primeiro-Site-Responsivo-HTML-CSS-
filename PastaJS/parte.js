const mudança = document.querySelector('.ano-footer');
const anoAtualizado = new Date().getFullYear();
mudança.textContent = anoAtualizado;


const menu= document.querySelector('.botao-nav-cel');

const header = document.querySelector('.header');



menu.addEventListener('click', function() {
    
    header.classList.toggle('nav-open');});

    const allLinks = document.querySelectorAll("a:link");
    
   allLinks.forEach(function(cadaum) {cadaum.addEventListener("click", function(evento) {
    evento.preventDefault(); 
    const href= cadaum.getAttribute('href');
    console.log(href) 
    if (href==='#') window.scrollTo({top: 0 , behavior: "smooth"} )
    if(href !=='#' && href.startsWith('#')) {
              
 const section= document.querySelector(href);
 
 section.scrollIntoView({behavior: "smooth"} )
 

if(cadaum.classList.contains("botao-nav-header")) { 

    header.classList.toggle('nav-open');


}

    }
    
    })})

    

