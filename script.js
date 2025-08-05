const tracks = [
    {
        title: "Sorry Sorry - Pawan Singh",
        artist: "Pawan Singh",
        src: "songs/Sorry Sorry - Pawan Singh (pagalall.com).mp3",
        cover:"assests/Sorry-Sorry-Pawan-Singh-pagalall.com_.jpg.webp"
    },
    {
        title: "Sensation",
        artist: " ZEHR VIBE",
        src: "songs/Sensation - Zehr Vibe.mp3",
        cover: "assests/download (1).jfif"
    },
    {
        title: "Payaliya Bajani La Do Piya",
        artist: "Shivani , Keshav",
        src: "songs/Payaliya Bajani La Do Piya (Shivani , Keshav) 2019 Haryanvi DJ song(Khesari2.IN).mp3",
        cover: "assests/image.png"
    },
    {
        title: "Phir Se Ud Chala - Rockstar",
        artist: "Mohit Chauhan",
        src: "songs/Phir Se Ud Chala Rockstar 320 Kbps.mp3",
        cover: "assests/download (2).jfif"
    },
    {
        title: "Tu Hain Toh Main Hoon - Sky Force ",
        artist: "Arijit Singh, Afsana Khan, Irshad Kamil, Tanishk Bagchi",
        src: "songs/Tu Hain Toh Main Hoon Sky Force 320 Kbps.mp3",
        cover: "assests/download (3).jfif"
    },
    {
        title: "Haan Tu Hain - Jannat",
        artist: "KK",
        src: "songs/Haan Tu Hain Jannat 320 Kbps.mp3",
        cover: "assests/download (4).jfif"
    },
];

let current = 0;
const audio = document.getElementById("audio");
const coverImg = document.getElementById("cover");
const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

function loadTrack(index) {
    const track = tracks[index];
    titleEl.textContent = track.title;
    artistEl.textContent = track.artist;
    audio.src = track.src;
    coverImg.src = track.cover;
}

function playTrack() {
    audio.play();
    playBtn.textContent = "⏸";
}

function pauseTrack() {
    audio.pause();
    playBtn.textContent = "▶";
}

function togglePlay() {
    if (audio.paused) playTrack();
    else pauseTrack();
}

function prevTrack() {
    current = (current - 1 + tracks.length) % tracks.length;
    loadTrack(current);
    playTrack();
}

function nextTrack() {
    current = (current + 1) % tracks.length;
    loadTrack(current);
    playTrack();
}

function updateProgress() {
    const { currentTime, duration } = audio;
    if (duration) {
        const percent = (currentTime / duration) * 100;
        progress.value = percent;
        currentTimeEl.textContent = formatTime(currentTime);
        durationEl.textContent = formatTime(duration);
    }
}

function setProgress(e) {
    const pct = e.target.value;
    if (audio.duration) {
        audio.currentTime = (pct / 100) * audio.duration;
    }
}

function formatTime(sec) {
    const m = Math.floor(sec / 60) || 0;
    const s = Math.floor(sec % 60) || 0;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
}

playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", prevTrack);
nextBtn.addEventListener("click", nextTrack);
audio.addEventListener("timeupdate", updateProgress);
progress.addEventListener("input", setProgress);
audio.addEventListener("loadedmetadata", updateProgress);
audio.addEventListener("ended", nextTrack);

loadTrack(current);