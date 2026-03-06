let coins = 0;
let level = 1;

const activities = [
    { name: "Pop-It!", color: "#B2EBF2", type: "bubble", layout: "grid", freq: 800 },
    { name: "Fridge Restock", color: "#FFCCBC", type: "bottle", layout: "fridge", freq: 400 },
    { name: "Sticker Peel", color: "#F8BBD0", type: "sticker", layout: "scatter", freq: 300 }
];

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSlaySound(f) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.frequency.setValueAtTime(f, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + 0.1);
}

function initLevel() {
    const playArea = document.getElementById('play-area');
    const label = document.getElementById('activity-label');
    const desk = document.getElementById('desk');
    
    if (!playArea || !label) return;

    playArea.innerHTML = '';
    desk.scrollTop = 0;

    const act = activities[(level - 1) % activities.length];
    label.innerText = "Slay: " + act.name;
    playArea.className = "layout-" + act.layout;

    const count = act.layout === "fridge" ? 4 : 8;

    for (let i = 0; i < count; i++) {
        const item = document.createElement('div');
        item.className = `item type-${act.type}`;
        item.style.backgroundColor = act.color;

        if (act.layout === "scatter") {
            item.style.position = "absolute";
            item.style.left = (Math.random() * 210) + "px";
            item.style.top = (Math.random() * 200) + "px";
        }

        item.onclick = function() {
            if (!this.classList.contains('done')) {
                this.classList.add('done');
                playSlaySound(act.freq);
                coins += 10;
                document.getElementById('coins').innerText = coins;
                
                if (document.querySelectorAll('.item:not(.done)').length === 0) {
                    setTimeout(() => {
                        level++;
                        document.getElementById('level').innerText = level;
                        initLevel();
                    }, 800);
                }
            }
        };
        playArea.appendChild(item);
    }
}

// Initialize on Load
window.onload = initLevel;
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initLevel();
}