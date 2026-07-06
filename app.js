const sayHi = () =>{
    let msg = new SpeechSynthesisUtterance("Thanks for choosing us since we are transparent and our work is also guarented")

    window.speechSynthesis.speak(msg)
}

window.addEventListener("click", sayHi)
window.addEventListener("scroll", sayHi)

