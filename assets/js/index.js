// ^ Write your JavaScript code here

var sections=document.querySelectorAll("section");
function onscroll(){
    var scrollposition=document.documentElement.scrollTop;
    sections.forEach((section)=>{

        if( scrollposition>=section.offsetTop && scrollposition<section.offsetTop+section.offsetHeight){
            var currentid=section.attributes.id.value;
            removeAllActiveClasses();
            addActiveClass(currentid);

        }
    })
}
function removeAllActiveClasses(){
    document.querySelectorAll("nav a").forEach((ele)=>{
        ele.classList.remove("active");
    })
}
function addActiveClass(id){
   
    var selector=`nav a[href="#${id}"]`;
     var link = document.querySelector(selector);
     if(link){
        link.classList.add("active");
     }

}
window.document.addEventListener("scroll",onscroll);


var themebutton=document.getElementById("theme-toggle-button");
const savetheme=localStorage.getItem("theme");
if(savetheme==="dark"){
    document.documentElement.classList.add("dark");
}
else if(savetheme==="light"){
    document.documentElement.classList.remove("dark");
}
themebutton.addEventListener("click",function(){
   const isDark=  document.documentElement.classList.toggle("dark");
    if(isDark){
        localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }

});
const filterbuttons=document.querySelectorAll(".portfolio-filter");
const filterableitems=document.querySelectorAll(".portfolio-item");
let  filterbuttons_array=Array.from(filterbuttons);
let filterableitems_array=Array.from(filterableitems);
filterbuttons_array.forEach((button)=>{
    button.addEventListener("click",()=>{
filterbuttons_array.forEach((btn)=>{
    btn.classList.remove("active", "bg-gradient-to-r", "from-primary", "to-secondary", "text-white");
    btn.classList.add("bg-white", "text-slate-600", "dark:bg-slate-800", "dark:text-slate-300");
});

button.classList.add("active", "bg-gradient-to-r", "from-primary", "to-secondary", "text-white");
button.classList.remove("bg-white", "text-slate-600", "dark:bg-slate-800", "dark:text-slate-300");

    
    
    const filtervalue=button.getAttribute("data-filter");

    filterableitems_array.forEach((item)=>{
        if(filtervalue==="all"||item.getAttribute("data-category")===filtervalue){
            item.style.display="block";
        }
        else{
            item.style.display="none";
        }
    });
    });
   
  
});
var carousel_container=document.getElementById("testimonials-carousel");
var carousel_cards=document.querySelectorAll(".testimonial-card");
var carousel_cards_array=Array.from(carousel_cards);
var carousel_ind=document.getElementsByClassName("carousel-indicator");
var carousel_ind_array=Array.from(carousel_ind);
var carousel_next=document.getElementById("next-testimonial");
var carousel_prev=document.getElementById("prev-testimonial");
console.log(carousel_cards[0].offsetWidth);//307
let currentid=0;
let maxIndex=carousel_cards.length-3;
carousel_ind_array.forEach((index)=>{
    index.addEventListener("click",function(e){
       currentid=Number(e.target.getAttribute("data-index"));
       movecarousel(currentid);
       active_carousel_ind();

    }
    );
});
carousel_next.addEventListener("click",function(){
    next(currentid);
     
});
carousel_prev.addEventListener("click",function(){
    prev(currentid);
     
});

function movecarousel(index){
 

  const cardWidth = carousel_cards[0].offsetWidth;
  const maxIndex = carousel_cards.length - 3;

  if (index < 0) index = 0;
  if (index > maxIndex) index = maxIndex;

  const offset = index * cardWidth;

  carousel_container.style.transform =
    `translateX(${offset}px)`;
}
function next(){
    currentid++;
   if (currentid>maxIndex) currentid=0;
   movecarousel(currentid);
  active_carousel_ind();
}
function prev(){
    currentid--;
   if (currentid<0) currentid=maxIndex;
   movecarousel(currentid);
  active_carousel_ind();
}


function active_carousel_ind(){
    
    for(var i=0;i<carousel_ind_array.length;i++){
    
    if(i===currentid){
        carousel_ind_array[i].classList.add("active_ind");
    }
    else{
        carousel_ind_array[i].classList.remove("active_ind");
    }
    }
}
var to_top=document.getElementById("scroll-to-top");
window.addEventListener("scroll", function() {

    if(window.scrollY>2300){
        to_top.style.opacity="1";
        to_top.style.visibility="visible";
    }
    else{
        to_top.style.opacity="0";
        to_top.style.visibility="hidden";
    }
});
to_top.addEventListener("click",function(){
    window.scrollTo(
        {
            top:0,
            behavior:"smooth"
        }
    );
});

var settings=document.getElementById("settings-toggle");
var settings_sidebar=document.getElementById("settings-sidebar");
var close_settings=document.getElementById("close-settings");
settings.addEventListener("click",function(e){
    open();
    e.stopPropagation();
})
close_settings.addEventListener("click",function(e){
    close();
    e.stopPropagation();
})
settings_sidebar.addEventListener("click",function(e){
    e.stopPropagation();
  
})
document.addEventListener("click",function(){
    close();
})
function open(){
settings_sidebar.classList.remove("translate-x-full");
settings_sidebar.classList.add("translate-x-0");
settings_sidebar.setAttribute("aria-hidden","false");
settings.setAttribute("aria-expanded","true");
}
function close(){
    settings_sidebar.classList.remove("translate-x-0");
    settings_sidebar.classList.add("translate-x-full");
    settings_sidebar.setAttribute("aria-hidden","true");
    settings.setAttribute("aria-expanded","false");

}

var fonts=document.querySelectorAll(".font-option");
const fontname=localStorage.getItem("font");
if(fontname){
    document.body.style.fontFamily=fontname;
}
fonts.forEach((font)=>{
    font.addEventListener("click",function(){
           fonts.forEach(btn => {  
      btn.classList.remove("active");
      btn.setAttribute("aria-checked", "false");
    });
        font.classList.add("active");
        font.setAttribute("aria-checked","true");
        var fontname=font.getAttribute("data-font");
        document.body.style.fontFamily=fontname;
           localStorage.setItem("font",fontname);
    

    })
 
})
var colors_container=document.getElementById("theme-colors-grid");
const themeColors = ["#5996ffff", "#0AA573", "#F35E53", "#7461F3", "#EE750C", "#F1424F"];
themeColors.forEach((color)=>{
    const colorbtn=document.createElement("button");
    colorbtn.style.backgroundColor=color;
    colorbtn.classList.add("w-10","h-10","rounded-full","cursor-pointer");
    colorbtn.addEventListener("mouseenter",function(){
        colorbtn.style.border="2px solid #be8ee0ff";
        colorbtn.style.transform="scale(1.1)";
    })
    colorbtn.addEventListener("mouseleave",function(){
        colorbtn.style.border="";
        colorbtn.style.transform="";
    })
    colors_container.appendChild(colorbtn);
    colorbtn.addEventListener("click",function(){
          document.documentElement.style.setProperty("--color", color);

    })
})
