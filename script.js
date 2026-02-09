/* function autoResizeFlexbox() {
    const textarea = document.getElementsByClassName('.text');
    const container = document.querySelector('.box');

    textarea.style.height = 'auto'; 
    textarea.style.height = textarea.scrollHeight + 'px'; 
    container.style.height = textarea.scrollHeight + 20 + 'px';
}
const textarea = document.getElementsByClassName('.text');
textarea.addEventListener('input', autoResizeFlexbox);
*/

var audio1 = document.getElementById("audio1");
var audio2 = document.getElementById("audio2");
var audio3 = document.getElementById("audio3");
var audio4 = document.getElementById("audio4");
var audio5 = document.getElementById("audio5");
var audio6 = document.getElementById("audio6");
var audio7 = document.getElementById("audio7");
var audio8 = document.getElementById("audio8");
var audio9 = document.getElementById("audio9");
var audio10 = document.getElementById("audio10");
var audio11 = document.getElementById("audio11");
var audio12 = document.getElementById("audio12");
var audio13 = document.getElementById("audio13");
var audio14 = document.getElementById("audio14");
var audio15 = document.getElementById("audio15");

function stopAllAudio() {
  const allAudios = document.querySelectorAll('audio');
  allAudios.forEach(audioEl => {
    audioEl.pause();
    // audioEl.currentTime = 0;
  });
}

function playAudio1() {
    stopAllAudio();
    audio1.play();
}

function playAudio2() {
    stopAllAudio();
    audio2.play();
}

function playAudio3() {
    stopAllAudio();
    audio3.play();
}

function playAudio4() {
    stopAllAudio();
    audio4.play();
}

function playAudio5() {
    stopAllAudio();
    audio5.play();
}

function playAudio6() {
    stopAllAudio();
    audio6.play();
}

function playAudio7() {
    stopAllAudio();
    audio7.play();
}

function playAudio8() {
    stopAllAudio();
    audio8.play();
}

function playAudio9() {
    stopAllAudio();
    audio9.play();
}

function playAudio10() {
    stopAllAudio();
    audio10.play();
}

function playAudio11() {
    stopAllAudio();
    audio11.play();
}

function playAudio12() {
    stopAllAudio();
    audio12.play();
}

function playAudio13() {
    stopAllAudio();
    audio13.play();
}

function playAudio14() {
    stopAllAudio();
    audio14.play();
}

function playAudio15() {
    stopAllAudio();
    audio15.play();
}

const gifs = [
    'gifs/grass.gif',
    'gifs/snow.gif',
    'gifs/windytree.gif',
    'gifs/rain.gif'
];

function changeBackground() {
  const container = document.getElementById("container");
  const randomIndex = Math.floor(Math.random() * gifs.length);
  container.style.backgroundImage = gifs[randomIndex];
}
