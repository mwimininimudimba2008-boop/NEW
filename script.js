const menulcom = document.querySelector("#menu-icon");
const navlinks = document.querySelector(".nav-links");

menulcom.onclick = () =>{
navlinks.classList.toggle('active');
}