var para = document.querySelector("#para");
var increase = document.querySelector("#increase");
var decrease = document.querySelector("#decrease");
var count = 16;


function increaseBtn(){
    
   count++;
   para.style.fontSize = `${count}px`;

   localStorage.setItem("increase", count);

}

function decreaseBtn(){
   count--;
   para.style.fontSize = `${count}px`;
   
   localStorage.setItem("decrease",count);
   
}

increase.addEventListener("click",increaseBtn);
decrease.addEventListener("click",decreaseBtn);




