//dark-light mode
const toogleBtn=document.getElementById('toogle__btn');
const htmlElement = document.documentElement;
htmlElement.dataset.theme=localStorage.getItem('theme');
function toogleMode(){
    var currentTheme=localStorage.getItem('theme');
    if(!currentTheme){
        localStorage.setItem('theme',htmlElement.dataset.theme);
    }
    if(currentTheme=='light'){
        localStorage.setItem('theme','dark');
        htmlElement.dataset.theme='dark';
    }
    else{
        localStorage.setItem('theme','light');
        htmlElement.dataset.theme='light';
    }
    console.log(currentTheme);
    
}

toogleBtn.addEventListener('click',(event)=>{
    if(event.target.innerText=='Light')
    {
        event.target.innerText='Dark'
    }
    else{
        event.target.innerText='Light';
    }
    toogleMode();
})
 // or document.body

console.log(htmlElement.dataset.theme);



//toogle in login and register pages

function toggleRotation() {
const element = document.getElementById('box');
element.classList.toggle('active');
}



