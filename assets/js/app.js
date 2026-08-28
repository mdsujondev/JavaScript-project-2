let sun = document.querySelector(".sun");
let moon = document.querySelector(".moon");
let body = document.querySelector("body");

function lightMode() {
  sun.classList.add("active");
  moon.classList.add("active");
  body.classList.add("drack_mode");
}
function drackMode() {
  sun.classList.remove("active");
  moon.classList.remove("active");
  body.classList.remove("drack_mode");
}

sun.addEventListener("click", lightMode);
moon.addEventListener("click", drackMode);

// scroll-to-top

let scrollToTop = document.querySelector(".scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 500) {
    scrollToTop.classList.add('scroll_active')
    if(window.scrollY > 1000){
       
        scrollToTop.classList.add('top')
    }else{
        scrollToTop.classList.remove('top')
        
    }
}else{
    scrollToTop.classList.remove('scroll_active')

  }
  console.log(window.scrollY);

});
