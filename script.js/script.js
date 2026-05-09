// 5首 masterpiece 精选
const tracks = [
    { src: "music/Tunnels.mp3", title: "Tunnels" },
    { src: "music/Nevertheless.mp3", title: "Nevertheless" },
    { src: "music/Autumn Leaves.mp3", title: "Autumn Leaves" },
    { src: "music/I Guess.mp3", title: "I Guess" },
    { src: "music/Happy Ending.mp3", title: "Happy Ending" },
];

let current = 0;
let isPlaying = false;
let audio = new Audio();

function loadTrack(index) {
    current = index;
    audio.src = tracks[index].src;
    document.getElementById('npTitle').textContent = tracks[index].title;
    document.getElementById('npCover').textContent = '♪';
    document.getElementById('durTime').textContent = formatTime(audio.duration || 0);
    updateListHighlight();
}

function togglePlay() {
    if (!audio.src || audio.src.endsWith('music/')) { loadTrack(0); }
    if (isPlaying) { audio.pause(); isPlaying = false; document.getElementById('playBtn').textContent = '▶'; }
    else { audio.play().catch(()=>{}); isPlaying = true; document.getElementById('playBtn').textContent = '⏸'; }
    updateListHighlight();
}

function nextTrack() { loadTrack((current + 1) % tracks.length); if (isPlaying) audio.play().catch(()=>{}); }
function prevTrack() { loadTrack((current - 1 + tracks.length) % tracks.length); if (isPlaying) audio.play().catch(()=>{}); }
function setVolume() { audio.volume = document.getElementById('volumeSlider').value / 100; }
let prevVol = 0.8;
function toggleMute() {
    if (audio.muted) { audio.muted = false; prevVol = audio.volume || 0.8; document.getElementById('volumeSlider').value = prevVol * 100; }
    else { audio.muted = true; document.getElementById('volumeSlider').value = 0; }
}
function seek() {
    if (audio.duration) audio.currentTime = (document.getElementById('seekSlider').value / 100) * audio.duration;
}
function formatTime(s) {
    if (!s || isNaN(s)) return '0:00';
    return Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0');
}
audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    document.getElementById('seekSlider').value = (audio.currentTime / audio.duration) * 100;
    document.getElementById('curTime').textContent = formatTime(audio.currentTime);
});
audio.addEventListener('ended', nextTrack);
audio.addEventListener('loadedmetadata', () => {
    document.getElementById('durTime').textContent = formatTime(audio.duration);
});

function updateListHighlight() {
    document.querySelectorAll('.mp-item').forEach((el,i) => {
        el.classList.toggle('active', i === current);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // 渲染 masterpiece 列表
    const mpList = document.getElementById('masterpieceList');
    tracks.forEach((t, i) => {
        const el = document.createElement('div');
        el.className = 'mp-item';
        el.innerHTML = '<span class="mp-num">' + String(i+1).padStart(2,'0') + '</span><span class="mp-title">' + t.title + '</span><span class="mp-play">▶</span>';
        el.onclick = () => { loadTrack(i); audio.play().catch(()=>{}); isPlaying = true; document.getElementById('playBtn').textContent = '⏸'; updateListHighlight(); };
        mpList.appendChild(el);
    });
    audio.volume = 0.8;
});

function openLightbox(src) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lbImg').src = src;
    lb.style.display = 'flex';
}
function closeLightbox() { document.getElementById('lightbox').style.display = 'none'; }
