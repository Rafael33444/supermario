const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreEl = document.getElementById('score');
let score = 0;
let gameOver = false;

const jump = () => {
    if (!mario.classList.contains('jump') && !gameOver) {
        mario.classList.add('jump');

        setTimeout(() => {
            mario.classList.remove('jump');
        }, 500);
    }
};

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    if (pipePosition <= 80 && pipePosition > 0 && marioPosition < 60) {
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = 'https://i.imgur.com/Y8b8n8K.png';
        mario.style.width = '60px';
        mario.style.marginLeft = '20px';

        gameOver = true;
        clearInterval(loop);
    } else if (!gameOver) {
        score++;
        scoreEl.textContent = score;
    }
}, 50);

document.addEventListener('keydown', jump);
