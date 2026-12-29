const wishes = [
    "Пусть этот год принесёт счастье, здоровье и удачу!",
    "Пусть в новом году всё будет так, как ты хочешь — и даже лучше!",
    "Здоровья, любви и финансового благополучия в новом году!",
    "Пусть каждый день нового года будет поводом для улыбки и радости!",
    "Желаю, чтобы Дед Мороз принёс всё, что ты загадал!",
    "Пусть удача идёт с тобой рука об руку весь год, а счастье не заканчивается!",
    "Верь в чудеса — и они обязательно произойдут!",
    "Пусть дом твой будет полон тепла, света и смеха, а сердце — покоя!",
    "Пусть новый год исполнит самые смелые мечты!",
    "Счастья, радости, вдохновения и волшебства в каждом дне!"
];

const wishText = document.getElementById('wishText');
const wishBtn = document.getElementById('wishBtn');
let lastIndex = -1;

function showRandomWish() {
    let index;
    do {
        index = Math.floor(Math.random() * wishes.length);
    } while (index === lastIndex && wishes.length > 1);
    lastIndex = index;

    wishText.classList.remove('fade-in');
    void wishText.offsetWidth;
    wishText.textContent = wishes[index];
    wishText.classList.add('fade-in');
}

if (wishBtn) {
    wishBtn.addEventListener('click', showRandomWish);
}

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.textContent = '❄';

    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.fontSize = (Math.random() * 14 + 8) + 'px';
    snowflake.style.animationDuration = (Math.random() * 6 + 5) + 's';
    snowflake.style.opacity = Math.random() * 0.6 + 0.3;

    document.body.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 11000);
}

setInterval(createSnowflake, 80);

for (let i = 0; i < 60; i++) {
    setTimeout(createSnowflake, i * 30);
}

let lastSnowTime = 0;
const SNOW_INTERVAL = 40;

document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSnowTime < SNOW_INTERVAL) return;
    lastSnowTime = now;

    const snow = document.createElement('div');
    snow.classList.add('cursor-snow');
    snow.textContent = '❄';

    const offsetX = (Math.random() - 0.5) * 16;
    const offsetY = (Math.random() - 0.5) * 16;

    snow.style.left = (e.clientX + offsetX) + 'px';
    snow.style.top  = (e.clientY + offsetY) + 'px';
    snow.style.fontSize = (Math.random() * 10 + 8) + 'px';

    document.body.appendChild(snow);

    setTimeout(() => snow.remove(), 1000);
});

// ===== ТАЙМЕР ДО НОВОГО ГОДА =====
function getNewYearDate() {
    const now = new Date();
    const year = now.getFullYear();
    return new Date(year + 1, 0, 1, 0, 0, 0);
}

function updateTimer() {
    const now = new Date();
    const newYear = getNewYearDate();
    let diff = newYear - now;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);

    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);

    const seconds = Math.floor(diff / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}

updateTimer();
setInterval(updateTimer, 1000);

// ===== НОВОГОДНЯЯ МИШЕНЬ-ЁЛКА С ГРАДАЦИЕЙ ОЧКОВ =====
let score = 0;

const targetWrapper = document.createElement('div');
targetWrapper.className = 'ny-target-wrapper';
targetWrapper.innerHTML = `
    <div class="ny-tree" id="nyTree">
        <div class="tree-star" id="treeStar" title="50 очков">⭐</div>
        <div class="tree-tier tier-top" id="tierTop"><span class="tier-label">30</span></div>
        <div class="tree-tier tier-mid" id="tierMid"><span class="tier-label">20</span></div>
        <div class="tree-tier tier-bot" id="tierBot"><span class="tier-label">10</span></div>
        <div class="tree-trunk"></div>
    </div>
    <div class="ny-score" id="nyScore">Очки: 0</div>
`;
document.body.appendChild(targetWrapper);

const nyTree = document.getElementById('nyTree');
const nyScore = document.getElementById('nyScore');

