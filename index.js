const SECRET_CODE = "MOHMMAD ALAZRAQI"; 

const lampClick = document.getElementById("lampClick");
const glow = document.getElementById("glow");
const modal = document.getElementById("modal");
const secretCodeInput = document.getElementById("secretCode"); 
const loginBtn = document.getElementById("loginBtn");
const errorMessage = document.getElementById("errorMessage");
const knob = document.getElementById("knob"); 
const cord = document.getElementById("cord"); 

const cvContent = document.getElementById("cv-content");
const room = document.querySelector(".room"); 

let isLightOn = false; 

function showSection(id, color) {
    document.body.style.background = color;
    
    var sections = document.querySelectorAll('.section');
    sections.forEach(s => s.style.display = 'none');
    
    document.getElementById(id).style.display = 'block';
}

window.onload = () => {
    room.style.display = 'block';
    glow.style.opacity = "0"; 
    modal.classList.remove("show-modal"); 
};

lampClick.addEventListener("click", () => {
    knob.classList.add("pulled");
    cord.classList.add("pulled");
    setTimeout(() => {
        knob.classList.remove("pulled");
        cord.classList.remove("pulled");
    }, 150); 

    if (cvContent.style.display === 'block') {
        cvContent.style.display = 'none';
        room.style.display = 'block';
        
        isLightOn = true; 
        glow.style.opacity = "1";
        modal.classList.add("show-modal");
        document.body.style.background = '#0b0b0b'; 
        return; 
    }

    isLightOn = !isLightOn;

    if (isLightOn) {
        glow.style.opacity = "1";
        modal.classList.add("show-modal");
    } else {
        glow.style.opacity = "0";
        modal.classList.remove("show-modal");
    }
});


loginBtn.addEventListener("mouseover", () => {
  if (!secretCodeInput.value) {
    const parent = loginBtn.parentElement;
    const maxX = parent.clientWidth - loginBtn.clientWidth - 20;
    const maxY = parent.clientHeight - loginBtn.clientHeight - 20;

    const randX = Math.random() * maxX;
    const randY = Math.random() * maxY;

    loginBtn.style.position = "absolute";
    loginBtn.style.left = `${randX}px`;
    loginBtn.style.top = `${randY}px`;
  }
});

const resetButtonPosition = () => {
  if (secretCodeInput.value) {
    loginBtn.style.position = "relative";
    loginBtn.style.left = "0";
    loginBtn.style.top = "0";
  }
};

secretCodeInput.addEventListener("input", resetButtonPosition);


loginBtn.addEventListener("click", () => {
    const enteredCode = secretCodeInput.value.toUpperCase().trim(); 

    if (!secretCodeInput.value) return; 

    if (enteredCode === SECRET_CODE) {
        modal.classList.remove("show-modal");
        glow.style.opacity = "0";
        room.style.display = 'none'; 
        cvContent.style.display = 'block'; 
        
        showSection('about', '#e3f2fd'); 
        isLightOn = false; 
        errorMessage.style.display = 'none';

    } else {
        errorMessage.style.display = 'block';
        secretCodeInput.value = ''; 
        loginBtn.style.position = "relative";
        loginBtn.style.left = "0";
        loginBtn.style.top = "0";
    }
});