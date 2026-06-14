function scrollToSection(id){
    document.getElementById(id).scrollIntoView({
        behavior:"smooth"
    });
}

function revealSurprise(){
    document.getElementById("surprise").style.display="block";
}