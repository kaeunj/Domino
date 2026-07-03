/* 효과별로 함수를 만든다. 
function 함수명(){

}

*/ 
// function menu(){
//   let header = document.querySelector('.mainheader, .subheader');
//   let gnb = document.querySelector('.gnb');

//   gnb.addEventListener('mouseenter',function(){ 
//     header.style.height='230px';
//   });

//   gnb.addEventListener('mouseleave', function(){
//     header.style.height = '80px';
//   });
// };


function menu(){

  let header = document.querySelector('.mainheader, .subheader');
  let gnb = document.querySelector('.gnb');

  gnb.addEventListener('mouseenter',function(){ 
    header.style.height='230px';
  });

  gnb.addEventListener('mouseleave', function(){
    header.style.height = '80px';
  });

  window.addEventListener('scroll', ()=>{

    if(window.scrollY > 50){

      header.classList.add('mainheader--scrolled');

    }else{

      header.classList.remove('mainheader--scrolled');

    }

  });

};

const submenu = document.querySelectorAll(".smenu a");

submenu.forEach(link => {
  link.addEventListener("click", function(){


    submenu.forEach(item => {
      item.classList.remove("active");
    });


    this.classList.add("active");
  });
});

const smenu = document.querySelector('.smenu');

window.addEventListener('scroll', ()=>{

  if(window.scrollY > 100){

    smenu.classList.add('smenu--scrolled');

  }else{

    smenu.classList.remove('smenu--scrolled');

  }

});


const scrollItems = document.querySelectorAll(".scroll-item");

function scrollAnimation(){

  scrollItems.forEach((item)=>{

    let itemTop = item.getBoundingClientRect().top;
    let windowHeight = window.innerHeight;

    if(itemTop < windowHeight - 100){

      item.classList.add("active");

    }else{

      item.classList.remove("active");

    }

  });

}

window.addEventListener("scroll", scrollAnimation);

scrollAnimation();


const titles = document.querySelectorAll('.title');
const imageEl = document.querySelector('.image img');

titles.forEach((title) => {
  title.addEventListener('click', () => {
    const desc = title.nextElementSibling;
    const isOpen = title.classList.contains('active');


    titles.forEach((t) => {
      t.classList.remove('active');
      const d = t.nextElementSibling;
      d.classList.remove('active');
    });

    if (!isOpen) {
      title.classList.add('active');
      desc.classList.add('active');


      const src = title.dataset.image; 
      

      if (src && imageEl) {
        imageEl.classList.add('fade-out');

        setTimeout(() => {
          imageEl.src = src;
          imageEl.classList.remove("fade-out");
        },300) 
      };
    };
  });
});



function proce(){
const pros = document.querySelectorAll('.pro');
window.addEventListener('scroll', ()=>{
  const trigger = window.innerHeight * 0.85;
  pros.forEach((pro, index)=>{
    const top = pro.getBoundingClientRect().top;
    if(top < trigger){
      setTimeout(()=>{
        pro.classList.add('show');
      }, index * 200);
    }
  });
});
}


function inter(){
const contents = document.querySelectorAll(".int-cont");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dots = document.querySelectorAll(".dot");
let current = 0;
function showSlide(index){
  contents.forEach((cont)=>{
    cont.classList.remove("active");
  });
  dots.forEach((dot)=>{
    dot.classList.remove("active");
  });
  contents[index].classList.add("active");
  dots[index].classList.add("active");
}
next.addEventListener("click", ()=>{
  current++;
  if(current >= contents.length){
    current = 0;
  }
  showSlide(current);
});

prev.addEventListener("click", ()=>{
  current--;
  if(current < 0){
    current = contents.length - 1;
  }
  showSlide(current);
});

dots.forEach((dot)=>{
  dot.addEventListener("click", ()=>{
    current = Number(dot.dataset.index);
    showSlide(current);
  });
});
};






function initAll(){
  //위에서 만든 함수들을 추가하면 됨
  menu();
  proce();
  inter();
  scrollAnimation();
};

