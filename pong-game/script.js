// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size based on device
function resizeCanvas() {
    const maxWidth = window.innerWidth - 30;
    canvas.width = Math.min(800, maxWidth);
    canvas.height = (canvas.width / 800) * 400;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Game variables
const paddleWidth = canvas.width * 0.012;
const paddleHeight = canvas.height * 0.2;
const ballSize = canvas.width * 0.01;
const baseSpeed = canvas.width * 0.006;
const paddleSpeed = canvas.width * 0.0075;
const computerSpeed = canvas.width * 0.005;

let gameActive = false;
let gameStarted = false;

// Player paddle (left)
const playerPaddle = {
    x: canvas.width * 0.02,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0
};

// Computer paddle (right)
const computerPaddle = {
    x: canvas.width - paddleWidth - canvas.width * 0.02,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight
};

// Ball
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: ballSize,
    dx: baseSpeed,
    dy: baseSpeed,
    speedX: baseSpeed,
    speedY: baseSpeed
};

// Scores
let playerScore = 0;
let computerScore = 0;

// Input handling
const keys = {};
const touch = { y: null, active: false };
const accelerometer = { x: 0, y: 0, z: 0 };

// Keyboard controls
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    if ((e.key === ' ' || e.key === 'Enter') && !gameActive) {
        startGame();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Touch controls
canvas.addEventListener('touchstart', handleTouchStart, false);
canvas.addEventListener('touchmove', handleTouchMove, false);
canvas.addEventListener('touchend', handleTouchEnd, false);

function handleTouchStart(e) {
    const rect = canvas.getBoundingClientRect();
    touch.y = e.touches[0].clientY - rect.top;
    touch.active = true;
}

function handleTouchMove(e) {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    touch.y = e.touches[0].clientY - rect.top;
    touch.active = true;
}

function handleTouchEnd(e) {
    touch.active = false;
}

// Accelerometer/Gyroscope support for tilt control
if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
        accelerometer.alpha = e.alpha; // Z axis
        accelerometer.beta = e.beta;   // X axis (tilt)
        accelerometer.gamma = e.gamma; // Y axis
    });
}

// Button controls
document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('resetBtn').addEventListener('click', resetGame);

function startGame() {
    if (!gameStarted) {
        gameActive = true;
        gameStarted = true;
        document.getElementById('startBtn').textContent = 'PAUSE';
        document.getElementById('instructions').textContent = 'Game Started! Play!';
    } else if (!gameActive) {
        gameActive = true;
        document.getElementById('startBtn').textContent = 'PAUSE';
        document.getElementById('instructions').textContent = 'Game Resumed!';
    } else {
        gameActive = false;
        document.getElementById('startBtn').textContent = 'RESUME';
        document.getElementById('instructions').textContent = 'Game Paused';
    }
}

function resetGame() {
    gameActive = false;
    gameStarted = false;
    playerScore = 0;
    computerScore = 0;
    document.getElementById('playerScore').textContent = playerScore;
    document.getElementById('computerScore').textContent = computerScore;
    document.getElementById('startBtn').textContent = 'START GAME';
    document.getElementById('instructions').textContent = 'Tap or Tilt to control your paddle';
    
    // Reset ball and paddles
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = baseSpeed;
    ball.dy = baseSpeed;
    
    playerPaddle.y = canvas.height / 2 - paddleHeight / 2;
    computerPaddle.y = canvas.height / 2 - paddleHeight / 2;
    
    draw();
}

