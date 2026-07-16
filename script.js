const display=document.getElementById("display");

let calculated=false;

function appendValue(value){

if(calculated){
display.value="";
calculated=false;
}

display.value+=value;

}

function clearDisplay(){

display.value="";
calculated=false;

}

function deleteLast(){

if(!calculated){

display.value=display.value.slice(0,-1);

}

}

function percentage(){

try{

if(display.value=="") return;

let result=eval(display.value)/100;

display.value=result;

calculated=true;

}

catch{

display.value="Error";

}

}

function calculate(){

try{

let exp=display.value;

if(exp=="") return;

let ans=eval(exp);

if(!isFinite(ans)){

display.value="Error";

}

else{

display.value=exp+" = "+ans;

}

calculated=true;

}

catch{

display.value="Error";

calculated=true;

}

}