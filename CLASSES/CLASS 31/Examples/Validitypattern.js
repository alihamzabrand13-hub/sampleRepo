function checkPattern()
{
    var usernmaeInput=document.getElementById('username');
    if(usernmaeInput.validity.patternMismatch){
        alert("Pattern mismatch detected. Please enter only Letters and numbers.");
    }
    else{
        alert("Paatern is valid.");
    }
}