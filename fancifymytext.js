document.getElementById("bigger").addEventListener("click", bigger);
document.getElementById("fancy").addEventListener("click", fancy);
document.getElementById("boring").addEventListener("click", boring);
document.getElementById("moo").addEventListener("click", moo);
const text = document.getElementById("text");
function bigger(){
    text.style.fontSize = "4em";
}
function fancy(){
    text.style.fontFamily = "Times New Roman"
    text.style.fontWeight = "bold"
    text.style.color = "blue"
    text.style.textDecoration = "underline"
}
function boring(){
    text.style.fontFamily = "revert";
    text.style.fontSize = "24px";
    text.style.fontWeight = "revert";
    text.style.textTransform = "revert"
    text.style.color = "revert"
    text.style.textDecoration = "revert"
    
    var str = text.value;
    var parts = str.split("-Moo");
    str = parts.join("");
    text.value = str;

}
function moo(){
    text.style.textTransform = "uppercase";
    var str = text.value;
    var parts = str.split(".");
    str = parts.join("-Moo.");
    text.value = str;
}