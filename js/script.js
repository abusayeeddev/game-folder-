// Screen One part start 
let fstScreen =document.getElementById("fstScreen");
let fstText =document.getElementById("fstText");
let fstInput =document.getElementById("fstInput");
let fstBtn =document.getElementById("fstBtn");
let fstErrow =document.getElementById("fstErrow");
// Screen One part start 


// Screen two part start 
let twoScreen =document.getElementById("twoScreen");
let twoText =document.getElementById("twoText");
let twoInput =document.getElementById("twoInput");
let twoBtn =document.getElementById("twoBtn");
let twoErrow =document.getElementById("twoErrow");

// Screen two part end


// Screen three part start 
let threeScreen =document.getElementById("threeScreen");
let threeText =document.getElementById("threeText");
let threeInput =document.getElementById("threeInput");
let threeBtn =document.getElementById("threeBtn");
let threeErrow =document.getElementById("threeErrow");
// Screen three part end


// Screen Four part start
let fourScreen =document.getElementById("fourScreen");
let fourText =document.getElementById("fourText");
let fourInput =document.getElementById("fourInput");
let fourBtn =document.getElementById("fourBtn");
let fourErrow =document.getElementById("fourErrow");
// Screen Four part end




// Screen One part start 
fstBtn.addEventListener("click",()=>{
    if(fstInput.value==""){
        fstErrow.style.display="block" 
    }else{
        twoScreen.style.display="block"
        fstScreen.style.display="none"
        twoText.innerText=`Player - 1 ${fstInput.value}`
    }
})

// Screen One part start 



// Screen Two part start 
twoBtn.addEventListener("click", ()=>{
    if(twoInput.value==""){
        twoErrow.style.display="block"
    }else{
        threeScreen.style.display="block"
        twoScreen.style.display="none"
        threeText.innerText=`Player - 2 ${twoInput.value}`
    }
})
// Screen Two part start 


// Screen Three part start 
threeBtn.addEventListener("click", ()=>{
    if(threeInput.value==""){
        threeErrow.style.display="block"
    }else{
        fourScreen.style.display="block"
        threeScreen.style.display="none"
        fourText.innerText=`Player - 2 ${threeInput.value}`
    }
})
// Screen Three part start 


// Screen four part start
 fourBtn.addEventListener("click", ()=>{
    if(fourInput.value==""){
        fourErrow.style.display="block"
    }
 })
 // Screen four part end

 
 
 
 
 
 
 
 
 
 