function autoResizeFlexbox() {
    const textarea = document.getElementById('text');
    const container = document.querySelector('.box');

    textarea.style.height = 'auto'; 
    textarea.style.height = textarea.scrollHeight + 'px'; 
    container.style.height = textarea.scrollHeight + 20 + 'px';
}
const textarea = document.getElementById('text');
textarea.addEventListener('input', autoResizeFlexbox);


var audio1 = document.getElementById("audio");

function playAudio() {
        audio1.play();
}

function changeBackground() {
  element.style.backgroundImage = "url('grass.gif')";
}