function checkTargetHit(x, y) {
    const treeRect = nyTree.getBoundingClientRect();

    if (
        x < treeRect.left - 12 ||
        x > treeRect.right + 12 ||
        y < treeRect.top - 12 ||
        y > treeRect.bottom - 20
    ) {
        return;
    }

    const relY = y - treeRect.top;
    const height = treeRect.height - 30;
    const centerX = treeRect.left + treeRect.width / 2;
    const distFromCenterX = Math.abs(x - centerX);

    let points = 0;
    let label = '';

    if (relY <= height * 0.22 && distFromCenterX <= 30) {
        points = 50;
        label = '+50! ⭐';
    } else if (relY <= height * 0.45 && distFromCenterX <= 52) {
        points = 30;
        label = '+30!';
    } else if (relY <= height * 0.72 && distFromCenterX <= 74) {
        points = 20;
        label = '+20!';
    } else if (relY <= height && distFromCenterX <= 96) {
        points = 10;
        label = '+10!';
    }

    if (points > 0) {
        score += points;
        nyScore.textContent = `Очки: ${score}`;

        nyTree.classList.remove('hit');
        void nyTree.offsetWidth;
        nyTree.classList.add('hit');

        const popup = document.createElement('div');
        popup.className = 'hit-popup';
        popup.textContent = label;
        popup.style.left = x + 'px';
        popup.style.top = (y - 10) + 'px';
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 800);
    }
}

// ===== ЛЕПКА И БРОСОК СНЕЖКОВ =====
let isMakingSnowball = false;
let currentSnowball = null;
let snowballSize = 10;
let growInterval = null;
let startX = 0;
let startY = 0;

document.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || e.target.closest('button')) return;
    e.preventDefault();

    isMakingSnowball = true;
    snowballSize = 12;
    startX = e.clientX;
    startY = e.clientY;

    currentSnowball = document.createElement('div');
    currentSnowball.classList.add('snowball');
    currentSnowball.style.width = snowballSize + 'px';
    currentSnowball.style.height = snowballSize + 'px';
    currentSnowball.style.left = startX + 'px';
    currentSnowball.style.top = startY + 'px';
    document.body.appendChild(currentSnowball);

    growInterval = setInterval(() => {
        if (snowballSize < 55) {
            snowballSize += 2;
            currentSnowball.style.width = snowballSize + 'px';
            currentSnowball.style.height = snowballSize + 'px';
        }
    }, 40);
});

document.addEventListener('mousemove', (e) => {
    if (!isMakingSnowball || !currentSnowball) return;
    currentSnowball.style.left = e.clientX + 'px';
    currentSnowball.style.top = e.clientY + 'px';
});

document.addEventListener('mouseup', (e) => {
    if (!isMakingSnowball || !currentSnowball) return;

    isMakingSnowball = false;
    clearInterval(growInterval);

    const ball = currentSnowball;
    currentSnowball = null;

    const releaseX = e.clientX;
    const releaseY = e.clientY;

    let dx = releaseX - startX;
    let dy = releaseY - startY;
    const distance = Math.hypot(dx, dy);

    let targetX, targetY;
    if (distance < 15) {
        targetX = releaseX + (Math.random() - 0.5) * 120;
        targetY = releaseY - 180;
    } else {
        targetX = releaseX + dx * 2.5;
        targetY = releaseY + dy * 2.5;
    }

    const flightDuration = 450;
    ball.style.transition = `left ${flightDuration}ms cubic-bezier(0.2, 0.8, 0.3, 1), 
                             top ${flightDuration}ms cubic-bezier(0.2, 0.8, 0.3, 1), 
                             transform ${flightDuration}ms ease-in`;

    requestAnimationFrame(() => {
        ball.style.left = targetX + 'px';
        ball.style.top = targetY + 'px';
        ball.style.transform = 'translate(-50%, -50%) scale(0.35)';
    });

    setTimeout(() => {
        checkTargetHit(targetX, targetY);
        createSnowSplat(targetX, targetY, snowballSize);
        ball.remove();
    }, flightDuration);
});

