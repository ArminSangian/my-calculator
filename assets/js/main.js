let javab=document.getElementById("javab");
function appendnumber(num) {
    javab.value+=num;
    
}
function backspace() {
    let current = javab.value;
    javab.value = current.slice(0, -1); 
}
function appendSymbol(sym) {
    let lastcharacter=javab.value.slice(-1);
    if("+-*/".includes(lastcharacter)) return;
    javab.value+=sym;
    
}
function cleardisplay(){
    javab.value="";
}
function caluculate(){
    try{
         let result=eval(javab.value);
    if(isNaN(result) || !isFinite(result)) {
            javab.value = "خطا";
    } else {
            javab.value = String(result); 
        }
    }
    catch (e){
        javab.value="خطا";

    }
}
function sqrt(){
    if(javab.value !== "" && !isNaN(javab.value)){
    javab.value = Math.sqrt(Number(javab.value));
}
}

const themeBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light");
    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        localStorage.setItem("theme","light");
        themeBtn.innerHTML = "☀️";
    }else{
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML = "🌙";
    }

});
