document.addEventListener("DOMContentLoaded",()=>{
    
    let count=0;
    const counterDisplay=document.getElementById("text");
    const counterButton=document.getElementById("button");

    counterButton.addEventListener("click",()=>{
        count++;

        counterDisplay.textContent=`You clicked ${count} times`;
       
    })
  

})