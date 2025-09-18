function setcolor(color){
    document.body.style.backgroundColor=color
    sessionStorage.setItem("selectedColor",color)
}
const stored=sessionStorage.getItem("selectedColor")
if(stored){
document.body.style.backgroundColor=stored
document.getElementById("bgColor").value=stored;
}