function update() {
    if (!gameActive) return;

    // Update player paddle
    if (keys['ArrowUp'] || keys['w'] || keys['W']) {
        playerPaddle.dy = -paddleSpeed;
    } else if (keys['ArrowDown'] || keys['s'] || keys['S']) {
        playerPaddle.dy = paddleSpeed;
    } else if (touch.active && touch.y !== null) {
        // Touch control
        const paddleCenter = playerPaddle.y + playerPaddle.height / 2;
        if (touch.y < paddleCenter - 10) {
            playerPaddle.dy = -paddleSpeed;
        } else if (touch.y > paddleCenter + 10) {
            playerPaddle.dy = paddleSpeed;
        } else {
            playerPaddle.dy = 0;
        }
    } else if (accelerometer.gamma !== undefined) {
        // Tilt control (gyroscope)
        const tilt = accelerometer.gamma; // Range: -90 to 90
        if (Math.abs(tilt) > 5) {
            playerPaddle.dy = (tilt / 90) * paddleSpeed;
        } else {
            playerPaddle.dy = 0;
        }
    } else {
        playerPaddle.dy = 0;
    }

    // Update player paddle position
    playerPaddle.y += playerPaddle.dy;

    // Boundary check for player paddle
    if (playerPaddle.y < 0) {
        playerPaddle.y = 0;
    }
    if (playerPaddle.y + playerPaddle.height > canvas.height) {
        playerPaddle.y = canvas.height - playerPaddle.height;
    }

    // AI for computer paddle
    const computerCenter = computerPaddle.y + computerPaddle.height / 2;
    const difficulty = 35;
    if (computerCenter < ball.y - difficulty) {
        computerPaddle.y += computerSpeed;
    } else if (computerCenter > ball.y + difficulty) {
        computerPaddle.y -= computerSpeed;
    }

    // Boundary check for computer paddle
    if (computerPaddle.y < 0) {
        computerPaddle.y = 0;
    }
    if (computerPaddle.y + computerPaddle.height > canvas.height) {
        computerPaddle.y = canvas.height - computerPaddle.height;
    }

    // Update ball position
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Ball collision with top and bottom walls
    if (ball.y - ball.size < 0 || ball.y + ball.size > canvas.height) {
        ball.dy *= -1;
        ball.y = Math.max(ball.size, Math.min(canvas.height - ball.size, ball.y));
    }

    // Ball collision with player paddle
    if (
        ball.x - ball.size < playerPaddle.x + playerPaddle.width &&
        ball.y > playerPaddle.y &&
        ball.y < playerPaddle.y + playerPaddle.height
    ) {
        if (ball.dx < 0) {
            ball.dx *= -1;
            ball.x = playerPaddle.x + playerPaddle.width + ball.size;
            
            const deltaY = ball.y - (playerPaddle.y + playerPaddle.height / 2);
            ball.dy += deltaY * 0.05;
        }
    }

    // Ball collision with computer paddle
    if (
        ball.x + ball.size > computerPaddle.x &&
        ball.y > computerPaddle.y &&
        ball.y < computerPaddle.y + computerPaddle.height
    ) {
        if (ball.dx > 0) {
            ball.dx *= -1;
            ball.x = computerPaddle.x - ball.size;
            
            const deltaY = ball.y - (computerPaddle.y + computerPaddle.height / 2);
            ball.dy += deltaY * 0.05;
        }
    }

    // Scoring
    if (ball.x < 0) {
        computerScore++;
        document.getElementById('computerScore').textContent = computerScore;
        resetBall();
    }
    if (ball.x > canvas.width) {
        playerScore++;
        document.getElementById('playerScore').textContent = playerScore;
        resetBall();
    }

    // Limit ball speed
    const maxSpeed = baseSpeed * 1.6;
    if (Math.abs(ball.dx) > maxSpeed) {
        ball.dx = ball.dx > 0 ? maxSpeed : -maxSpeed;
    }
    if (Math.abs(ball.dy) > maxSpeed) {
        ball.dy = ball.dy > 0 ? maxSpeed : -maxSpeed;
    }
}

function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = baseSpeed * (Math.random() > 0.5 ? 1 : -1);
    ball.dy = baseSpeed * (Math.random() > 0.5 ? 1 : -1);
}

function draw() {
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw center line
    ctx.strokeStyle = '#4ade80';
    ctx.setLineDash([canvas.width * 0.01, canvas.width * 0.01]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw player paddle
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height);
    ctx.shadowColor = 'rgba(74, 222, 128, 0.5)';
    ctx.shadowBlur = 10;
    ctx.fillRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height);
    ctx.shadowColor = 'transparent';

    // Draw computer paddle
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(computerPaddle.x, computerPaddle.y, computerPaddle.width, computerPaddle.height);
    ctx.shadowColor = 'rgba(239, 68, 68, 0.5)';
    ctx.shadowBlur = 10;
    ctx.fillRect(computerPaddle.x, computerPaddle.y, computerPaddle.width, computerPaddle.height);
    ctx.shadowColor = 'transparent';

    // Draw ball
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'rgba(251, 191, 36, 0.8)';
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Draw start message
    if (!gameStarted) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = `bold ${canvas.width * 0.05}px Arial`;
        ctx.textAlign = 'center';
        ctx.fillText('TAP START', canvas.width / 2, canvas.height / 2 - canvas.height * 0.08);
        ctx.font = `${canvas.width * 0.035}px Arial`;
        ctx.fillText('TO BEGIN', canvas.width / 2, canvas.height / 2 + canvas.height * 0.05);
    }
}

// Game loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Initialize game
draw();
gameLoop();