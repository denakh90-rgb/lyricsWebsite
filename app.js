// 1) THE DATA: one object for each song
const songs = [
  {
    title: "It's Beginning to Look a Lot Like Christmas",
    artist: "Michael Bublé",
    cover: "image/buble.jpg",
    audio: "source/buble.mp3",
    lyrics: [
      { time: 0,  text: "first line here" },
      { time: 5.2, text: "second line here" },
    ],
  },
  // add the other songs here, same shape
];

const OFFSET = 0.5;

// 2) FIND THE ELEMENTS (only once)
const homeView = document.getElementById("home-view");
const songView = document.getElementById("song-view");
const grid     = document.getElementById("grid");
const player   = document.getElementById("player");
const lyricsEl = document.getElementById("lyrics");

let currentSong = null;

// 3) BUILD THE GRID FROM THE DATA
function renderGrid() {
  grid.innerHTML = "";
  songs.forEach((song, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="cover">
        <img src="${song.cover}" alt="${song.title}">
        <span class="play-icon">▶</span>
      </div>
      <div class="card-info">
        <h3>${song.title}</h3>
        <p>${song.artist}</p>
      </div>`;
    card.addEventListener("click", () => openSong(index));
    grid.appendChild(card);
  });
}

// 4) OPEN ONE SONG
function openSong(index) {
  currentSong = songs[index];

  document.getElementById("song-cover").src = currentSong.cover;
  document.getElementById("song-title").textContent = currentSong.title;
  document.getElementById("song-artist").textContent = currentSong.artist;

  lyricsEl.innerHTML = "";
  currentSong.lyrics.forEach((l) => {
    const div = document.createElement("div");
    div.className = "line";
    div.textContent = l.text;
    lyricsEl.appendChild(div);
  });
  lyricsEl.scrollTop = 0;

  player.src = currentSong.audio;
  homeView.classList.add("hidden");
  songView.classList.remove("hidden");
}

// 5) GO BACK
document.getElementById("back-btn").addEventListener("click", () => {
  player.pause();
  currentSong = null;
  songView.classList.add("hidden");
  homeView.classList.remove("hidden");
});

// 6) SYNC THE LYRICS
player.addEventListener("timeupdate", () => {
  if (!currentSong) return;
  const t = player.currentTime + OFFSET;

  let active = -1;
  currentSong.lyrics.forEach((l, i) => {
    if (t >= l.time) active = i;
  });

  const lines = lyricsEl.querySelectorAll(".line");
  lines.forEach((el, i) => el.classList.toggle("active", i === active));

  if (active >= 0) {
    const el = lines[active];
    lyricsEl.scrollTop = el.offsetTop - lyricsEl.clientHeight / 2;
  }
});

renderGrid();