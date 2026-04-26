const navBar = document.querySelector('.navbar');
const menuBtn = document.querySelector('.menu-icon')
const overlay = document.querySelector('.overlay')

const closeMenuBtn = document.querySelector('.menu-close')



function toggleMenu(){
    menuBtn.classList.toggle('hide');
    closeMenuBtn.classList.toggle('display')
}
menuBtn.addEventListener('click', function(){
    navBar.classList.toggle('open');
    overlay.classList.toggle('active');
    toggleMenu();
})
closeMenuBtn.addEventListener('click', function () {
    navBar.classList.toggle('open');
    overlay.classList.toggle('active');
    toggleMenu();
})
