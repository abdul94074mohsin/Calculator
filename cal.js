let display = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

// let buttonsArray = Array.from(buttons);
// console.log(buttonsArray);

let moh = "";

buttons.forEach(function(btn){
    // console.log(btn);
    btn.addEventListener("click",function(e){

        if(e.target.innerText === "DEL"){
            moh = moh.substring(0, moh.length-1);
            display.value = moh;
        }else if(e.target.innerText === "AC"){
            moh = "";
            display.value = moh;

         }else if(e.target.innerText === "="){
            moh = eval(moh)
            display.value = moh;

         }else{
        moh += e.target.innerText;
        display.value = moh;
        // console.log(e.target.innerText);
        }
    });
});

