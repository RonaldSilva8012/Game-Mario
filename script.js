const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const tartaruga = document.querySelector('.tartaruga');
const scoreDisplay = document.getElementById('score');
const gameoverScreen = document.getElementById('gameover-screen');

let score = 0;
let gameEnded = false;
let inactivityTimer;
let pipeScored = false;
let tartarugaScored = false;
let loop;
let tartarugaInterval;

// Função que faz o Mario "pular"
const mariojump = () => {
    if (gameEnded) {
             if (inactivityTimer) {
              clearTimeout(inactivityTimer);
              inactivityTimer = null;
              gameoverScreen.style.display = 'none';
        }
        
        resetGame(); // reinicia se o jogo acabou
        return;
    }

    mario.classList.add('jump');

    if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        inactivityTimer = null;
    }

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
}

// Função que inicia ou reinicia o loop do jogo
const startLoop = () => {
    loop = setInterval(() => {
        const pipePosition = pipe.offsetLeft;
        const tartarugaPosition = tartaruga.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

        const hitPipe = pipePosition <= 120 && pipePosition > 0 && marioPosition < 80;
        const hitTartaruga = tartarugaPosition <= 90 && tartarugaPosition > 0 && marioPosition >= 80;

        if (hitPipe || hitTartaruga) {
            pipe.style.animation = 'none';
            pipe.style.left = pipePosition + 'px';

            tartaruga.style.animation = 'none';
            tartaruga.style.left = tartarugaPosition + 'px';

            mario.style.animation = 'none';
            mario.style.bottom = marioPosition + 'px';

            mario.src = "./images/gameover.png";
            mario.style.width = '75px';
            mario.style.marginLeft = '50px';

            gameEnded = true;

            inactivityTimer = setTimeout(() => {
                gameoverScreen.style.display = 'block';
            }, );

            clearInterval(loop);
            clearInterval(tartarugaInterval);
        } else {
            if (pipePosition < 0 && !pipeScored) {
                score++;
                scoreDisplay.textContent = `Score: ${score}`;
                pipeScored = true;
            }

            if (tartarugaPosition < 0 && !tartarugaScored) {
                score++;
                scoreDisplay.textContent = `Score: ${score}`;
                tartarugaScored = true;
            }

            if (pipePosition > 200) pipeScored = false;
            if (tartarugaPosition > 200) tartarugaScored = false;
        }
    }, 10);
}

// Reinicia tartaruga em intervalos aleatórios
const startTartarugaMovement = () => {
    const moveTartaruga = () => {
        let position = -80;
        tartaruga.style.right = position + 'px';
        tartaruga.style.display = 'block';

        const speed = 4 + Math.random() * 2; // velocidade aleatória

        const step = () => {
            if (gameEnded) return;

            position += speed;
            tartaruga.style.right = position + 'px';

            if (position < window.innerWidth + 80) {
                requestAnimationFrame(step);
            } else {
                tartaruga.style.display = 'none';

                const delay = 3000 + Math.random() * 2000;
                setTimeout(() => {
                    if (!gameEnded) moveTartaruga();
                }, delay);
            }
        };

        requestAnimationFrame(step);
    };

    moveTartaruga();
};



// Inicia o jogo ao carregar
startLoop();
startTartarugaMovement();

// Evento de pulo (ou reinício)
document.addEventListener('touchstart', mariojump);
document.addEventListener('keydown', mariojump);
