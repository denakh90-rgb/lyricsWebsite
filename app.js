// =====================================================
// 1) THE DATA: one object for each song
//    (the lyrics arrays come from lyrics.js)
// =====================================================
const songs = [
  {
    title: "Fortnight",
    artist: "Taylor Swift",
    cover: "image/fortnight.jpg",
    audio: "source/fortnight.mp3",
    lyrics: fortnightLines,
  },
  {
    title: "Line Without a Hook",
    artist: "Ricky Montgomery",
    cover: "image/line_Without_hook.jpg",
    audio: "source/mp3.mp3",
    lyrics: line_without_hook,
  },
  {
    title: "I Thought I Saw Your Face Today",
    artist: "Zooey Deschanel and M. Ward",
    cover: "image/Saw_face_today.jpg",
    audio: "source/sawYourfacetoday.mp3",
    lyrics: saw_your_face_today,
  },
  {
    title: "Back to Friends",
    artist: "sombr",
    cover: "image/back_friend.jpg",
    audio: "source/backtofriend.mp3",
    lyrics: back_to_friend,
  },
  {
    title: "Sailor Song",
    artist: "Gigi Perez",
    cover: "image/sailor_song.jpg",
    audio: "source/sailorsong.mp3",
    lyrics: sailor,
  },
  {
    title: "Multo",
    artist: "Cup of Joe",
    cover: "image/multo.jpg",
    audio: "source/multo.mp3",
    lyrics: multo,
  },
  {
    title: "I Wanna Be Yours",
    artist: "Arctic Monkeys",
    cover: "image/Wannna_be_YOur.jpg",
    audio: "source/wanna.mp3",
    lyrics: wanna,
  },
  {
    title: "About You",
    artist: "The 1975",
    cover: "image/about_you.jpg",
    audio: "source/aboutyour.mp3",
    lyrics: about_you,
  },
  {
    title: "Into You",
    artist: "Ariana Grande",
    cover: "image/into_you.jpg",
    audio: "source/intoyou.mp3",
    lyrics: into_you,
  },
  {
    title: "Buck Shot",
    artist: "Unknown artist",            // TODO: your old HTML had a wrong name here
    cover: "image/buck.jpg",
    audio: "source/buckshot.mp3",
    lyrics: fever,
  },
  {
    title: "Broken Angel",
    artist: "Arash",                      // your old HTML had a wrong name here
    cover: "image/angel.jpg",
    audio: "source/angel.mp3",
    lyrics: lonely,
  },
  {
    title: "Apocalypse",                  // old HTML had the artist name as the title
    artist: "Cigarettes After Sex",
    cover: "image/Apocalypse.jpg",
    audio: "source/apocalype.mp3",
    lyrics: apocalype,
  },
  {
    title: "Harvey",
    artist: "Her's",                      // old HTML said PJ Harvey
    cover: "image/Harvey.jpg",
    audio: "source/harvey.mp3",
    lyrics: harvey,
  },
  {
    title: "Hate That I Made You Love Me",
    artist: "Unknown artist",            // TODO: old HTML said PJ Harvey
    cover: "image/Harvey.jpg",
    audio: "source/hateimake.mp3",
    lyrics: makeyoufall,
  },
];

const OFFSET = 0.5;

// =====================================================
// 2) FIND THE ELEMENTS (only once)
// =====================================================
const homeView = document.getElementById("home-view");
const songView = document.getElementById("song-view");
const grid     = document.getElementById("grid");
const player   = document.getElementById("player");
const lyricsEl = document.getElementById("lyrics");
// to match the id with html here
// let currentSong = null;
let currentIndex = -1;   
// which line is active now


//show the grid image and the lyrics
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

//call element from html and put the name or title by the role 
function openSong(index) {
  currentSong = songs[index];
  // currentIndex = -1;

  document.getElementById("song-cover").src = currentSong.cover;
  document.getElementById("song-cover").alt = currentSong.title;
  document.getElementById("song-title").textContent = currentSong.title;
  document.getElementById("song-artist").textContent = currentSong.artist;

  // build the lyric lines
  // lyricsEl.innerHTML = "";
  const fragment = document.createDocumentFragment();
  //make can click to zoom what inside
  currentSong.lyrics.forEach((l) => {
    const p = document.createElement("p");
    //make lyrics grey
    p.className = "line";
    //make lyrics display
    p.textContent = l.text.trim();
    fragment.appendChild(p);
  });
  lyricsEl.appendChild(fragment);
  // lyricsEl.scrollTop = 0;
  //make the audio can play
  player.src = currentSong.audio;
  //make to new screen
  homeView.classList.add("hidden");
  //display new screen but empty
  songView.classList.remove("hidden");
  // window.scrollTo(0, 0); 
}

// =====================================================
// 5) GO BACK
// =====================================================
document.getElementById("back-btn").addEventListener("click", () => {
  // pause when click go back
  player.pause();
  // currentSong = null;
  songView.classList.add("hidden");
  homeView.classList.remove("hidden");
});

// =====================================================
// 6) SYNC THE LYRICS
// =====================================================
player.addEventListener("timeupdate", () => {
  if (!currentSong) return;
// Know where the song play
  const t = player.currentTime + OFFSET;
  const lines = currentSong.lyrics;

  let index = -1;
  //know where the song play
  for (let k = 0; k < lines.length; k++) {
    if (t >= lines[k].time) index = k;
  }

  // nothing changed
  //make the user can scroll with out take the active lyrics
  if (index === currentIndex) return;   

  const els = lyricsEl.querySelectorAll(".line");
  if (currentIndex >= 0 && els[currentIndex]) {
    els[currentIndex].classList.remove("active");
  }
  if (index >= 0 && els[index]) {
    const el = els[index];
    el.classList.add("active");
    lyricsEl.scrollTo({
      top: el.offsetTop - lyricsEl.clientHeight / 2 + el.clientHeight / 2,
      behavior: "smooth",
    });
  }
  //make the user can scroll
  currentIndex = index;
});
//make thing work 
renderGrid();
