const textarea = document.getElementById("input");
function convert() {
    let speech = new SpeechSynthesisUtterance(textarea.value);
    window.speechSynthesis.speak(speech);
}