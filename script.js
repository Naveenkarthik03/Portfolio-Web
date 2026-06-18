const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

themeToggle.textContent="☀️";

}

else{

themeToggle.textContent="🌙";

}

});

const hiddenElements=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hiddenElements.forEach((element)=>{

element.classList.add("hidden");

observer.observe(element);

});

const texts=[

"Software Engineer",

"Full Stack Developer",

"Python Developer"

];

let count=0;

let index=0;

let currentText="";

let letter="";

(function type(){

if(count===texts.length){

count=0;

}

currentText=texts[count];

letter=currentText.slice(0,++index);

document.getElementById("typing-text").textContent=letter;

if(letter.length===currentText.length){

count++;

index=0;

setTimeout(type,1200);

}

else{

setTimeout(type,100);

}

})();