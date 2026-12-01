// Jalankan kode setelah struktur HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  const mainContent = document.getElementById("main-content");
  const appLayout = document.getElementById("app-layout");
  const vinylDisc = document.getElementById("vinyl-disc");
  const npTitle = document.getElementById("np-title");
  const npArtist = document.getElementById("np-artist");
  const miniTitle = document.getElementById("mini-title");
  const miniArtist = document.getElementById("mini-artist");
  const miniArtwork = document.getElementById("mini-artwork");
  const npCurrent = document.getElementById("np-current");
  const npDuration = document.getElementById("np-duration");
  const npBarFill = document.getElementById("np-bar-fill");
  const miniBarFill = document.getElementById("mini-bar-fill");
  const progressBarBg = document.querySelector(".np-bar-bg");
  const npPlayBtn = document.getElementById("np-play");
  const miniPlayBtn = document.getElementById("mini-play");
  const npLikeBtn = document.getElementById("np-like");
  const npAddToLibraryBtn = document.getElementById("np-add-to-library");
  const playerLibraryPicker = document.getElementById("player-library-picker");
  const playerLibrarySelect = document.getElementById("player-library-select");
  const playerLibraryStatus = document.getElementById("player-library-status");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const playerAudioStatus = document.getElementById("player-audio-status");
  const audioPlayer = new Audio();
  audioPlayer.preload = "metadata";

  const THEME_KEY = "usic_theme";
  const LIBRARY_KEY = "usic_named_libraries";
  const LEGACY_LIBRARY_KEY = "usic_saved_tracks";
  const QUEUE_KEY = "usic_playback_queue";
  const IMAGE_PLACEHOLDERS = {
    song: "assets/images/placeholders/song.svg",
    album: "assets/images/placeholders/album.svg",
    library: "assets/images/placeholders/library.svg",
    artist: "assets/images/placeholders/artist.svg",
  };
  let activeLibraryId = null;
  let activeArtistId = null;

  // Data artis menyimpan album dan lagu secara nested.
  const artists = [
    {
      id: "nara",
      name: "Nara",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85",
      genre: "Indie Pop",
      bio: "Nara merangkai cerita sederhana menjadi lagu pop yang hangat dan intim.",
      albums: [
        {
          id: "senja",
          title: "Cerita Senja",
          cover:
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-violet",
          year: 2024,
          songs: [
            { id: "langit-sore", title: "Langit Sore", duration: "3:42" },
            { id: "pulang-perlahan", title: "Pulang Perlahan", duration: "4:05" },
            { id: "satu-kota", title: "Satu Kota", duration: "3:28" },
            { id: "bintang-di-atap", title: "Bintang di Atap", duration: "3:56" },
          ],
        },
        {
          id: "langkah-pulang",
          title: "Langkah Pulang",
          cover:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-violet",
          year: 2025,
          songs: [
            { id: "kabar-pagi", title: "Kabar Pagi", duration: "3:41" },
            { id: "jendela-kota", title: "Jendela Kota", duration: "3:52" },
            { id: "jarak-yang-dekat", title: "Jarak yang Dekat", duration: "4:03" },
            { id: "langit-baru", title: "Langit Baru", duration: "3:35" },
          ],
        },
      ],
    },
    {
      id: "arunika",
      name: "Arunika",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
      genre: "Alternative",
      bio: "Arunika memadukan melodi alternatif dengan lirik tentang perjalanan dan perubahan.",
      albums: [
        {
          id: "ruang",
          title: "Ruang Antara",
          cover:
            "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-blue",
          year: 2023,
          songs: [
            { id: "ruang-kecil", title: "Ruang Kecil", duration: "3:51" },
            { id: "berjalan", title: "Berjalan", duration: "4:16" },
            { id: "jeda", title: "Jeda", duration: "3:34" },
            { id: "sebelum-hujan", title: "Sebelum Hujan", duration: "3:48" },
          ],
        },
        {
          id: "titik-temu",
          title: "Titik Temu",
          cover:
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-blue",
          year: 2025,
          songs: [
            { id: "titik-temu-title", title: "Titik Temu", duration: "3:44" },
            { id: "batas-waktu", title: "Batas Waktu", duration: "4:08" },
            { id: "tanpa-peta", title: "Tanpa Peta", duration: "3:39" },
            { id: "jalan-pulang", title: "Jalan Pulang", duration: "4:01" },
          ],
        },
      ],
    },
    {
      id: "matahari-pagi",
      name: "Matahari Pagi",
      image:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=85",
      genre: "Pop",
      bio: "Matahari Pagi menghadirkan pop cerah dengan aransemen yang terasa akrab.",
      albums: [
        {
          id: "warna",
          title: "Warna-Warni",
          cover:
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-orange",
          year: 2022,
          songs: [
            { id: "mulai-lagi", title: "Mulai Lagi", duration: "3:37" },
            { id: "hari-baru", title: "Hari Baru", duration: "3:59" },
            { id: "beranda", title: "Beranda", duration: "4:02" },
            { id: "langit-terang", title: "Langit Terang", duration: "3:46" },
          ],
        },
        {
          id: "hari-yang-sama",
          title: "Hari yang Sama",
          cover:
            "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-orange",
          year: 2024,
          songs: [
            { id: "pagi-kembali", title: "Pagi Kembali", duration: "3:38" },
            { id: "warna-baru", title: "Warna Baru", duration: "3:54" },
            { id: "cerita-kita", title: "Cerita Kita", duration: "4:05" },
            { id: "sampai-nanti", title: "Sampai Nanti", duration: "3:42" },
          ],
        },
      ],
    },
    {
      id: "damar",
      name: "Damar",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
      genre: "Folk",
      bio: "Damar menulis lagu folk akustik yang terinspirasi dari alam dan keseharian.",
      albums: [
        {
          id: "hijau",
          title: "Tumbuh",
          cover:
            "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-green",
          year: 2021,
          songs: [
            { id: "akar", title: "Akar", duration: "3:46" },
            { id: "daun-baru", title: "Daun Baru", duration: "3:31" },
            { id: "terang", title: "Terang", duration: "4:12" },
            { id: "ranting", title: "Ranting", duration: "3:39" },
          ],
        },
        {
          id: "ruang-tumbuh",
          title: "Ruang Tumbuh",
          cover:
            "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-green",
          year: 2023,
          songs: [
            { id: "tanah-basah", title: "Tanah Basah", duration: "3:44" },
            { id: "pohon-kecil", title: "Pohon Kecil", duration: "3:51" },
            { id: "musim-berubah", title: "Musim Berubah", duration: "4:02" },
            { id: "tempat-pulang", title: "Tempat Pulang", duration: "3:36" },
          ],
        },
      ],
    },
    {
      id: "metallica",
      name: "Metallica",
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=85",
      genre: "Heavy Metal",
      bio: "Metallica adalah band heavy metal yang dikenal lewat riff kuat dan penampilan energik.",
      albums: [
        {
          id: "master-of-puppets",
          title: "Master of Puppets",
          cover:
            "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-violet",
          year: 1986,
          songs: [
            {
              id: "master-of-puppets",
              title: "Master of Puppets",
              duration: "8:35",
              audioUrl: "assets/audio/Master of Puppets.mp3",
              lyricsUrl:
                "assets/lyrics/Metallica-Master-Of-Puppets-(Lyrics).lrc",
            },
            { id: "battery", title: "Battery", duration: "5:12" },
            { id: "sanitarium", title: "Welcome Home (Sanitarium)", duration: "6:27" },
            { id: "disposable-heroes", title: "Disposable Heroes", duration: "8:16" },
          ],
        },
        {
          id: "ride-the-lightning",
          title: "Ride the Lightning",
          cover:
            "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-violet",
          year: 1984,
          songs: [
            { id: "fight-fire-with-fire", title: "Fight Fire with Fire", duration: "4:45" },
            { id: "ride-the-lightning-title", title: "Ride the Lightning", duration: "6:37" },
            { id: "for-whom-the-bell-tolls", title: "For Whom the Bell Tolls", duration: "5:10" },
            { id: "fade-to-black", title: "Fade to Black", duration: "6:57" },
          ],
        },
      ],
    },
    {
      id: "benny-benassi",
      name: "Benny Benassi",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=85",
      genre: "Electronic",
      bio: "Benny Benassi adalah DJ dan produser musik elektronik asal Italia.",
      albums: [
        {
          id: "cinema",
          title: "Cinema",
          cover:
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-blue",
          year: 2011,
          songs: [
            {
              id: "cinema-skrillex-radio-edit",
              title: "Cinema (Skrillex Radio Edit)",
              duration: "3:11",
              audioUrl: "assets/audio/Cinema Skrillex.mp3",
              lyricsUrl:
                "assets/lyrics/Benny Benassi - Cinema (Skrillex Radio Edit).lrc",
            },
            { id: "satisfaction", title: "Satisfaction", duration: "4:45" },
            { id: "no-matter-what-you-do", title: "No Matter What You Do", duration: "3:27" },
            { id: "every-single-day", title: "Every Single Day", duration: "3:31" },
          ],
        },
        {
          id: "hypnotica",
          title: "Hypnotica",
          cover:
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-blue",
          year: 2003,
          songs: [
            { id: "able-to-love", title: "Able to Love", duration: "3:44" },
            { id: "love-is-gonna-save-us", title: "Love Is Gonna Save Us", duration: "3:33" },
            { id: "i-love-my-sex", title: "I Love My Sex", duration: "3:30" },
            { id: "inside-of-me", title: "Inside of Me", duration: "3:58" },
          ],
        },
      ],
    },
  ];

  const albums = artists.flatMap((artist) =>
    artist.albums.map((album) => ({
      ...album,
      artist: artist.name,
      artistId: artist.id,
      coverUrl: album.cover,
      cover: album.coverClass,
      tracks: album.songs,
    })),
  );

  // Escape teks sebelum dimasukkan ke dalam template HTML.
  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });

  const normalizeQueueSong = (song) => {
    if (
      !song ||
      (typeof song.id !== "string" && typeof song.id !== "number") ||
      typeof song.title !== "string" ||
      typeof song.artist !== "string"
    ) {
      throw new Error("Data lagu untuk Queue tidak valid.");
    }

    const normalized = {
      id: String(song.id),
      title: song.title,
      artist: song.artist,
      album: typeof song.album === "string" ? song.album : "Album",
      duration: typeof song.duration === "string" ? song.duration : "3:30",
    };
    ["audioUrl", "lyricsUrl", "cover", "artwork"].forEach((key) => {
      if (typeof song[key] === "string") normalized[key] = song[key];
    });
    if (typeof song.year === "number" || typeof song.year === "string") {
      normalized.year = song.year;
    }
    return normalized;
  };

  const readQueueState = () => {
    const storedQueue = localStorage.getItem(QUEUE_KEY);
    if (storedQueue === null) return { nowPlaying: null, upNext: [] };

    const parsedQueue = JSON.parse(storedQueue);
    if (
      !parsedQueue ||
      typeof parsedQueue !== "object" ||
      !Object.prototype.hasOwnProperty.call(parsedQueue, "nowPlaying") ||
      !Array.isArray(parsedQueue.upNext)
    ) {
      throw new Error("Data Queue di LocalStorage tidak valid.");
    }

    return {
      nowPlaying:
        parsedQueue.nowPlaying === null
          ? null
          : normalizeQueueSong(parsedQueue.nowPlaying),
      upNext: parsedQueue.upNext.map(normalizeQueueSong),
    };
  };

  let queueState;
  let queueStorageError = "";
  try {
    queueState = readQueueState();
  } catch (error) {
    queueState = { nowPlaying: null, upNext: [] };
    queueStorageError = `Gagal membaca Queue: ${error.message}`;
  }

  const updatePlayerQueueCount = () => {
    const queueCount = document.getElementById("player-queue-count");
    if (queueCount) queueCount.textContent = String(queueState.upNext.length);
  };

  updatePlayerQueueCount();

  const writeQueueState = () => {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queueState));
    queueStorageError = "";
    updatePlayerQueueCount();
  };

  const updateQueueState = (nextState) => {
    const previousState = queueState;
    queueState = nextState;
    try {
      writeQueueState();
    } catch (error) {
      queueState = previousState;
      throw error;
    }
  };

  document.addEventListener(
    "error",
    (event) => {
      const image = event.target;
      if (
        !(image instanceof HTMLImageElement) ||
        !image.dataset.fallback ||
        image.dataset.fallbackUsed === "true"
      ) {
        return;
      }

      image.dataset.fallbackUsed = "true";
      image.src = image.dataset.fallback;
    },
    true,
  );

  // Baca koleksi bernama; migrasikan lagu lama ke koleksi default bila ada.
  const readLibraries = () => {
    const storedLibraries = localStorage.getItem(LIBRARY_KEY);
    if (storedLibraries !== null) {
      const libraries = JSON.parse(storedLibraries);
      if (
        !Array.isArray(libraries) ||
        libraries.some(
          (library) =>
            !library ||
            typeof library.id !== "string" ||
            typeof library.name !== "string" ||
            !Array.isArray(library.tracks) ||
            library.tracks.some(
              (track) =>
                !track ||
                typeof track.id !== "string" ||
                typeof track.title !== "string" ||
                typeof track.artist !== "string",
            ),
        )
      ) {
        throw new Error("Data Library tidak valid.");
      }
      return ensureLikedSongsLibrary(libraries);
    }

    const oldData = localStorage.getItem(LEGACY_LIBRARY_KEY);
    if (oldData === null) return ensureLikedSongsLibrary([]);

    const oldTracks = JSON.parse(oldData);
    if (
      !Array.isArray(oldTracks) ||
      oldTracks.some(
        (track) =>
          !track ||
          typeof track.id !== "string" ||
          typeof track.title !== "string" ||
          typeof track.artist !== "string",
      )
    ) {
      throw new Error("Data Library lama tidak valid.");
    }
    if (!oldTracks.length) return ensureLikedSongsLibrary([]);

    const migratedLibraries = [
      { id: "library-default", name: "Library Saya", tracks: oldTracks },
    ];
    return ensureLikedSongsLibrary(migratedLibraries);
  };

  const writeLibraries = (libraries) => {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(libraries));
  };

  // Pastikan Library sistem Liked Songs selalu tersedia dan tersimpan.
  const ensureLikedSongsLibrary = (libraries) => {
    if (!libraries.some((library) => library.id === "liked-songs")) {
      libraries.unshift({
        id: "liked-songs",
        name: "Liked Songs",
        tracks: [],
        isSystem: true,
      });
      writeLibraries(libraries);
    }
    return libraries;
  };

  const getCoverClass = (cover) =>
    ["cover-violet", "cover-blue", "cover-orange", "cover-green"].includes(
      cover,
    )
      ? cover
      : "cover-violet";

  const renderArtistGrid = () => {
    const artistContent = document.getElementById("artist-content");
    if (!artistContent) return;

    artistContent.innerHTML = `
      <div class="artist-grid">
        ${artists
          .map(
            (artist) => `
              <button class="artist-card" type="button" data-open-artist="${escapeHTML(artist.id)}">
                <img src="${escapeHTML(artist.image || IMAGE_PLACEHOLDERS.artist)}" data-fallback="${IMAGE_PLACEHOLDERS.artist}" alt="Foto ${escapeHTML(artist.name)}" loading="lazy">
                <h2>${escapeHTML(artist.name)}</h2>
                <p>${escapeHTML(artist.genre)}</p>
              </button>
            `,
          )
          .join("")}
      </div>
    `;
  };

  const renderArtistDetail = (artistId) => {
    const artistContent = document.getElementById("artist-content");
    const artist = artists.find((item) => item.id === artistId);
    if (!artistContent || !artist) return;

    artistContent.innerHTML = `
      <button class="text-button" type="button" data-show-artists>&larr; Back to Artists</button>
      <section class="artist-detail">
        <img class="artist-detail-image" src="${escapeHTML(artist.image || IMAGE_PLACEHOLDERS.artist)}" data-fallback="${IMAGE_PLACEHOLDERS.artist}" alt="Foto ${escapeHTML(artist.name)}">
        <div class="artist-detail-info">
          <p class="eyebrow">${escapeHTML(artist.genre)}</p>
          <h2>${escapeHTML(artist.name)}</h2>
          <p>${escapeHTML(artist.bio)}</p>
        </div>
      </section>
      <section class="artist-albums">
        <h2>Albums</h2>
        <div class="album-grid">
          ${artist.albums
            .map(
              (album) => `
                <button class="album-card" type="button" data-album-id="${escapeHTML(album.id)}" data-artist-id="${escapeHTML(artist.id)}">
                  <span class="album-cover ${escapeHTML(album.coverClass)}" aria-hidden="true">
                    <img class="album-cover-image" src="${escapeHTML(album.cover || IMAGE_PLACEHOLDERS.album)}" data-fallback="${IMAGE_PLACEHOLDERS.album}" alt="" loading="lazy">
                    <span class="album-art-title">${escapeHTML(album.title)}</span>
                  </span>
                  <h2>${escapeHTML(album.title)}</h2>
                  <p class="album-meta">${album.year} &middot; ${album.songs.length} lagu</p>
                </button>
              `,
            )
            .join("")}
        </div>
      </section>
    `;
  };

  // Tampilkan koleksi yang sudah dibuat pada sidebar YOUR LIBRARY.
  const renderSidebarLibraries = () => {
    const libraryList = document.getElementById("user-library-list");
    if (!libraryList) return;

    try {
      const libraries = readLibraries();
      libraryList.innerHTML = libraries.length
        ? libraries
            .map(
              (library) => `
                <li class="library-item nav-link" data-target="library" data-library-id="${escapeHTML(library.id)}">
                  <div class="item-thumb"><img class="library-artwork" src="${IMAGE_PLACEHOLDERS.library}" data-fallback="${IMAGE_PLACEHOLDERS.library}" alt=""></div>
                  <div class="item-info">
                    <h4>${escapeHTML(library.name)}</h4>
                    <p>${library.tracks.length} lagu</p>
                  </div>
                </li>
              `,
            )
            .join("")
        : `<li class="library-empty">Belum ada Library</li>`;
    } catch (error) {
      libraryList.innerHTML = `<li class="library-empty is-error">${escapeHTML(error.message)}</li>`;
    }
  };

  // Tampilkan album mock data sebagai grid kartu yang dapat dibuka.
  const renderAlbumGrid = () => {
    const albumContent = document.getElementById("album-content");
    if (!albumContent) return;

    albumContent.innerHTML = `
      <div class="album-grid">
        ${albums
          .map(
            (album) => `
              <button class="album-card" type="button" data-album-id="${escapeHTML(album.id)}">
                <span class="album-cover ${album.cover}" aria-hidden="true">
                  <img class="album-cover-image" src="${escapeHTML(album.coverUrl || IMAGE_PLACEHOLDERS.album)}" data-fallback="${IMAGE_PLACEHOLDERS.album}" alt="" loading="lazy">
                  <span class="album-art-title">${escapeHTML(album.title)}</span>
                </span>
                <h2>${escapeHTML(album.title)}</h2>
                <p class="album-meta">${escapeHTML(album.artist)} &middot; ${album.year}</p>
              </button>
            `,
          )
          .join("")}
      </div>
    `;
  };

  // Tampilkan detail album dengan pilihan koleksi tujuan untuk setiap lagu.
  const renderAlbumDetail = (album, message = "") => {
    const albumContent =
      document.getElementById("album-content") ||
      document.getElementById("artist-content");
    if (!albumContent) return;

    let libraries = [];
    let storageError = "";
    try {
      libraries = readLibraries();
    } catch (error) {
      storageError = error.message;
    }

    albumContent.innerHTML = `
      ${
        activeArtistId
          ? `<button class="text-button" type="button" data-show-artist>&larr; Back to Artist</button>`
          : `<button class="text-button" type="button" data-show-albums>&larr; Back to Albums</button>`
      }
      <div class="album-detail-header">
        <div class="album-cover ${album.cover}" aria-hidden="true">
          <img class="album-cover-image" src="${escapeHTML(album.coverUrl || IMAGE_PLACEHOLDERS.album)}" data-fallback="${IMAGE_PLACEHOLDERS.album}" alt="" loading="lazy">
          <span class="album-art-title">${escapeHTML(album.title)}</span>
        </div>
        <div class="album-detail-info">
          <p>ALBUM &middot; ${album.year}</p>
          <h2>${escapeHTML(album.title)}</h2>
          <p>${escapeHTML(album.artist)} &middot; ${album.tracks.length} lagu</p>
        </div>
      </div>
      <div class="track-list">
        ${album.tracks
          .map((track, index) => {
            return `
              <article class="track-row">
                <img
                  class="track-artwork"
                  src="${escapeHTML(track.artwork || album.coverUrl || IMAGE_PLACEHOLDERS.song)}"
                  data-fallback="${IMAGE_PLACEHOLDERS.song}"
                  alt=""
                  loading="lazy"
                >
                <span class="track-number">${index + 1}</span>
                <div class="track-meta">
                  <h3>${escapeHTML(track.title)}</h3>
                  <p>${escapeHTML(album.artist)}</p>
                </div>
                <div class="track-actions">
                  <span class="track-duration">${escapeHTML(track.duration)}</span>
                  <button class="play-track-button" type="button" data-play-album-track="${escapeHTML(track.id)}">Play</button>
                  <button class="queue-action-button" type="button" data-add-to-queue="${escapeHTML(track.id)}">Add to Queue</button>
                  <label class="sr-only" for="library-target-${escapeHTML(track.id)}">Pilih Library untuk ${escapeHTML(track.title)}</label>
                  <select class="library-target-select" id="library-target-${escapeHTML(track.id)}" data-library-for="${escapeHTML(track.id)}" ${libraries.length ? "" : "disabled"}>
                    <option value="">Pilih Library</option>
                    ${libraries
                      .map(
                        (library) => `
                          <option value="${escapeHTML(library.id)}" ${library.id === activeLibraryId ? "selected" : ""}>${escapeHTML(library.name)}</option>
                        `,
                      )
                      .join("")}
                  </select>
                  <button
                    class="save-track-button"
                    type="button"
                    data-add-track="${escapeHTML(track.id)}"
                    ${libraries.length ? "" : "disabled"}
                  >Add to Library</button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
      <p class="feature-message ${storageError ? "is-error" : ""}" role="status" aria-live="polite">${escapeHTML(storageError || message || (libraries.length ? "" : "Buat Library terlebih dahulu dari halaman Library."))}</p>
    `;
  };

  // Masukkan lagu ke koleksi yang dipilih tanpa menggandakan lagu.
  const addTrackToLibrary = (trackId, libraryId) => {
    const album = albums.find((item) =>
      item.tracks.some((track) => track.id === trackId),
    );
    const track = album?.tracks.find((item) => item.id === trackId);
    if (!album || !track) return;
    if (!libraryId) {
      renderAlbumDetail(album, "Pilih Library tujuan terlebih dahulu.");
      return;
    }

    try {
      const libraries = readLibraries();
      const library = libraries.find((item) => item.id === libraryId);
      if (!library) {
        renderAlbumDetail(album, "Library tujuan tidak ditemukan.");
        return;
      }
      if (library.tracks.some((item) => item.id === track.id)) {
        activeLibraryId = library.id;
        renderAlbumDetail(album, `Lagu ini sudah ada di "${library.name}".`);
        return;
      }

      library.tracks.push({
        ...track,
        artist: album.artist,
        album: album.title,
        year: album.year,
        cover: album.cover,
        artwork: track.artwork || album.coverUrl || "",
      });
      writeLibraries(libraries);
      activeLibraryId = library.id;
      renderSidebarLibraries();
      syncCurrentTrackLike();
      renderAlbumDetail(album, `Lagu ditambahkan ke "${library.name}".`);
    } catch (error) {
      renderAlbumDetail(album, `Gagal menambahkan lagu: ${error.message}`);
      document.querySelector("#album-content .feature-message")?.classList.add("is-error");
    }
  };

  // Render daftar koleksi bernama atau lagu di koleksi yang sedang dibuka.
  const renderLibraryPage = (message = "", isError = false) => {
    const libraryContent = document.getElementById("library-content");
    if (!libraryContent) return;

    let libraries;
    try {
      libraries = readLibraries();
    } catch (error) {
      libraries = [];
      message = `Gagal membaca Library: ${error.message}`;
      isError = true;
    }

    const statusMessage = message
      ? `<p class="feature-message ${isError ? "is-error" : ""}" role="${isError ? "alert" : "status"}" aria-live="polite">${escapeHTML(message)}</p>`
      : "";
    const library = libraries.find((item) => item.id === activeLibraryId);

    if (activeLibraryId && !library) activeLibraryId = null;

    if (library) {
      libraryContent.innerHTML = `
        <button class="text-button" type="button" data-show-libraries>&larr; Semua Library</button>
        <header class="library-detail-header">
          <div class="item-thumb"><img class="library-artwork" src="${IMAGE_PLACEHOLDERS.library}" data-fallback="${IMAGE_PLACEHOLDERS.library}" alt=""></div>
          <div>
            <p class="eyebrow">LIBRARY</p>
            <h2>${escapeHTML(library.name)}</h2>
            <p>${library.tracks.length} lagu</p>
          </div>
        </header>
        ${
          library.tracks.length
            ? `<div class="saved-track-list">
                ${library.tracks
                  .map(
                    (track) => `
                      <article class="saved-track-row">
                        <span class="album-cover ${getCoverClass(track.cover)}" aria-hidden="true">
                          <img class="saved-track-cover-image" src="${escapeHTML(track.artwork || IMAGE_PLACEHOLDERS.song)}" data-fallback="${IMAGE_PLACEHOLDERS.song}" alt="" loading="lazy">
                          <span class="album-art-title">${escapeHTML(track.album || "Library")}</span>
                        </span>
                        <div class="saved-track-meta">
                          <h2>${escapeHTML(track.title)}</h2>
                          <p>${escapeHTML(track.artist)} &middot; ${escapeHTML(track.album || "Album")} (${escapeHTML(track.year || "")})</p>
                        </div>
                        ${
                          track.audioUrl
                            ? `<button class="play-track-button" type="button" data-play-library-track="${escapeHTML(track.id)}" data-from-library="${escapeHTML(library.id)}">Putar</button>`
                            : ""
                        }
                        <button class="remove-track-button" type="button" data-remove-track="${escapeHTML(track.id)}" data-from-library="${escapeHTML(library.id)}">Hapus</button>
                      </article>
                    `,
                  )
                  .join("")}
              </div>`
            : `<p class="empty-library">Library ini masih kosong. Buka Album untuk memilih lagu yang ingin ditambahkan.</p>`
        }
        ${statusMessage}
      `;
      return;
    }

    libraryContent.innerHTML = `
      <form class="create-library-form" id="create-library-form">
        <label for="library-name">Buat Library baru</label>
        <div class="create-library-controls">
          <input id="library-name" name="libraryName" type="text" maxlength="40" placeholder="Contoh: Lagu Favorit" required>
          <button class="create-library-button" type="submit">Buat Library</button>
        </div>
      </form>
      ${statusMessage}
      ${
        libraries.length
          ? `<div class="library-collection-grid">
              ${libraries
              .map(
                  (item) => `
                    <button class="library-collection-card" type="button" data-open-library="${escapeHTML(item.id)}">
                      <span class="collection-icon"><img class="library-artwork" src="${IMAGE_PLACEHOLDERS.library}" data-fallback="${IMAGE_PLACEHOLDERS.library}" alt=""></span>
                      <span class="collection-card-info">
                        <strong>${escapeHTML(item.name)}</strong>
                        <span>${item.tracks.length} lagu</span>
                      </span>
                    </button>
                  `,
              )
              .join("")}
            </div>`
          : `<p class="empty-library">Belum ada Library. Buat Library dengan nama di atas, lalu tambahkan lagu dari halaman Album.</p>`
      }
    `;
  };

  const renderQueuePage = (message = "", isError = false) => {
    const queueContent = document.getElementById("queue-content");
    if (!queueContent) return;

    const statusMessage = message || queueStorageError;
    const statusIsError = isError || Boolean(queueStorageError);
    queueContent.innerHTML = `
      ${statusMessage ? `<p class="feature-message ${statusIsError ? "is-error" : ""}" role="${statusIsError ? "alert" : "status"}" aria-live="polite">${escapeHTML(statusMessage)}</p>` : ""}
      <section class="queue-section" aria-labelledby="queue-now-playing-heading">
        <div class="queue-section-header">
          <h2 id="queue-now-playing-heading">Now Playing</h2>
        </div>
        ${
          queueState.nowPlaying
            ? `<article class="queue-track-row now-playing-row">
                <img class="queue-track-artwork" src="${escapeHTML(queueState.nowPlaying.artwork || IMAGE_PLACEHOLDERS.song)}" data-fallback="${IMAGE_PLACEHOLDERS.song}" alt="" loading="lazy">
                <div class="queue-track-info">
                  <h3>${escapeHTML(queueState.nowPlaying.title)}</h3>
                  <p>${escapeHTML(queueState.nowPlaying.artist)} &middot; ${escapeHTML(queueState.nowPlaying.album)}</p>
                </div>
                <span class="track-duration">${escapeHTML(queueState.nowPlaying.duration)}</span>
              </article>`
            : `<p class="queue-empty">Tidak ada lagu yang sedang diputar.</p>`
        }
      </section>
      <section class="queue-section" aria-labelledby="queue-up-next-heading">
        <div class="queue-section-header">
          <h2 id="queue-up-next-heading">Up Next <span>${queueState.upNext.length}</span></h2>
          <button class="clear-queue-button" type="button" data-clear-queue ${queueState.nowPlaying || queueState.upNext.length ? "" : "disabled"}>Clear Queue</button>
        </div>
        ${
          queueState.upNext.length
            ? `<ol class="queue-track-list">
                ${queueState.upNext
                  .map(
                    (song) => `
                      <li class="queue-track-entry" draggable="true" data-queue-id="${escapeHTML(song.id)}">
                        <button class="queue-track-main" type="button" data-play-queue="${escapeHTML(song.id)}" aria-label="Play ${escapeHTML(song.title)} by ${escapeHTML(song.artist)}">
                          <img class="queue-track-artwork" src="${escapeHTML(song.artwork || IMAGE_PLACEHOLDERS.song)}" data-fallback="${IMAGE_PLACEHOLDERS.song}" alt="" loading="lazy">
                          <span class="queue-track-info">
                            <span class="queue-track-title">${escapeHTML(song.title)}</span>
                            <span class="queue-track-subtitle">${escapeHTML(song.artist)} &middot; ${escapeHTML(song.album)}</span>
                          </span>
                          <span class="track-duration">${escapeHTML(song.duration)}</span>
                        </button>
                        <span class="queue-drag-handle" aria-hidden="true"><i class="fa-solid fa-grip-lines"></i></span>
                        <button class="queue-remove-button" type="button" data-remove-queue="${escapeHTML(song.id)}" aria-label="Remove ${escapeHTML(song.title)} from Queue" title="Remove from Queue">
                          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                      </li>
                    `,
                  )
                  .join("")}
              </ol>`
            : `<p class="queue-empty">Belum ada lagu di Up Next. Tambahkan lagu dari halaman Album.</p>`
        }
      </section>
    `;
  };

  // Buat koleksi bernama agar dapat dipilih dari sidebar dan halaman Album.
  const createLibrary = (name) => {
    try {
      const trimmedName = name.trim();
      if (!trimmedName) {
        renderLibraryPage("Nama Library tidak boleh kosong.", true);
        return;
      }

      const libraries = readLibraries();
      if (
        libraries.some(
          (library) => library.name.toLowerCase() === trimmedName.toLowerCase(),
        )
      ) {
        renderLibraryPage("Nama Library tersebut sudah digunakan.", true);
        return;
      }

      const library = {
        id: `library-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: trimmedName,
        tracks: [],
      };
      libraries.push(library);
      writeLibraries(libraries);
      activeLibraryId = library.id;
      renderSidebarLibraries();
      renderLibraryPage(`Library "${library.name}" berhasil dibuat.`);
    } catch (error) {
      renderLibraryPage(`Gagal membuat Library: ${error.message}`, true);
    }
  };

  // Hapus lagu hanya dari Library tempat lagu tersebut tersimpan.
  const removeTrackFromLibrary = (trackId, libraryId) => {
    try {
      const libraries = readLibraries();
      const library = libraries.find((item) => item.id === libraryId);
      if (!library) throw new Error("Library tidak ditemukan.");

      library.tracks = library.tracks.filter((track) => track.id !== trackId);
      writeLibraries(libraries);
      activeLibraryId = library.id;
      renderSidebarLibraries();
      if (library.id === "liked-songs") syncCurrentTrackLike();
      renderLibraryPage(`Lagu dihapus dari "${library.name}".`);
    } catch (error) {
      renderLibraryPage(`Gagal menghapus lagu: ${error.message}`, true);
    }
  };

  // Terapkan tema dark atau light dan ubah ikon matahari/bulan
  const applyTheme = (theme) => {
    const isLight = theme === "light";
    document.documentElement.setAttribute(
      "data-theme",
      isLight ? "light" : "dark",
    );
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = isLight
        ? `<i class="fa-regular fa-moon"></i>`
        : `<i class="fa-regular fa-sun"></i>`;
    }
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  };

  // Muat tema terakhir yang disimpan user
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");

  // Status pemutar, indeks lagu aktif, seek, dan timer progress
  let isPaused = false;
  let isLiked = false;
  let currentTrack = null;
  let currentQueue = [];
  let isSeeking = false;
  let currentTrackIndex = -1;
  let elapsedSeconds = 0;
  let totalSeconds = 210;
  let timerId = null;
  let timedLyrics = [];
  let activeLyricIndex = -1;
  let lyricsRequestId = 0;

  // Ambil daftar lagu dari kartu lagu yang ada di halaman aktif
  const getTrackElements = () =>
    Array.from(document.querySelectorAll(".trending-card"));

  const parseTrackCard = (card) => {
    const title = card.querySelector("h4")?.textContent.trim() || "Unknown";
    const artist = card.querySelector("p")?.textContent.trim() || "Unknown";
    return {
      id: card.dataset.trackId || `${artist.toLowerCase()}::${title.toLowerCase()}`,
      title,
      artist,
      duration: card.querySelector(".duration")?.textContent.trim() || "3:30",
    };
  };

  const setPlayerLibraryStatus = (message = "", isError = false) => {
    if (!playerLibraryStatus) return;
    playerLibraryStatus.textContent = message;
    playerLibraryStatus.classList.toggle("is-error", isError);
  };

  const setPlayerAudioStatus = (message = "", isError = false) => {
    if (!playerAudioStatus) return;
    playerAudioStatus.textContent = message;
    playerAudioStatus.classList.toggle("is-error", isError);
  };

  const updateLikeButton = (liked) => {
    isLiked = liked;
    if (!npLikeBtn) return;
    npLikeBtn.classList.toggle("liked", isLiked);
    npLikeBtn.setAttribute(
      "aria-pressed",
      isLiked ? "true" : "false",
    );
    npLikeBtn.innerHTML = isLiked
      ? `<i class="fa-solid fa-heart"></i>`
      : `<i class="fa-regular fa-heart"></i>`;
  };

  // Sinkronkan ikon hati dengan isi Library Liked Songs.
  const syncCurrentTrackLike = () => {
    if (!currentTrack) {
      updateLikeButton(false);
      return;
    }

    try {
      const likedLibrary = readLibraries().find(
        (library) => library.id === "liked-songs",
      );
      updateLikeButton(
        Boolean(
          likedLibrary?.tracks.some((track) => track.id === currentTrack.id),
        ),
      );
    } catch (error) {
      setPlayerLibraryStatus(`Gagal membaca Liked Songs: ${error.message}`, true);
    }
  };

  // Tambah atau hapus lagu aktif dari Library otomatis Liked Songs.
  const toggleCurrentTrackLike = () => {
    if (!currentTrack) return;

    try {
      const libraries = readLibraries();
      const likedLibrary = libraries.find(
        (library) => library.id === "liked-songs",
      );
      if (!likedLibrary) throw new Error("Library Liked Songs tidak ditemukan.");

      const likedIndex = likedLibrary.tracks.findIndex(
        (track) => track.id === currentTrack.id,
      );
      if (likedIndex === -1) {
        likedLibrary.tracks.push(currentTrack);
      } else {
        likedLibrary.tracks.splice(likedIndex, 1);
      }

      writeLibraries(libraries);
      renderSidebarLibraries();
      updateLikeButton(likedIndex === -1);
      setPlayerLibraryStatus(
        likedIndex === -1
          ? "Lagu ditambahkan ke Liked Songs."
          : "Lagu dihapus dari Liked Songs.",
      );
    } catch (error) {
      setPlayerLibraryStatus(`Gagal memperbarui Liked Songs: ${error.message}`, true);
    }
  };

  // Isi pilihan koleksi pada pemutar lagu.
  const openPlayerLibraryPicker = () => {
    if (!playerLibraryPicker || !playerLibrarySelect) return;
    playerLibraryPicker.hidden = false;
    npAddToLibraryBtn?.setAttribute("aria-expanded", "true");

    try {
      const libraries = readLibraries();
      playerLibrarySelect.innerHTML = `
        <option value="">Pilih Library</option>
        ${libraries
          .map(
            (library) => `
              <option value="${escapeHTML(library.id)}">${escapeHTML(library.name)}</option>
            `,
          )
          .join("")}
      `;
      setPlayerLibraryStatus(
        currentTrack ? "" : "Putar lagu terlebih dahulu untuk menambahkannya.",
      );
      if (currentTrack) playerLibrarySelect.focus();
    } catch (error) {
      setPlayerLibraryStatus(`Gagal memuat Library: ${error.message}`, true);
    }
  };

  // Simpan lagu yang sedang diputar ke Library pilihan dari pemutar.
  const addCurrentTrackToLibrary = () => {
    if (!currentTrack) {
      setPlayerLibraryStatus("Putar lagu terlebih dahulu.", true);
      return;
    }

    const libraryId = playerLibrarySelect?.value;
    if (!libraryId) {
      setPlayerLibraryStatus("Pilih Library tujuan terlebih dahulu.", true);
      return;
    }

    try {
      const libraries = readLibraries();
      const library = libraries.find((item) => item.id === libraryId);
      if (!library) throw new Error("Library tidak ditemukan.");
      if (library.tracks.some((track) => track.id === currentTrack.id)) {
        setPlayerLibraryStatus(`Lagu sudah ada di "${library.name}".`, true);
        return;
      }

      library.tracks.push(currentTrack);
      writeLibraries(libraries);
      renderSidebarLibraries();
      if (library.id === "liked-songs") syncCurrentTrackLike();
      setPlayerLibraryStatus(`Lagu ditambahkan ke "${library.name}".`);
    } catch (error) {
      setPlayerLibraryStatus(`Gagal menambahkan lagu: ${error.message}`, true);
    }
  };

  // Sinkronkan ikon play/pause di panel penuh maupun mini player
  const syncPlayIcons = () => {
    const iconHtml = isPaused
      ? `<i class="fa-solid fa-play"></i>`
      : `<i class="fa-solid fa-pause"></i>`;
    if (npPlayBtn) npPlayBtn.innerHTML = iconHtml;
    if (miniPlayBtn) miniPlayBtn.innerHTML = iconHtml;
    if (vinylDisc)
      vinylDisc.style.animationPlayState = isPaused ? "paused" : "running";
    if (appLayout) appLayout.classList.toggle("is-paused", isPaused);
  };

  // Ubah teks durasi (misal "3:55") menjadi total detik
  const parseDuration = (str) => {
    const parts = (str || "3:30").split(":");
    const mins = parseInt(parts[0], 10) || 0;
    const secs = parseInt(parts[1], 10) || 0;
    return Math.max(mins * 60 + secs, 1);
  };

  // Ubah angka detik menjadi format menit:detik (misal 94 -> "1:34")
  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const parseLRC = (text) => {
    const entries = [];
    const timestampPattern = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;

    text.split(/\r?\n/).forEach((line) => {
      const timestamps = Array.from(line.matchAll(timestampPattern));
      const lyric = line.replace(timestampPattern, "").trim();
      if (!lyric) return;

      timestamps.forEach((match) => {
        const fraction = match[3] || "";
        entries.push({
          time:
            Number(match[1]) * 60 +
            Number(match[2]) +
            (fraction ? Number(`0.${fraction}`) : 0),
          text: lyric,
        });
      });
    });

    return entries.sort((first, second) => first.time - second.time);
  };

  const updateActiveLyric = (time) => {
    const lyricsContent = document.getElementById("lyrics-content");
    if (!lyricsContent) return;

    let nextIndex = -1;
    for (let index = 0; index < timedLyrics.length; index += 1) {
      if (timedLyrics[index].time > time) break;
      nextIndex = index;
    }

    const lyricLines = lyricsContent.querySelectorAll(".lyric-line");
    lyricLines.forEach((line, index) => {
      line.classList.toggle("is-active", index === nextIndex);
    });

    if (nextIndex !== activeLyricIndex && nextIndex !== -1) {
      lyricLines[nextIndex]?.scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
    }
    activeLyricIndex = nextIndex;
  };

  const renderLyricsPage = async () => {
    const lyricsContent = document.getElementById("lyrics-content");
    const trackInfo = document.getElementById("lyrics-track-info");
    if (!lyricsContent || !trackInfo) return;

    const requestId = ++lyricsRequestId;
    timedLyrics = [];
    activeLyricIndex = -1;

    if (!currentTrack) {
      trackInfo.textContent = "Pilih lagu dari Album untuk melihat liriknya.";
      lyricsContent.innerHTML =
        '<p class="lyrics-message">Belum ada lagu yang diputar.</p>';
      return;
    }

    trackInfo.textContent = `${currentTrack.title} · ${currentTrack.artist}`;
    if (!currentTrack.lyricsUrl) {
      lyricsContent.innerHTML =
        '<p class="lyrics-message">File lirik .lrc belum ditambahkan untuk lagu ini.</p>';
      return;
    }

    lyricsContent.innerHTML =
      '<p class="lyrics-message">Memuat lirik...</p>';
    try {
      const response = await fetch(currentTrack.lyricsUrl);
      if (!response.ok) {
        throw new Error(`Lirik tidak ditemukan (${response.status}).`);
      }

      const entries = parseLRC(await response.text());
      if (requestId !== lyricsRequestId) return;
      timedLyrics = entries;
      lyricsContent.innerHTML = entries.length
        ? entries
            .map(
              (entry) => `<p class="lyric-line">${escapeHTML(entry.text)}</p>`,
            )
            .join("")
        : '<p class="lyrics-message">File .lrc tidak berisi baris lirik bertimestamp.</p>';
      updateActiveLyric(elapsedSeconds);
    } catch (error) {
      if (requestId !== lyricsRequestId) return;
      lyricsContent.innerHTML = `<p class="lyrics-message is-error">Gagal memuat lirik: ${escapeHTML(error.message)}</p>`;
    }
  };

  // Perbarui angka waktu dan lebar garis hijau di panel utama maupun mini player
  const updateProgressUI = () => {
    if (npCurrent) npCurrent.textContent = formatTime(elapsedSeconds);
    const percent = Math.min((elapsedSeconds / totalSeconds) * 100, 100);
    if (npBarFill) npBarFill.style.width = `${percent}%`;
    if (miniBarFill) miniBarFill.style.width = `${percent}%`;
    updateActiveLyric(elapsedSeconds);
  };

  // Hitung posisi klik/geser pada progress bar lalu lompat ke detik tujuan
  const seekToPosition = (clientX) => {
    if (!progressBarBg) return;
    const rect = progressBarBg.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const ratio = rect.width ? clickX / rect.width : 0;

    elapsedSeconds = Math.floor(ratio * totalSeconds);
    if (currentTrack?.audioUrl && audioPlayer.readyState > 0) {
      audioPlayer.currentTime = elapsedSeconds;
    }
    updateProgressUI();
  };

  // Jalankan hitungan waktu tiap 1 detik selama lagu tidak di-pause
  const startTimer = () => {
    clearInterval(timerId);
    timerId = setInterval(() => {
      if (isPaused || isSeeking) return;
      if (elapsedSeconds < totalSeconds) elapsedSeconds += 1;
      updateProgressUI();
      if (elapsedSeconds >= totalSeconds && !playNext()) {
        isPaused = true;
        clearInterval(timerId);
        syncPlayIcons();
      }
    }, 1000);
  };

  // Ambil potongan HTML dari folder pages/ lalu tampilkan di #main-content
  const loadPage = async (pageName) => {
    try {
      const response = await fetch(`pages/${pageName}.html`);
      if (!response.ok) throw new Error(`Halaman ${pageName} belum dibuat`);

      const htmlText = await response.text();
      mainContent.innerHTML = htmlText;

      // Tandai menu navigasi yang sedang aktif di sidebar kiri
      document.querySelectorAll(".main-nav .nav-link").forEach((nav) => {
        nav.classList.remove("active");
        if (nav.getAttribute("data-target") === pageName) {
          nav.classList.add("active");
        }
      });

      // Hubungkan halaman yang perlu dirender dari data mock atau LocalStorage.
      if (pageName === "artist") {
        activeArtistId = null;
        renderArtistGrid();
      }
      if (pageName === "album") {
        activeArtistId = null;
        renderAlbumGrid();
      }
      if (pageName === "library") renderLibraryPage();
      if (pageName === "queue") renderQueuePage();
      if (pageName === "lyrics") renderLyricsPage();
    } catch (error) {
      mainContent.innerHTML = `<div style="padding: 2rem; color: #ff5555;"><h3>Error: ${error.message}</h3></div>`;
    }
  };

  // Set info lagu, reset progress ke 0, buka player, dan mulai timer
  const playTrack = (track, queue = [track], index = -1) => {
    currentTrackIndex = index;
    currentTrack = {
      ...track,
      id: track.id || `${track.artist.toLowerCase()}::${track.title.toLowerCase()}`,
      duration: track.duration || "3:30",
      cover: track.cover || "cover-violet",
    };
    currentQueue = queue.length ? queue : [currentTrack];
    if (npTitle) npTitle.textContent = currentTrack.title;
    if (npArtist) npArtist.textContent = currentTrack.artist;
    if (miniTitle) miniTitle.textContent = currentTrack.title;
    if (miniArtist) miniArtist.textContent = currentTrack.artist;
    if (miniArtwork) {
      miniArtwork.dataset.fallback = IMAGE_PLACEHOLDERS.song;
      miniArtwork.dataset.fallbackUsed = "";
      miniArtwork.src = currentTrack.artwork || IMAGE_PLACEHOLDERS.song;
    }
    try {
      updateQueueState({
        ...queueState,
        nowPlaying: normalizeQueueSong(currentTrack),
      });
    } catch (error) {
      setPlayerAudioStatus(`Gagal menyimpan Queue: ${error.message}`, true);
    }
    if (document.getElementById("queue-content")) renderQueuePage();
    if (npDuration) npDuration.textContent = currentTrack.duration;
    if (playerLibraryPicker) playerLibraryPicker.hidden = true;
    npAddToLibraryBtn?.setAttribute("aria-expanded", "false");
    setPlayerLibraryStatus();
    setPlayerAudioStatus();
    syncCurrentTrackLike();

    elapsedSeconds = 0;
    totalSeconds = parseDuration(currentTrack.duration);
    updateProgressUI();
    if (document.getElementById("lyrics-content")) renderLyricsPage();

    if (appLayout) {
      appLayout.classList.add("is-playing");
      appLayout.classList.remove("is-paused", "is-minimized");
    }

    clearInterval(timerId);
    audioPlayer.pause();
    audioPlayer.removeAttribute("src");
    audioPlayer.load();
    isPaused = Boolean(currentTrack.audioUrl);
    syncPlayIcons();
    if (currentTrack.audioUrl) {
      audioPlayer.src = currentTrack.audioUrl;
      audioPlayer.load();
      audioPlayer.play().catch((error) => {
        isPaused = true;
        syncPlayIcons();
        setPlayerAudioStatus(
          `Gagal memutar audio: ${error.message || "periksa file dan formatnya."}`,
          true,
        );
      });
    } else {
      isPaused = false;
      syncPlayIcons();
      startTimer();
    }
  };

  const addToQueue = (song) => {
    const queuedSong = normalizeQueueSong(song);
    if (queueState.upNext.some((item) => item.id === queuedSong.id)) {
      return false;
    }

    updateQueueState({
      ...queueState,
      upNext: [...queueState.upNext, queuedSong],
    });
    return true;
  };

  const removeFromQueue = (songId) => {
    updateQueueState({
      ...queueState,
      upNext: queueState.upNext.filter((song) => song.id !== songId),
    });
  };

  const moveQueueSong = (songId, targetSongId) => {
    const sourceIndex = queueState.upNext.findIndex(
      (song) => song.id === songId,
    );
    const targetIndex = queueState.upNext.findIndex(
      (song) => song.id === targetSongId,
    );
    if (
      sourceIndex === -1 ||
      targetIndex === -1 ||
      sourceIndex === targetIndex
    ) {
      return;
    }

    const upNext = [...queueState.upNext];
    const [song] = upNext.splice(sourceIndex, 1);
    const insertionIndex =
      sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
    upNext.splice(insertionIndex, 0, song);
    updateQueueState({ ...queueState, upNext });
  };

  const playNext = () => {
    if (!queueState.upNext.length) return false;
    const [nextSong, ...upNext] = queueState.upNext;
    updateQueueState({ ...queueState, upNext });
    playTrack(nextSong, [nextSong], 0);
    return true;
  };

  const playFromQueue = (songId) => {
    const songIndex = queueState.upNext.findIndex(
      (song) => song.id === songId,
    );
    if (songIndex === -1) return false;

    const song = queueState.upNext[songIndex];
    const upNext = queueState.upNext.filter((item) => item.id !== songId);
    updateQueueState({ ...queueState, upNext });
    playTrack(song, [song], 0);
    return true;
  };

  const clearQueue = () => {
    updateQueueState({ nowPlaying: null, upNext: [] });
    clearInterval(timerId);
    audioPlayer.pause();
    audioPlayer.removeAttribute("src");
    audioPlayer.load();
    currentTrack = null;
    currentQueue = [];
    currentTrackIndex = -1;
    elapsedSeconds = 0;
    totalSeconds = 210;
    isPaused = true;
    if (npTitle) npTitle.textContent = "Tidak ada lagu";
    if (npArtist) npArtist.textContent = "";
    if (miniTitle) miniTitle.textContent = "Tidak ada lagu";
    if (miniArtist) miniArtist.textContent = "";
    if (miniArtwork) miniArtwork.src = IMAGE_PLACEHOLDERS.song;
    if (npDuration) npDuration.textContent = "0:00";
    appLayout?.classList.remove("is-playing");
    setPlayerAudioStatus();
    syncCurrentTrackLike();
    syncPlayIcons();
    updateProgressUI();
  };

  // Lompat ke lagu sebelumnya (-1) atau berikutnya (+1)
  const skipTrack = (step) => {
    if (step > 0 && playNext()) return;
    if (!currentQueue.length) return;
    const nextIndex =
      currentTrackIndex === -1
        ? 0
        : (currentTrackIndex + step + currentQueue.length) % currentQueue.length;
    playTrack(currentQueue[nextIndex], currentQueue, nextIndex);
  };

  audioPlayer.addEventListener("loadedmetadata", () => {
    if (!currentTrack?.audioUrl || !Number.isFinite(audioPlayer.duration)) return;
    totalSeconds = audioPlayer.duration;
    if (npDuration) npDuration.textContent = formatTime(totalSeconds);
    updateProgressUI();
  });

  audioPlayer.addEventListener("timeupdate", () => {
    if (!currentTrack?.audioUrl || !Number.isFinite(audioPlayer.duration)) return;
    elapsedSeconds = audioPlayer.currentTime;
    totalSeconds = audioPlayer.duration;
    updateProgressUI();
  });

  audioPlayer.addEventListener("play", () => {
    isPaused = false;
    syncPlayIcons();
  });

  audioPlayer.addEventListener("pause", () => {
    if (!currentTrack?.audioUrl) return;
    isPaused = true;
    syncPlayIcons();
  });

  audioPlayer.addEventListener("ended", () => {
    if (!currentTrack?.audioUrl) return;
    if (playNext()) return;
    isPaused = true;
    elapsedSeconds = totalSeconds;
    updateProgressUI();
    syncPlayIcons();
  });

  audioPlayer.addEventListener("error", () => {
    if (!currentTrack?.audioUrl) return;
    isPaused = true;
    syncPlayIcons();
    setPlayerAudioStatus(
      "Gagal memuat audio. Periksa path file dan format audio yang didukung browser.",
      true,
    );
  });

  // Event klik dan drag pada garis progress untuk pindah menit/detik
  if (progressBarBg) {
    progressBarBg.addEventListener("mousedown", (e) => {
      isSeeking = true;
      seekToPosition(e.clientX);
    });

    document.addEventListener("mousemove", (e) => {
      if (isSeeking) seekToPosition(e.clientX);
    });

    document.addEventListener("mouseup", () => {
      isSeeking = false;
    });

    progressBarBg.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length) seekToPosition(e.touches[0].clientX);
      },
      { passive: true },
    );

    progressBarBg.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length) seekToPosition(e.touches[0].clientX);
      },
      { passive: true },
    );
  }

  // Satu event listener untuk menangani semua aksi klik di halaman
  document.body.addEventListener("click", (e) => {
    // Toggle Dark Mode / Light Mode
    if (e.target.closest("#theme-toggle")) {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      applyTheme(currentTheme === "light" ? "dark" : "light");
      return;
    }

    // Buka form Library dan langsung fokus ke kolom nama.
    if (e.target.closest("[data-create-library-shortcut]")) {
      activeLibraryId = null;
      loadPage("library").then(() => {
        document.getElementById("library-name")?.focus();
      });
      return;
    }

    // Atur koleksi tujuan untuk lagu yang sedang diputar.
    if (e.target.closest("#np-add-to-library")) {
      if (playerLibraryPicker?.hidden) {
        openPlayerLibraryPicker();
      } else if (playerLibraryPicker) {
        playerLibraryPicker.hidden = true;
        npAddToLibraryBtn?.setAttribute("aria-expanded", "false");
      }
      return;
    }

    if (e.target.closest("#player-library-add")) {
      addCurrentTrackToLibrary();
      return;
    }

    // Buka album atau pilih lagu untuk dimasukkan ke Library tertentu.
    const artistCard = e.target.closest("[data-open-artist]");
    if (artistCard) {
      activeArtistId = artistCard.dataset.openArtist;
      renderArtistDetail(activeArtistId);
      return;
    }

    const albumCard = e.target.closest("[data-album-id]");
    const playAlbumTrackButton = e.target.closest("[data-play-album-track]");
    if (playAlbumTrackButton) {
      const album = albums.find((item) =>
        item.tracks.some(
          (track) => track.id === playAlbumTrackButton.dataset.playAlbumTrack,
        ),
      );
      if (!album) return;
      const selectedTrack = album.tracks.find(
        (track) => track.id === playAlbumTrackButton.dataset.playAlbumTrack,
      );
      if (!selectedTrack) return;
      if (!selectedTrack.audioUrl) {
        window.alert(`Memutar: ${selectedTrack.title} — ${album.artist}`);
        return;
      }
      const queue = album.tracks
        .filter((track) => track.audioUrl)
        .map((track) => ({
          ...track,
          artist: album.artist,
          album: album.title,
          year: album.year,
          cover: album.cover,
          artwork: track.artwork || album.coverUrl || IMAGE_PLACEHOLDERS.song,
        }));
      const index = queue.findIndex(
        (track) => track.id === playAlbumTrackButton.dataset.playAlbumTrack,
      );
      if (index !== -1) playTrack(queue[index], queue, index);
      return;
    }

    const addQueueButton = e.target.closest("[data-add-to-queue]");
    if (addQueueButton) {
      const album = albums.find((item) =>
        item.tracks.some(
          (track) => track.id === addQueueButton.dataset.addToQueue,
        ),
      );
      const track = album?.tracks.find(
        (item) => item.id === addQueueButton.dataset.addToQueue,
      );
      if (!album || !track) return;

      try {
        const added = addToQueue({
          ...track,
          artist: album.artist,
          album: album.title,
          year: album.year,
          cover: album.cover,
          artwork: track.artwork || album.coverUrl || IMAGE_PLACEHOLDERS.song,
        });
        renderAlbumDetail(
          album,
          added
            ? `"${track.title}" ditambahkan ke Queue.`
            : `"${track.title}" sudah ada di Up Next.`,
        );
      } catch (error) {
        renderAlbumDetail(album, `Gagal menambahkan lagu ke Queue: ${error.message}`);
        document
          .querySelector("#album-content .feature-message, #artist-content .feature-message")
          ?.classList.add("is-error");
      }
      return;
    }

    const playLibraryTrackButton = e.target.closest("[data-play-library-track]");
    if (playLibraryTrackButton) {
      try {
        const library = readLibraries().find(
          (item) => item.id === playLibraryTrackButton.dataset.fromLibrary,
        );
        const queue = library?.tracks.filter((track) => track.audioUrl) || [];
        const index = queue.findIndex(
          (track) => track.id === playLibraryTrackButton.dataset.playLibraryTrack,
        );
        if (index !== -1) playTrack(queue[index], queue, index);
      } catch (error) {
        setPlayerAudioStatus(`Gagal memuat lagu dari Library: ${error.message}`, true);
      }
      return;
    }

    if (albumCard) {
      const album = albums.find((item) => item.id === albumCard.dataset.albumId);
      if (album) {
        activeArtistId = albumCard.dataset.artistId || null;
        renderAlbumDetail(album);
      }
      return;
    }

    if (e.target.closest("[data-show-artist]")) {
      renderArtistDetail(activeArtistId);
      return;
    }

    if (e.target.closest("[data-show-artists]")) {
      activeArtistId = null;
      renderArtistGrid();
      return;
    }

    if (e.target.closest("[data-show-albums]")) {
      renderAlbumGrid();
      return;
    }

    if (e.target.closest("[data-show-libraries]")) {
      activeLibraryId = null;
      renderLibraryPage();
      return;
    }

    const libraryCard = e.target.closest("[data-open-library]");
    if (libraryCard) {
      activeLibraryId = libraryCard.dataset.openLibrary;
      renderLibraryPage();
      return;
    }

    const addButton = e.target.closest("[data-add-track]");
    if (addButton) {
      const targetSelect = addButton
        .closest(".track-row")
        ?.querySelector("[data-library-for]");
      addTrackToLibrary(addButton.dataset.addTrack, targetSelect?.value || "");
      return;
    }

    const removeButton = e.target.closest("[data-remove-track]");
    if (removeButton) {
      removeTrackFromLibrary(
        removeButton.dataset.removeTrack,
        removeButton.dataset.fromLibrary,
      );
      return;
    }

    const playQueueButton = e.target.closest("[data-play-queue]");
    if (playQueueButton) {
      const song = queueState.upNext.find(
        (item) => item.id === playQueueButton.dataset.playQueue,
      );
      if (!song) return;
      try {
        playFromQueue(song.id);
        renderQueuePage(`Memutar "${song.title}".`);
      } catch (error) {
        renderQueuePage(`Gagal memutar lagu dari Queue: ${error.message}`, true);
      }
      return;
    }

    const removeQueueButton = e.target.closest("[data-remove-queue]");
    if (removeQueueButton) {
      try {
        removeFromQueue(removeQueueButton.dataset.removeQueue);
        renderQueuePage("Lagu dihapus dari Up Next.");
      } catch (error) {
        renderQueuePage(`Gagal menghapus lagu: ${error.message}`, true);
      }
      return;
    }

    if (e.target.closest("[data-clear-queue]")) {
      try {
        clearQueue();
        renderQueuePage("Queue berhasil dikosongkan.");
      } catch (error) {
        renderQueuePage(`Gagal mengosongkan Queue: ${error.message}`, true);
      }
      return;
    }

    // Pindah halaman saat elemen .nav-link diklik
    const link = e.target.closest(".nav-link");
    if (link) {
      e.preventDefault();
      const targetPage = link.getAttribute("data-target");
      if (targetPage) {
        if (targetPage === "library") {
          activeLibraryId = link.dataset.libraryId || null;
        }
        if (
          targetPage === "queue" &&
          window.matchMedia("(max-width: 600px)").matches
        ) {
          appLayout?.classList.add("is-minimized");
        }
        loadPage(targetPage);
      }
      return;
    }

    // Geser daftar Trending Songs ke kanan
    if (e.target.closest("#trending-next")) {
      const carousel = document.getElementById("trending-carousel");
      if (carousel)
        carousel.scrollBy({
          left: carousel.clientWidth + 20,
          behavior: "smooth",
        });
      return;
    }

    // Geser daftar Trending Songs ke kiri
    if (e.target.closest("#trending-prev")) {
      const carousel = document.getElementById("trending-carousel");
      if (carousel)
        carousel.scrollBy({
          left: -(carousel.clientWidth + 20),
          behavior: "smooth",
        });
      return;
    }

    // Putar lagu saat kartu lagu diklik
    const songCard = e.target.closest(".trending-card");
    if (songCard) {
      const cards = getTrackElements();
      const index = cards.indexOf(songCard);
      const queue = cards.map(parseTrackCard);
      playTrack(queue[index], queue, index);
      return;
    }

    // Skip ke lagu berikutnya dari mini player maupun panel utama
    if (e.target.closest("#mini-next") || e.target.closest("#np-next")) {
      skipTrack(1);
      return;
    }

    // Skip ke lagu sebelumnya dari mini player maupun panel utama
    if (e.target.closest("#mini-prev") || e.target.closest("#np-prev")) {
      skipTrack(-1);
      return;
    }

    // Toggle play/pause dari tombol player utama maupun mini player
    if (e.target.closest("#np-play") || e.target.closest("#mini-play")) {
      if (currentTrack?.audioUrl) {
        if (audioPlayer.paused) {
          audioPlayer.play().catch((error) => {
            setPlayerAudioStatus(
              `Gagal memutar audio: ${error.message || "periksa file dan formatnya."}`,
              true,
            );
          });
        } else {
          audioPlayer.pause();
        }
        return;
      }
      isPaused = !isPaused;
      syncPlayIcons();
      return;
    }

    // Simpan atau hapus lagu aktif pada Library Liked Songs.
    if (e.target.closest("#np-like") && npLikeBtn) {
      toggleCurrentTrackLike();
      return;
    }

    // Minimize player penuh ke mini player di bawah (lagu tetap berjalan)
    if (e.target.closest("#np-close")) {
      appLayout?.classList.add("is-minimized");
      return;
    }

    // Buka kembali player penuh saat area info mini player diklik
    if (e.target.closest("#mini-player-expand")) {
      appLayout?.classList.remove("is-minimized");
    }
  });

  let draggedQueueSongId = null;
  document.body.addEventListener("dragstart", (e) => {
    const queueEntry = e.target.closest(".queue-track-entry");
    if (!queueEntry) return;

    draggedQueueSongId = queueEntry.dataset.queueId;
    queueEntry.classList.add("is-dragging");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", draggedQueueSongId);
    }
  });

  document.body.addEventListener("dragover", (e) => {
    const queueEntry = e.target.closest(".queue-track-entry");
    if (!draggedQueueSongId || !queueEntry) return;

    e.preventDefault();
    document
      .querySelectorAll(".queue-track-entry.is-drop-target")
      .forEach((entry) => entry.classList.remove("is-drop-target"));
    queueEntry.classList.add("is-drop-target");
  });

  document.body.addEventListener("drop", (e) => {
    const targetEntry = e.target.closest(".queue-track-entry");
    if (!targetEntry || !draggedQueueSongId) return;

    e.preventDefault();
    const songId =
      e.dataTransfer?.getData("text/plain") || draggedQueueSongId;
    try {
      moveQueueSong(songId, targetEntry.dataset.queueId);
      renderQueuePage();
    } catch (error) {
      renderQueuePage(`Gagal mengatur Queue: ${error.message}`, true);
    }
  });

  document.body.addEventListener("dragend", () => {
    draggedQueueSongId = null;
    document
      .querySelectorAll(
        ".queue-track-entry.is-dragging, .queue-track-entry.is-drop-target",
      )
      .forEach((entry) => {
        entry.classList.remove("is-dragging", "is-drop-target");
      });
  });

  // Tangani form pembuatan Library tanpa memuat ulang seluruh aplikasi.
  document.body.addEventListener("submit", (e) => {
    const form = e.target.closest("#create-library-form");
    if (!form) return;

    e.preventDefault();
    createLibrary(form.elements.libraryName.value);
  });

  if (queueState.nowPlaying) {
    currentTrack = queueState.nowPlaying;
    currentQueue = [currentTrack];
    currentTrackIndex = 0;
    isPaused = true;
    if (npTitle) npTitle.textContent = currentTrack.title;
    if (npArtist) npArtist.textContent = currentTrack.artist;
    if (miniTitle) miniTitle.textContent = currentTrack.title;
    if (miniArtist) miniArtist.textContent = currentTrack.artist;
    if (miniArtwork) miniArtwork.src = currentTrack.artwork || IMAGE_PLACEHOLDERS.song;
    totalSeconds = parseDuration(currentTrack.duration);
    if (npDuration) npDuration.textContent = currentTrack.duration;
    appLayout?.classList.add("is-playing", "is-paused");
    if (currentTrack.audioUrl) {
      audioPlayer.src = currentTrack.audioUrl;
      audioPlayer.load();
    } else {
      startTimer();
    }
    syncPlayIcons();
    syncCurrentTrackLike();
    updateProgressUI();
  }

  renderSidebarLibraries();

  // Tampilkan halaman home saat web pertama kali dibuka
  loadPage("home");
});