function createSnowSplat(x, y, size) {
    const count = Math.floor(size / 4) + 5;
    for (let i = 0; i < count; i++) {
        const splat = document.createElement('div');
        splat.classList.add('snow-splat');
        splat.textContent = Math.random() > 0.4 ? '❄' : '•';

        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * (size * 1.3) + 15;
        const dx = Math.cos(angle) * radius + 'px';
        const dy = Math.sin(angle) * radius + 'px';

        splat.style.left = x + 'px';
        splat.style.top = y + 'px';
        splat.style.setProperty('--dx', dx);
        splat.style.setProperty('--dy', dy);

        document.body.appendChild(splat);
        setTimeout(() => splat.remove(), 600);
    }
}


let lastSantaMilestone = 0;

function checkTargetHit(x, y) {
    const treeRect = nyTree.getBoundingClientRect();

    if (
        x < treeRect.left - 12 ||
        x > treeRect.right + 12 ||
        y < treeRect.top - 12 ||
        y > treeRect.bottom - 20
    ) {
        return;
    }

    const relY = y - treeRect.top;
    const height = treeRect.height - 30;
    const centerX = treeRect.left + treeRect.width / 2;
    const distFromCenterX = Math.abs(x - centerX);

    let points = 0;
    let label = '';

    if (relY <= height * 0.22 && distFromCenterX <= 30) {
        points = 50;
        label = '+50! ⭐';
    } else if (relY <= height * 0.45 && distFromCenterX <= 52) {
        points = 30;
        label = '+30!';
    } else if (relY <= height * 0.72 && distFromCenterX <= 74) {
        points = 20;
        label = '+20!';
    } else if (relY <= height && distFromCenterX <= 96) {
        points = 10;
        label = '+10!';
    }

    if (points > 0) {
        score += points;
        nyScore.textContent = `Очки: ${score}`;

        nyTree.classList.remove('hit');
        void nyTree.offsetWidth;
        nyTree.classList.add('hit');

        const popup = document.createElement('div');
        popup.className = 'hit-popup';
        popup.textContent = label;
        popup.style.left = x + 'px';
        popup.style.top = (y - 10) + 'px';
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 800);

        // Проверяем порог каждые 500 очков (500, 1000, 1500...)
        const currentMilestone = Math.floor(score / 500);
        if (currentMilestone > lastSantaMilestone) {
            lastSantaMilestone = currentMilestone;
            launchSantaEvent();
        }
    }
}

// ===== ФУНКЦИЯ ПРОЛЁТА ДЕДА МОРОЗА И РАЗБРОСА ПОДАРКОВ =====
function launchSantaEvent() {
    const santa = document.createElement('img');
    santa.src = './foto/Santa Sleigh Clipart With Flying Reindeer Vector.png';
    santa.alt = 'Дед Мороз';
    santa.className = 'santa-fly';
    document.body.appendChild(santa);

    const giftIcons = ['🎁', '🍬', '🧸', '🎄', '🍊', '⭐'];

    // Пока Дед Мороз летит (6 сек), каждые 180 мс выпадает подарок из саней
    const dropInterval = setInterval(() => {
        const rect = santa.getBoundingClientRect();
        // Мешок с подарками находится в левой части картинки (около 18% ширины)
        const bagX = rect.left + rect.width * 0.18;
        const bagY = rect.top + rect.height * 0.65;

        if (bagX > 0 && bagX < window.innerWidth) {
            const gift = document.createElement('div');
            gift.className = 'santa-gift';
            gift.textContent = giftIcons[Math.floor(Math.random() * giftIcons.length)];
            gift.style.left = bagX + 'px';
            gift.style.top = bagY + 'px';

            const drift = (Math.random() - 0.5) * 140 + 'px';
            gift.style.setProperty('--drift', drift);

            document.body.appendChild(gift);
            setTimeout(() => gift.remove(), 3900);
        }
    }, 180);

    setTimeout(() => {
        clearInterval(dropInterval);
        santa.remove();
    }, 6100);
}