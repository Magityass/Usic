// Jalankan kode setelah struktur HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  const mainContent = document.getElementById("main-content");
  const appLayout = document.getElementById("app-layout");
  const npTitle = document.getElementById("np-title");
  const npArtist = document.getElementById("np-artist");
  const miniTitle = document.getElementById("mini-title");
  const miniArtist = document.getElementById("mini-artist");
  const miniArtwork = document.getElementById("mini-artwork");
  const npCurrent = document.getElementById("np-current");
  const npDuration = document.getElementById("np-duration");
  const npBackgroundArtwork = document.getElementById("np-background-artwork");
  const npBarFill = document.getElementById("np-bar-fill");
  const miniBarFill = document.getElementById("mini-bar-fill");
  const progressBarBg = document.querySelector(".np-bar-bg");
  const npPlayBtn = document.getElementById("np-play");
  const npAutoplayBtn = document.getElementById("np-autoplay");
  const miniPlayBtn = document.getElementById("mini-play");
  const npLikeBtn = document.getElementById("np-like");
  const npAddToLibraryBtn = document.getElementById("np-add-to-library");
  const playerLibraryPicker = document.getElementById("player-library-picker");
  const playerLibrarySelect = document.getElementById("player-library-select");
  const playerLibraryStatus = document.getElementById("player-library-status");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const playerAudioStatus = document.getElementById("player-audio-status");
  const globalSearchInput = document.getElementById("global-search-input");
  const globalSearchClear = document.getElementById("global-search-clear");
  const globalSearchDropdown = document.getElementById(
    "global-search-dropdown",
  );
  const audioPlayer = new Audio();
  audioPlayer.preload = "metadata";
  const syncSearchClearButton = () => {
    if (globalSearchClear) {
      globalSearchClear.hidden = !globalSearchInput?.value;
    }
  };
  globalSearchInput?.addEventListener("input", () => {
    syncSearchClearButton();
    renderGlobalSearchPreview();
  });
  globalSearchInput?.addEventListener("focus", () =>
    renderGlobalSearchPreview(),
  );
  globalSearchInput?.addEventListener("blur", (event) => {
    if (!globalSearchDropdown?.contains(event.relatedTarget)) {
      closeGlobalSearchPreview();
    }
  });
  globalSearchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeGlobalSearchPreview();
  });
  syncSearchClearButton();

  const THEME_KEY = "usic_theme";
  const LIBRARY_KEY = "usic_named_libraries";
  const LEGACY_LIBRARY_KEY = "usic_saved_tracks";
  const QUEUE_KEY = "usic_playback_queue";
  const SEARCH_HISTORY_KEY = "usic_search_history";
  const SEARCH_HISTORY_LIMIT = 8;
  const RECENT_TRACKS_KEY = "usic_recent_tracks";
  const AUTOPLAY_KEY = "usic_autoplay";
  const DEMO_AUTH_KEY = "usic_demo_user";
  const RECENT_TRACKS_LIMIT = 30;
  const JUMP_BACK_PAGE_SIZE_MOBILE = 6;
  const JUMP_BACK_PAGE_SIZE_TABLET = 8;
  const JUMP_BACK_PAGE_SIZE_DESKTOP = 10;
  const IMAGE_PLACEHOLDERS = {
    song: "assets/images/placeholders/song.svg",
    album: "assets/images/placeholders/album.svg",
    library: "assets/images/placeholders/library.svg",
    artist: "assets/images/placeholders/artist.svg",
  };
  const syncPlayerArtwork = (
    artwork,
    fallbackArtwork = IMAGE_PLACEHOLDERS.song,
  ) => {
    const source = artwork || fallbackArtwork;
    [miniArtwork, npBackgroundArtwork].forEach((image) => {
      if (!image) return;
      image.dataset.fallback = fallbackArtwork;
      image.dataset.fallbackUsed = "";
      image.src = source;
    });
  };
  const LIBRARY_LOGO_PRESETS = [
    { id: "library", label: "Default", src: IMAGE_PLACEHOLDERS.library },
    { id: "song", label: "Song", src: IMAGE_PLACEHOLDERS.song },
    { id: "album", label: "Album", src: IMAGE_PLACEHOLDERS.album },
    { id: "artist", label: "Artist", src: IMAGE_PLACEHOLDERS.artist },
  ];
  let activeLibraryId = null;
  let isLibraryCreateOpen = false;
  let activeArtistId = null;
  let activeSearchQuery = "";
  let activeSearchMood = null;
  let searchHistoryError = "";
  let jumpBackPage = 0;
  let jumpBackPageCount = 1;
  let isAutoplayEnabled = localStorage.getItem(AUTOPLAY_KEY) !== "false";
  const getJumpBackPageSize = () => {
    if (window.matchMedia("(max-width: 600px)").matches) {
      return JUMP_BACK_PAGE_SIZE_MOBILE;
    }
    if (window.matchMedia("(max-width: 1024px)").matches) {
      return JUMP_BACK_PAGE_SIZE_TABLET;
    }
    return JUMP_BACK_PAGE_SIZE_DESKTOP;
  };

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
            {
              id: "pulang-perlahan",
              title: "Pulang Perlahan",
              duration: "4:05",
            },
            { id: "satu-kota", title: "Satu Kota", duration: "3:28" },
            {
              id: "bintang-di-atap",
              title: "Bintang di Atap",
              duration: "3:56",
            },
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
            {
              id: "jarak-yang-dekat",
              title: "Jarak yang Dekat",
              duration: "4:03",
            },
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
      id: "tulus",
      name: "Tulus",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=85",
      genre: "Indonesian Pop",
      bio: "Tulus menghadirkan lagu pop Indonesia yang hangat, personal, dan mudah dikenang.",
      albums: [
        {
          id: "manusia",
          title: "Manusia",
          cover:
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-orange",
          year: 2022,
          songs: [
            {
              id: "jatuh-suka",
              title: "Jatuh Suka",
              duration: "3:55",
              audioUrl:
                "assets/audio/TULUS - Jatuh Suka (Official Music Video).mp3",
              lyricsUrl: "assets/lyrics/Tulus - Jatuh Suka.lrc",
            },
          ],
        },
      ],
    },
    {
      id: "denny-caknan",
      name: "Denny Caknan",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=85",
      genre: "Dangdut Pop",
      bio: "Denny Caknan dikenal lewat lagu-lagu Jawa dan dangdut pop yang dekat dengan pendengar.",
      albums: [
        {
          id: "negoro-angin",
          title: "Negoro Angin",
          cover:
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-green",
          year: 2024,
          songs: [
            {
              id: "negoro-angin",
              title: "Negoro Angin",
              duration: "5:12",
              audioUrl:
                "assets/audio/DENNY CAKNAN - NEGORO ANGIN LIRIK DAN TERJEMAHAN.mp3",
              lyricsUrl: "assets/lyrics/Denny Caknan - Negoro Angin.lrc",
            },
          ],
        },
      ],
    },
    {
      id: "taylor-swift",
      name: "Taylor Swift",
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=85",
      genre: "Country Pop",
      bio: "Taylor Swift adalah penyanyi dan penulis lagu yang dikenal lewat cerita liriknya.",
      albums: [
        {
          id: "fearless-taylor-version",
          title: "Fearless (Taylor's Version)",
          cover:
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=85",
          coverClass: "cover-violet",
          year: 2021,
          songs: [
            {
              id: "love-story-taylor-version",
              title: "Love Story (Taylor's Version)",
              duration: "3:55",
              audioUrl:
                "assets/audio/Taylor Swift - Love Story (Taylor’s Version) [Official Lyric Video].mp3",
              lyricsUrl:
                "assets/lyrics/Taylor Swift - Love Story (Taylor’s Version).lrc",
            },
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
            {
              id: "sanitarium",
              title: "Welcome Home (Sanitarium)",
              duration: "6:27",
            },
            {
              id: "disposable-heroes",
              title: "Disposable Heroes",
              duration: "8:16",
            },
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
            {
              id: "fight-fire-with-fire",
              title: "Fight Fire with Fire",
              duration: "4:45",
            },
            {
              id: "ride-the-lightning-title",
              title: "Ride the Lightning",
              duration: "6:37",
            },
            {
              id: "for-whom-the-bell-tolls",
              title: "For Whom the Bell Tolls",
              duration: "5:10",
            },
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
              duration: "5:08",
              audioUrl: "assets/audio/Cinema Skrillex.mp3",
              lyricsUrl:
                "assets/lyrics/Benny Benassi - Cinema (Skrillex Radio Edit).lrc",
            },
            { id: "satisfaction", title: "Satisfaction", duration: "4:45" },
            {
              id: "no-matter-what-you-do",
              title: "No Matter What You Do",
              duration: "3:27",
            },
            {
              id: "every-single-day",
              title: "Every Single Day",
              duration: "3:31",
            },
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
            {
              id: "love-is-gonna-save-us",
              title: "Love Is Gonna Save Us",
              duration: "3:33",
            },
            { id: "i-love-my-sex", title: "I Love My Sex", duration: "3:30" },
            { id: "inside-of-me", title: "Inside of Me", duration: "3:58" },
          ],
        },
      ],
    },
  ];

  const getArtistArtwork = (artistIdOrName) => {
    const artistName = String(artistIdOrName || "").toLowerCase();
    return (
      artists.find(
        (artist) =>
          artist.id === artistIdOrName ||
          artist.name.toLowerCase() === artistName,
      )?.image || IMAGE_PLACEHOLDERS.artist
    );
  };
  const getTrackArtistArtwork = (track, artistIdOrName) =>
    getArtistArtwork(artistIdOrName || track?.artistId || track?.artist);
  const getTrackArtwork = (track, artistIdOrName) => {
    const artwork = track?.artwork;
    if (artwork && !artwork.endsWith("/placeholders/song.svg")) {
      return artwork;
    }
    return getTrackArtistArtwork(track, artistIdOrName);
  };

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
  const catalogTracks = albums.flatMap((album) =>
    album.tracks.map((track) => ({
      ...track,
      artist: album.artist,
      artistId: album.artistId,
      album: album.title,
      year: album.year,
      cover: album.cover,
      artwork:
        track.artwork || album.coverUrl || getArtistArtwork(album.artistId),
    })),
  );
  const searchMoods = [
    {
      id: "calm",
      title: "Santai",
      description: "Musik lembut untuk menemani waktu tenang",
      icon: "fa-cloud-sun",
      artists: ["nara", "damar"],
    },
    {
      id: "upbeat",
      title: "Ceria",
      description: "Melodi ringan untuk suasana lebih cerah",
      icon: "fa-sun",
      artists: ["matahari-pagi", "nara"],
    },
    {
      id: "focus",
      title: "Fokus",
      description: "Temani waktu kerja dan berkarya",
      icon: "fa-brain",
      artists: ["damar", "arunika"],
    },
    {
      id: "energy",
      title: "Penuh Energi",
      description: "Riff dan beat untuk menaikkan semangat",
      icon: "fa-bolt",
      artists: ["metallica", "benny-benassi"],
    },
  ];
  const searchTrendingTracks = [
    "cinema-skrillex-radio-edit",
    "langit-sore",
    "master-of-puppets",
    "jatuh-suka",
    "negoro-angin",
    "love-story-taylor-version",
    "mulai-lagi",
    "akar",
    "ruang-kecil",
    "able-to-love",
    "bintang-di-atap",
  ]
    .map((trackId) => catalogTracks.find((track) => track.id === trackId))
    .filter(Boolean);
  const readSearchHistory = () => {
    const storedHistory = localStorage.getItem(SEARCH_HISTORY_KEY);
    if (storedHistory === null) return [];

    const history = JSON.parse(storedHistory);
    if (
      !Array.isArray(history) ||
      history.some((query) => typeof query !== "string")
    ) {
      throw new Error("Data riwayat pencarian tidak valid.");
    }
    return history
      .map((query) => query.trim())
      .filter(Boolean)
      .slice(0, SEARCH_HISTORY_LIMIT);
  };
  const saveSearchHistory = (query) => {
    const normalizedQuery = query.trim();
    if (!normalizedQuery) return;

    try {
      const history = readSearchHistory().filter(
        (item) =>
          item.toLocaleLowerCase() !== normalizedQuery.toLocaleLowerCase(),
      );
      localStorage.setItem(
        SEARCH_HISTORY_KEY,
        JSON.stringify(
          [normalizedQuery, ...history].slice(0, SEARCH_HISTORY_LIMIT),
        ),
      );
      searchHistoryError = "";
    } catch (error) {
      searchHistoryError = `Riwayat pencarian tidak tersimpan: ${error.message}`;
    }
  };
  const closeGlobalSearchPreview = () => {
    if (globalSearchDropdown) globalSearchDropdown.hidden = true;
  };
  const renderGlobalSearchPreview = () => {
    if (!globalSearchDropdown || !globalSearchInput) return;

    const query = globalSearchInput.value.trim();
    let previewContent = "";
    if (query) {
      const normalizedQuery = query.toLocaleLowerCase();
      const matchingTracks = catalogTracks
        .filter((track) =>
          [track.title, track.artist, track.album]
            .join(" ")
            .toLocaleLowerCase()
            .includes(normalizedQuery),
        )
        .slice(0, 3)
        .map((track) => ({
          title: track.title,
          subtitle: `${track.artist} · ${track.album}`,
          type: "Lagu",
          icon: "fa-music",
          query: track.title,
        }));
      const matchingArtists = artists
        .filter((artist) =>
          [artist.name, artist.genre]
            .join(" ")
            .toLocaleLowerCase()
            .includes(normalizedQuery),
        )
        .slice(0, 1)
        .map((artist) => ({
          title: artist.name,
          subtitle: artist.genre,
          type: "Artis",
          icon: "fa-microphone-lines",
          query: artist.name,
        }));
      const matchingAlbums = albums
        .filter((album) =>
          [album.title, album.artist]
            .join(" ")
            .toLocaleLowerCase()
            .includes(normalizedQuery),
        )
        .slice(0, 1)
        .map((album) => ({
          title: album.title,
          subtitle: album.artist,
          type: "Album",
          icon: "fa-compact-disc",
          query: album.title,
        }));
      const matches = [
        ...matchingTracks,
        ...matchingArtists,
        ...matchingAlbums,
      ];
      previewContent = matches.length
        ? matches
            .map(
              (match) => `
                <button class="search-preview-item" type="button" role="option" data-search-preview="${escapeHTML(match.query)}">
                  <i class="fa-solid ${match.icon}" aria-hidden="true"></i>
                  <span class="search-preview-copy">
                    <strong>${escapeHTML(match.title)}</strong>
                    <small>${escapeHTML(match.subtitle)}</small>
                  </span>
                  <span class="search-preview-type">${match.type}</span>
                </button>
              `,
            )
            .join("")
        : '<p class="search-dropdown-empty">Tidak ada hasil yang cocok.</p>';
      previewContent = `<p class="search-dropdown-heading">Pratinjau hasil</p>${previewContent}`;
    } else {
      try {
        const history = readSearchHistory();
        previewContent = history.length
          ? `
              <div class="search-dropdown-heading">
                <span>Riwayat pencarian</span>
                <button class="search-dropdown-clear" type="button" data-clear-search-history>Hapus</button>
              </div>
              ${history
                .map(
                  (item) => `
                    <button class="search-history-item" type="button" role="option" data-search-preview="${escapeHTML(item)}">
                      <i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>
                      <span>${escapeHTML(item)}</span>
                    </button>
                  `,
                )
                .join("")}
            `
          : `
              <p class="search-dropdown-heading">Riwayat pencarian</p>
              <p class="search-dropdown-empty">Pencarian terbaru akan muncul di sini.</p>
            `;
      } catch (error) {
        searchHistoryError = `Riwayat pencarian tidak dapat dibaca: ${error.message}`;
        previewContent = "";
      }
    }

    if (searchHistoryError) {
      previewContent += `<p class="search-dropdown-error" role="status">${escapeHTML(searchHistoryError)}</p>`;
    }
    globalSearchDropdown.innerHTML = previewContent;
    globalSearchDropdown.hidden = false;
  };
  const createAlbumQueue = (album) =>
    album.tracks.map((track) => ({
      ...track,
      artist: album.artist,
      album: album.title,
      year: album.year,
      cover: album.cover,
      artwork:
        track.artwork || album.coverUrl || getArtistArtwork(album.artistId),
    }));
  const shuffleTracks = (tracks) => {
    const shuffledTracks = [...tracks];
    for (let index = shuffledTracks.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffledTracks[index], shuffledTracks[randomIndex]] = [
        shuffledTracks[randomIndex],
        shuffledTracks[index],
      ];
    }
    return shuffledTracks;
  };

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

  const renderTrackMenu = (trackId = "") => `
    <div class="track-menu">
      <button class="track-menu-toggle" type="button" data-track-menu-toggle aria-label="Opsi lagu" aria-haspopup="true" aria-expanded="false" title="Opsi lainnya">
        <i class="fa-solid fa-ellipsis-vertical" aria-hidden="true"></i>
      </button>
      <div class="track-menu-popover" role="menu" hidden>
        <button class="track-menu-action" type="button" role="menuitem" data-play-next="${escapeHTML(trackId)}">Putar setelah ini</button>
        <button class="track-menu-action" type="button" role="menuitem" data-add-to-queue="${escapeHTML(trackId)}">Tambah ke Queue</button>
        <div class="track-menu-library">
          <button class="track-menu-action" type="button" role="menuitem" data-toggle-library-picker data-track-menu-id="${escapeHTML(trackId)}" aria-haspopup="menu" aria-expanded="false">Tambah ke Library</button>
          <div class="track-menu-library-picker" data-track-library-picker role="menu" aria-label="Pilih Library" hidden></div>
        </div>
      </div>
    </div>
  `;

  const renderTrackLikeButton = (trackId, isLiked) => `
    <button
      class="track-like-button${isLiked ? " is-liked" : ""}"
      type="button"
      data-toggle-track-like="${escapeHTML(trackId)}"
      aria-label="${isLiked ? "Hapus dari" : "Tambahkan ke"} Liked Songs"
      aria-pressed="${isLiked}"
      title="${isLiked ? "Hapus dari" : "Tambahkan ke"} Liked Songs"
    >
      <i class="fa-${isLiked ? "solid" : "regular"} fa-heart" aria-hidden="true"></i>
    </button>
  `;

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

  const readRecentlyPlayed = () => {
    const storedTracks = localStorage.getItem(RECENT_TRACKS_KEY);
    if (storedTracks === null) return [];

    const parsedTracks = JSON.parse(storedTracks);
    if (!Array.isArray(parsedTracks)) {
      throw new Error("Data riwayat pemutaran tidak valid.");
    }
    return parsedTracks.map(normalizeQueueSong).slice(0, RECENT_TRACKS_LIMIT);
  };

  const rememberTrack = (track) => {
    const normalizedTrack = normalizeQueueSong(track);
    const recentTracks = readRecentlyPlayed().filter(
      (item) => item.id !== normalizedTrack.id,
    );
    recentTracks.unshift(normalizedTrack);
    localStorage.setItem(
      RECENT_TRACKS_KEY,
      JSON.stringify(recentTracks.slice(0, RECENT_TRACKS_LIMIT)),
    );
    jumpBackPage = 0;
    renderJumpBackIn();
    renderJumpBackAllPage();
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

  const writeQueueState = () => {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queueState));
    queueStorageError = "";
    renderPlayerNowPlaying();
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
            (library.artwork !== undefined &&
              typeof library.artwork !== "string") ||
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

  const renderTrendingArtists = () => {
    const carousel = document.getElementById("trending-artists-carousel");
    if (!carousel) return;

    carousel.innerHTML = artists
      .map(
        (artist) => `
          <button class="trending-artist-card" type="button" data-open-artist="${escapeHTML(artist.id)}">
            <img
              src="${escapeHTML(artist.image || IMAGE_PLACEHOLDERS.artist)}"
              data-fallback="${IMAGE_PLACEHOLDERS.artist}"
              alt="Foto ${escapeHTML(artist.name)}"
              loading="lazy"
            >
            <h3>${escapeHTML(artist.name)}</h3>
            <p>${escapeHTML(artist.genre)}</p>
          </button>
        `,
      )
      .join("");
  };

  const renderArtistDetail = (artistId) => {
    const artistContent = document.getElementById("artist-content");
    const artist = artists.find((item) => item.id === artistId);
    if (!artistContent || !artist) return;

    artistContent.innerHTML = `
      <button class="back-button" type="button" data-show-artists><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span>Back to Artists</span></button>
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

  const renderJumpCard = (track) => `
    <button class="jump-card" type="button" data-play-recent="${escapeHTML(track.id)}">
      <span class="jump-thumb">
        <img src="${escapeHTML(getTrackArtwork(track))}" data-fallback="${escapeHTML(getTrackArtistArtwork(track))}" alt="" loading="lazy">
      </span>
      <span class="jump-info">
        <h4>${escapeHTML(track.title)}</h4>
        <p>${escapeHTML(track.artist)}</p>
      </span>
    </button>
  `;

  const renderJumpBackIn = () => {
    const recentContent = document.getElementById("jump-back-grid");
    if (!recentContent) return;

    const controls = document.getElementById("jump-back-controls");
    const previousButton = controls?.querySelector("[data-jump-back-prev]");
    const nextButton = controls?.querySelector("[data-jump-back-next]");
    const pageLabel = document.getElementById("jump-back-page");

    try {
      const tracks = readRecentlyPlayed();
      const pageSize = getJumpBackPageSize();
      jumpBackPageCount = Math.max(1, Math.ceil(tracks.length / pageSize));
      jumpBackPage = Math.min(jumpBackPage, jumpBackPageCount - 1);
      if (controls) controls.hidden = jumpBackPageCount <= 1;
      if (previousButton) previousButton.disabled = jumpBackPage === 0;
      if (nextButton) {
        nextButton.disabled = jumpBackPage >= jumpBackPageCount - 1;
      }
      if (pageLabel) {
        pageLabel.textContent = `${jumpBackPage + 1} / ${jumpBackPageCount}`;
      }

      const visibleTracks = tracks.slice(
        jumpBackPage * pageSize,
        (jumpBackPage + 1) * pageSize,
      );
      recentContent.innerHTML = tracks.length
        ? `<div class="jump-grid">
            ${visibleTracks.map(renderJumpCard).join("")}
          </div>`
        : '<p class="empty-library jump-empty">Lagu yang kamu putar akan muncul di sini.</p>';
    } catch (error) {
      jumpBackPage = 0;
      jumpBackPageCount = 1;
      if (controls) controls.hidden = true;
      recentContent.innerHTML = `<p class="empty-library jump-empty is-error">${escapeHTML(error.message)}</p>`;
    }
  };

  let lastJumpBackPageSize = getJumpBackPageSize();
  window.addEventListener("resize", () => {
    const pageSize = getJumpBackPageSize();
    if (pageSize === lastJumpBackPageSize) return;

    lastJumpBackPageSize = pageSize;
    jumpBackPage = 0;
    renderJumpBackIn();
  });

  const renderSearchAlbumCard = (album) => `
    <button class="album-card" type="button" data-open-search-album="${escapeHTML(album.id)}">
      <span class="album-cover ${escapeHTML(getCoverClass(album.cover))}" aria-hidden="true">
        <img class="album-cover-image" src="${escapeHTML(album.coverUrl || IMAGE_PLACEHOLDERS.album)}" data-fallback="${IMAGE_PLACEHOLDERS.album}" alt="" loading="lazy">
        <span class="album-art-title">${escapeHTML(album.title)}</span>
      </span>
      <h2>${escapeHTML(album.title)}</h2>
      <p class="album-meta">${escapeHTML(album.artist)} &middot; ${album.year}</p>
    </button>
  `;

  const renderSearchArtistCard = (artist) => `
    <button class="artist-card" type="button" data-open-artist="${escapeHTML(artist.id)}">
      <img src="${escapeHTML(artist.image || IMAGE_PLACEHOLDERS.artist)}" data-fallback="${IMAGE_PLACEHOLDERS.artist}" alt="Foto ${escapeHTML(artist.name)}" loading="lazy">
      <h2>${escapeHTML(artist.name)}</h2>
      <p>${escapeHTML(artist.genre)}</p>
    </button>
  `;

  const renderSearchTrackRows = (tracks) => {
    const likedTrackIds = getLikedTrackIds();
    return `
      <div class="track-list">
        ${tracks
          .map(
            (track, index) => `
              <article class="track-row">
                <img class="track-artwork" src="${escapeHTML(getTrackArtwork(track))}" data-fallback="${escapeHTML(getTrackArtistArtwork(track))}" alt="" loading="lazy">
                <span class="track-number">${index + 1}</span>
                <div class="track-meta">
                  <h3>${escapeHTML(track.title)}</h3>
                  <p>${escapeHTML(track.artist)} &middot; ${escapeHTML(track.album)}</p>
                </div>
                <div class="track-actions">
                  <span class="track-duration">${escapeHTML(track.duration)}</span>
                  ${renderTrackLikeButton(track.id, likedTrackIds.has(track.id))}
                  <button class="play-track-button" type="button" data-play-album-track="${escapeHTML(track.id)}">Play</button>
                  ${renderTrackMenu(track.id)}
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    `;
  };

  const renderSearchFeatureCard = (track) => `
    <button class="search-featured-card" type="button" data-play-album-track="${escapeHTML(track.id)}">
      <span class="search-featured-cover">
        <img src="${escapeHTML(getTrackArtwork(track))}" data-fallback="${escapeHTML(getTrackArtistArtwork(track))}" alt="" loading="lazy">
        <span class="search-featured-play" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
      </span>
      <span class="search-featured-title">${escapeHTML(track.title)}</span>
      <span class="search-featured-meta">${escapeHTML(track.artist)}</span>
    </button>
  `;

  const renderSearchMoodCard = (mood) => `
    <button class="search-mood-card search-mood-${escapeHTML(mood.id)}" type="button" data-search-mood="${escapeHTML(mood.id)}" aria-pressed="${mood.id === activeSearchMood}">
      <i class="fa-solid ${escapeHTML(mood.icon)}" aria-hidden="true"></i>
      <span class="search-mood-title">${escapeHTML(mood.title)}</span>
      <span class="search-mood-description">${escapeHTML(mood.description)}</span>
    </button>
  `;

  const renderSearchPage = (
    query = activeSearchQuery,
    moodId = activeSearchMood,
  ) => {
    const searchContent = document.getElementById("search-content");
    if (!searchContent) return;

    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) {
      if (moodId) {
        const selectedMood = searchMoods.find((mood) => mood.id === moodId);
        if (selectedMood) {
          const moodTracks = catalogTracks.filter((track) =>
            selectedMood.artists.includes(track.artistId),
          );
          searchContent.innerHTML = `
            <div class="search-results">
              <button class="search-browse-back" type="button" data-clear-search-mood>
                <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                <span>Kembali ke Jelajahi</span>
              </button>
              <section class="search-results-section">
                <div class="search-mood-heading">
                  <div>
                    <p class="eyebrow">DENGARKAN SESUAI MOOD</p>
                    <h2>${escapeHTML(selectedMood.title)}</h2>
                    <p>${escapeHTML(selectedMood.description)}</p>
                  </div>
                </div>
                ${renderSearchTrackRows(moodTracks)}
              </section>
            </div>
          `;
          return;
        }
      }

      searchContent.innerHTML = `
        <div class="search-browse">
          <section class="search-results-section">
            <div class="section-header-large">
              <div>
                <h2>Trending Songs</h2>
                <p>Lagu pilihan untuk mulai didengarkan</p>
              </div>
            </div>
            <div class="search-featured-grid">
              ${searchTrendingTracks.map(renderSearchFeatureCard).join("")}
            </div>
          </section>
          <section class="search-results-section">
            <div class="section-header-large">
              <div>
                <h2>Musik sesuai mood</h2>
                <p>Pilih suasana, temukan lagu yang cocok</p>
              </div>
            </div>
            <div class="search-mood-grid">
              ${searchMoods.map(renderSearchMoodCard).join("")}
            </div>
          </section>
          <section class="search-results-section">
            <div class="section-header-large">
              <div>
                <h2>Jelajahi artis</h2>
                <p>Temukan musik dari berbagai artis</p>
              </div>
            </div>
            <div class="artist-grid">${artists.map(renderSearchArtistCard).join("")}</div>
          </section>
          <section class="search-results-section">
            <div class="section-header-large">
              <div>
                <h2>Album pilihan</h2>
                <p>Kenali cerita di balik setiap lagu</p>
              </div>
            </div>
            <div class="album-grid">${albums.map(renderSearchAlbumCard).join("")}</div>
          </section>
        </div>
      `;
      return;
    }

    const matchingTracks = catalogTracks.filter((track) =>
      [track.title, track.artist, track.album]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
    const matchingAlbums = albums.filter((album) =>
      [album.title, album.artist]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
    const matchingArtists = artists.filter((artist) =>
      [artist.name, artist.genre]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
    const resultCount =
      matchingTracks.length + matchingAlbums.length + matchingArtists.length;

    if (!resultCount) {
      searchContent.innerHTML = `<p class="empty-library">Tidak ada hasil untuk “${escapeHTML(query.trim())}”.</p>`;
      return;
    }
    searchContent.innerHTML = `
      <p class="search-results-summary">${resultCount} hasil untuk “${escapeHTML(query.trim())}”</p>
      <div class="search-results">
        ${
          matchingTracks.length
            ? `
              <section class="search-results-section">
                <h2>Lagu</h2>
                ${renderSearchTrackRows(matchingTracks)}
              </section>
            `
            : ""
        }
        ${
          matchingAlbums.length
            ? `
              <section class="search-results-section">
                <h2>Album</h2>
                <div class="album-grid">
                  ${matchingAlbums.map(renderSearchAlbumCard).join("")}
                </div>
              </section>
            `
            : ""
        }
        ${
          matchingArtists.length
            ? `
              <section class="search-results-section">
                <h2>Artis</h2>
                <div class="artist-grid">
                  ${matchingArtists.map(renderSearchArtistCard).join("")}
                </div>
              </section>
            `
            : ""
        }
      </div>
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
                  <div class="item-thumb"><img class="library-artwork" src="${escapeHTML(library.artwork || library.tracks[0]?.artwork || IMAGE_PLACEHOLDERS.library)}" data-fallback="${IMAGE_PLACEHOLDERS.library}" alt=""></div>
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
    const likedTrackIds = new Set(
      libraries
        .find((library) => library.id === "liked-songs")
        ?.tracks.map((track) => track.id) || [],
    );

    albumContent.innerHTML = `
      ${
        activeArtistId
          ? `<button class="back-button" type="button" data-show-artist><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span>Back to Artist</span></button>`
          : `<button class="back-button" type="button" data-show-albums><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span>Back to Albums</span></button>`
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
          <div class="album-playback-actions">
            <button class="play-track-button" type="button" data-play-album="${escapeHTML(album.id)}">Putar Semua</button>
            <button class="play-track-button" type="button" data-shuffle-album="${escapeHTML(album.id)}">Acak</button>
          </div>
        </div>
      </div>
      <div class="track-list">
        ${album.tracks
          .map((track, index) => {
            return `
              <article class="track-row">
                <img
                  class="track-artwork"
                  src="${escapeHTML(getTrackArtwork(track, album.artistId || album.artist))}"
                  data-fallback="${escapeHTML(getTrackArtistArtwork(track, album.artistId || album.artist))}"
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
                  ${renderTrackLikeButton(track.id, likedTrackIds.has(track.id))}
                  <button class="play-track-button" type="button" data-play-album-track="${escapeHTML(track.id)}">Play</button>
                  ${renderTrackMenu(track.id)}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
      <p class="feature-message ${storageError ? "is-error" : ""}" role="status" aria-live="polite">${escapeHTML(storageError || message || (libraries.length ? "" : "Buat Library terlebih dahulu dari halaman Library."))}</p>
    `;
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
    const likedTrackIds = new Set(
      libraries
        .find((item) => item.id === "liked-songs")
        ?.tracks.map((track) => track.id) || [],
    );

    if (activeLibraryId && !library) activeLibraryId = null;

    if (library) {
      isLibraryCreateOpen = false;
      libraryContent.innerHTML = `
        <button class="back-button" type="button" data-show-libraries><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span>Semua Library</span></button>
        <header class="library-detail-header">
          <div class="item-thumb"><img class="library-artwork" src="${escapeHTML(library.artwork || library.tracks[0]?.artwork || IMAGE_PLACEHOLDERS.library)}" data-fallback="${IMAGE_PLACEHOLDERS.library}" alt=""></div>
          <div>
            <p class="eyebrow">LIBRARY</p>
            <h2>${escapeHTML(library.name)}</h2>
            <p>${library.tracks.length} lagu</p>
          </div>
          ${
            library.id !== "liked-songs" && !library.isSystem
              ? `<div class="library-detail-actions">
                  <button class="library-action-button" type="button" data-rename-library="${escapeHTML(library.id)}">Ganti Nama</button>
                  <button class="library-action-button library-delete-button" type="button" data-delete-library="${escapeHTML(library.id)}">Hapus Library</button>
                </div>`
              : ""
          }
        </header>
        ${
          library.tracks.length
            ? `<div class="saved-track-list">
                ${library.tracks
                  .map(
                    (track) => `
                      <article class="saved-track-row" data-queue-track="${escapeHTML(track.id)}" data-library-id="${escapeHTML(library.id)}">
                        <span class="album-cover ${getCoverClass(track.cover)}" aria-hidden="true">
                          <img class="saved-track-cover-image" src="${escapeHTML(getTrackArtwork(track))}" data-fallback="${escapeHTML(getTrackArtistArtwork(track))}" alt="" loading="lazy">
                          <span class="album-art-title">${escapeHTML(track.album || "Library")}</span>
                        </span>
                        <div class="saved-track-meta">
                          <h2>${escapeHTML(track.title)}</h2>
                          <p>${escapeHTML(track.artist)} &middot; ${escapeHTML(track.album || "Album")} (${escapeHTML(track.year || "")})</p>
                        </div>
                        <button class="play-track-button saved-track-icon-button" type="button" data-play-library-track="${escapeHTML(track.id)}" data-from-library="${escapeHTML(library.id)}" aria-label="Putar ${escapeHTML(track.title)}" title="Putar">
                          <i class="fa-solid fa-play" aria-hidden="true"></i>
                        </button>
                        ${renderTrackLikeButton(track.id, likedTrackIds.has(track.id))}
                        ${renderTrackMenu()}
                        <button class="remove-track-button saved-track-icon-button" type="button" data-remove-track="${escapeHTML(track.id)}" data-from-library="${escapeHTML(library.id)}" aria-label="Hapus ${escapeHTML(track.title)} dari Library" title="Hapus">
                          <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                        </button>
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
      ${
        isLibraryCreateOpen
          ? `<form class="create-library-form" id="create-library-form">
              <label for="library-name">Nama Library</label>
              <input class="library-name-input" id="library-name" name="libraryName" type="text" maxlength="40" placeholder="Contoh: Lagu Favorit" required>
              <div class="library-logo-picker">
                <img
                  class="library-logo-preview"
                  id="library-logo-preview"
                  src="${IMAGE_PLACEHOLDERS.library}"
                  data-fallback="${IMAGE_PLACEHOLDERS.library}"
                  alt="Preview logo default"
                >
                <div class="library-logo-options">
                  <span class="library-logo-label">Pilih logo Library</span>
                  <input id="library-logo-preset" name="libraryArtworkPreset" type="hidden" value="${IMAGE_PLACEHOLDERS.library}">
                  <div class="library-logo-gallery" role="group" aria-label="Pilihan logo Library">
                    ${LIBRARY_LOGO_PRESETS.map(
                      (preset) => `
                        <button
                          class="library-logo-option"
                          type="button"
                          data-library-logo-preset="${preset.id}"
                          aria-label="Pilih logo ${preset.label}"
                          aria-pressed="${preset.id === "library"}"
                        >
                          <img src="${preset.src}" data-fallback="${IMAGE_PLACEHOLDERS.library}" alt="">
                          <span>${preset.label}</span>
                        </button>
                      `,
                    ).join("")}
                  </div>
                  <label for="library-logo-file">Atau unggah logo</label>
                  <input id="library-logo-file" name="libraryArtwork" type="file" accept="image/*">
                  <p id="library-logo-status" role="status" aria-live="polite">Logo Default dipilih</p>
                </div>
              </div>
              <div class="library-form-actions">
                <button class="create-library-button" type="submit">Buat Library</button>
                <button class="library-cancel-button" type="button" data-cancel-create-library>Cancel</button>
              </div>
            </form>`
          : ""
      }
      ${statusMessage}
      <div class="library-collection-grid">
        ${libraries
          .map(
            (item) => `
              <button class="library-collection-card" type="button" data-open-library="${escapeHTML(item.id)}">
                <span class="collection-icon"><img class="library-artwork" src="${escapeHTML(item.artwork || item.tracks[0]?.artwork || IMAGE_PLACEHOLDERS.library)}" data-fallback="${IMAGE_PLACEHOLDERS.library}" alt="" loading="lazy"></span>
                <span class="collection-card-info">
                  <strong>${escapeHTML(item.name)}</strong>
                  <span>${item.tracks.length} songs</span>
                </span>
              </button>
            `,
          )
          .join("")}
        <button class="library-create-card" type="button" data-create-library-shortcut>
          <span class="library-create-card-icon"><i class="fa-solid fa-plus" aria-hidden="true"></i></span>
          <span>Buat Library</span>
        </button>
      </div>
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
                <img class="queue-track-artwork" src="${escapeHTML(getTrackArtwork(queueState.nowPlaying))}" data-fallback="${escapeHTML(getTrackArtistArtwork(queueState.nowPlaying))}" alt="" loading="lazy">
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
                          <img class="queue-track-artwork" src="${escapeHTML(getTrackArtwork(song))}" data-fallback="${escapeHTML(getTrackArtistArtwork(song))}" alt="" loading="lazy">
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
            : ""
        }
      </section>
    `;
  };

  const renderPlayerNowPlaying = () => {
    const nowPlayingContent = document.getElementById(
      "player-now-playing-content",
    );
    if (!nowPlayingContent) return;

    if (queueStorageError) {
      nowPlayingContent.innerHTML = `<p class="feature-message is-error" role="alert">${escapeHTML(queueStorageError)}</p>`;
      return;
    }

    nowPlayingContent.innerHTML = `
      ${
        queueState.nowPlaying
          ? `<div class="player-now-playing-row">
              <img src="${escapeHTML(getTrackArtwork(queueState.nowPlaying))}" data-fallback="${escapeHTML(getTrackArtistArtwork(queueState.nowPlaying))}" alt="">
              <div>
                <h3>${escapeHTML(queueState.nowPlaying.title)}</h3>
                <p>${escapeHTML(queueState.nowPlaying.artist)} &middot; ${escapeHTML(queueState.nowPlaying.album)}</p>
              </div>
            </div>`
          : ""
      }
      ${
        queueState.upNext.length
          ? `<section class="player-up-next" aria-labelledby="player-up-next-heading">
              <h3 id="player-up-next-heading">Up Next</h3>
              <ol class="player-up-next-list">
                ${queueState.upNext
                  .map(
                    (song) => `
                      <li>
                        <button class="player-up-next-track" type="button" data-play-queue="${escapeHTML(song.id)}" aria-label="Play ${escapeHTML(song.title)} by ${escapeHTML(song.artist)}">
                          <img src="${escapeHTML(getTrackArtwork(song))}" data-fallback="${escapeHTML(getTrackArtistArtwork(song))}" alt="" loading="lazy">
                          <span>
                            <strong>${escapeHTML(song.title)}</strong>
                            <small>${escapeHTML(song.artist)} &middot; ${escapeHTML(song.album)}</small>
                          </span>
                        </button>
                      </li>
                    `,
                  )
                  .join("")}
              </ol>
            </section>`
          : ""
      }
    `;
  };

  renderPlayerNowPlaying();

  const readLibraryLogo = (file) => {
    if (!file.type.startsWith("image/")) {
      return Promise.reject(new Error("Pilih file gambar untuk logo Library."));
    }
    if (file.size > 2 * 1024 * 1024) {
      return Promise.reject(new Error("Ukuran logo maksimal 2 MB."));
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener(
        "load",
        () => {
          if (typeof reader.result !== "string") {
            reject(new Error("File logo tidak dapat dibaca."));
            return;
          }
          resolve(reader.result);
        },
        { once: true },
      );
      reader.addEventListener(
        "error",
        () => reject(new Error("Gagal membaca file logo.")),
        { once: true },
      );
      reader.readAsDataURL(file);
    });
  };

  // Buat koleksi bernama agar dapat dipilih dari sidebar dan halaman Album.
  const createLibrary = (name, artwork = IMAGE_PLACEHOLDERS.library) => {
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
        artwork,
      };
      libraries.push(library);
      writeLibraries(libraries);
      activeLibraryId = library.id;
      isLibraryCreateOpen = false;
      renderSidebarLibraries();
      renderLibraryPage(`Library "${library.name}" berhasil dibuat.`);
    } catch (error) {
      renderLibraryPage(`Gagal membuat Library: ${error.message}`, true);
    }
  };

  const renameLibrary = (libraryId, name) => {
    try {
      const trimmedName = name.trim();
      if (!trimmedName) throw new Error("Nama Library tidak boleh kosong.");
      if (trimmedName.length > 40) {
        throw new Error("Nama Library maksimal 40 karakter.");
      }

      const libraries = readLibraries();
      const library = libraries.find((item) => item.id === libraryId);
      if (!library) throw new Error("Library tidak ditemukan.");
      if (library.id === "liked-songs" || library.isSystem) {
        throw new Error("Library sistem tidak dapat diganti namanya.");
      }
      if (
        libraries.some(
          (item) =>
            item.id !== libraryId &&
            item.name.toLowerCase() === trimmedName.toLowerCase(),
        )
      ) {
        throw new Error("Nama Library tersebut sudah digunakan.");
      }

      library.name = trimmedName;
      writeLibraries(libraries);
      renderSidebarLibraries();
      renderLibraryPage(`Nama Library diubah menjadi "${library.name}".`);
    } catch (error) {
      renderLibraryPage(`Gagal mengganti nama Library: ${error.message}`, true);
    }
  };

  const deleteLibrary = (libraryId) => {
    try {
      const libraries = readLibraries();
      const library = libraries.find((item) => item.id === libraryId);
      if (!library) throw new Error("Library tidak ditemukan.");
      if (library.id === "liked-songs" || library.isSystem) {
        throw new Error("Library sistem tidak dapat dihapus.");
      }

      writeLibraries(libraries.filter((item) => item.id !== libraryId));
      activeLibraryId = null;
      isLibraryCreateOpen = false;
      renderSidebarLibraries();
      renderLibraryPage(`Library "${library.name}" berhasil dihapus.`);
    } catch (error) {
      renderLibraryPage(`Gagal menghapus Library: ${error.message}`, true);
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
  let currentPage = "home";
  let pageBeforeLyrics = "home";

  // Ambil daftar lagu dari kartu lagu yang ada di halaman aktif
  const getTrackElements = () =>
    Array.from(document.querySelectorAll(".trending-card"));

  const parseTrackCard = (card) => {
    const title = card.querySelector("h4")?.textContent.trim() || "Unknown";
    const artist = card.querySelector("p")?.textContent.trim() || "Unknown";
    const catalogTrack = card.dataset.trackId
      ? catalogTracks.find((track) => track.id === card.dataset.trackId)
      : null;
    if (catalogTrack) return catalogTrack;
    return {
      id:
        card.dataset.trackId ||
        `${artist.toLowerCase()}::${title.toLowerCase()}`,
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

  const setTrackLikeButtons = (trackId, liked) => {
    document.querySelectorAll("[data-toggle-track-like]").forEach((button) => {
      if (button.dataset.toggleTrackLike !== trackId) return;
      button.classList.toggle("is-liked", liked);
      button.setAttribute("aria-pressed", String(liked));
      button.setAttribute(
        "aria-label",
        `${liked ? "Hapus dari" : "Tambahkan ke"} Liked Songs`,
      );
      button.title = `${liked ? "Hapus dari" : "Tambahkan ke"} Liked Songs`;
      button.innerHTML = `<i class="fa-${liked ? "solid" : "regular"} fa-heart" aria-hidden="true"></i>`;
    });
  };

  const toggleTrackLike = (track) => {
    try {
      const libraries = readLibraries();
      const likedLibrary = libraries.find(
        (library) => library.id === "liked-songs",
      );
      if (!likedLibrary)
        throw new Error("Library Liked Songs tidak ditemukan.");

      const normalizedTrack = normalizeQueueSong(track);
      const likedIndex = likedLibrary.tracks.findIndex(
        (item) => item.id === normalizedTrack.id,
      );
      if (likedIndex === -1) {
        likedLibrary.tracks.push(normalizedTrack);
      } else {
        likedLibrary.tracks.splice(likedIndex, 1);
      }

      writeLibraries(libraries);
      renderSidebarLibraries();
      const isLiked = likedIndex === -1;
      setTrackLikeButtons(normalizedTrack.id, isLiked);
      if (currentTrack?.id === normalizedTrack.id) {
        updateLikeButton(isLiked);
      }
      setPlayerLibraryStatus(
        isLiked
          ? "Lagu ditambahkan ke Liked Songs."
          : "Lagu dihapus dari Liked Songs.",
      );
      if (
        !isLiked &&
        activeLibraryId === "liked-songs" &&
        document.getElementById("library-content")
      ) {
        renderLibraryPage("Lagu dihapus dari Liked Songs.");
      }
    } catch (error) {
      setPlayerLibraryStatus(
        `Gagal memperbarui Liked Songs: ${error.message}`,
        true,
      );
    }
  };

  const addSongToLibrary = (song, libraryId) => {
    const libraries = readLibraries();
    const library = libraries.find((item) => item.id === libraryId);
    if (!library) throw new Error("Library tidak ditemukan.");

    const normalizedTrack = normalizeQueueSong(song);
    if (library.tracks.some((item) => item.id === normalizedTrack.id)) {
      return false;
    }

    library.tracks.push(normalizedTrack);
    writeLibraries(libraries);
    renderSidebarLibraries();
    if (library.id === "liked-songs") {
      setTrackLikeButtons(normalizedTrack.id, true);
      if (currentTrack?.id === normalizedTrack.id) updateLikeButton(true);
    }
    return true;
  };

  const getLikedTrackIds = () => {
    try {
      const likedLibrary = readLibraries().find(
        (library) => library.id === "liked-songs",
      );
      return new Set(likedLibrary?.tracks.map((track) => track.id) || []);
    } catch (error) {
      setPlayerLibraryStatus(
        `Gagal membaca Liked Songs: ${error.message}`,
        true,
      );
      return new Set();
    }
  };

  const setPlayerAudioStatus = (message = "", isError = false) => {
    if (!playerAudioStatus) return;
    playerAudioStatus.textContent = message;
    playerAudioStatus.classList.toggle("is-error", isError);
  };

  const syncAutoplayButton = () => {
    if (!npAutoplayBtn) return;
    npAutoplayBtn.classList.toggle("is-active", isAutoplayEnabled);
    npAutoplayBtn.setAttribute("aria-pressed", String(isAutoplayEnabled));
    npAutoplayBtn.setAttribute(
      "aria-label",
      `Autoplay ${isAutoplayEnabled ? "aktif" : "nonaktif"}`,
    );
    npAutoplayBtn.title = `Autoplay ${isAutoplayEnabled ? "aktif" : "nonaktif"}`;
  };

  const toggleAutoplay = () => {
    const nextState = !isAutoplayEnabled;
    try {
      localStorage.setItem(AUTOPLAY_KEY, String(nextState));
      isAutoplayEnabled = nextState;
      syncAutoplayButton();
      setPlayerAudioStatus(
        `Autoplay ${isAutoplayEnabled ? "diaktifkan" : "dinonaktifkan"}.`,
      );
    } catch (error) {
      setPlayerAudioStatus(
        `Gagal menyimpan pengaturan Autoplay: ${error.message}`,
        true,
      );
    }
  };
  syncAutoplayButton();

  const closeTrackMenus = (exceptMenu = null) => {
    document.querySelectorAll(".track-menu.is-open").forEach((menu) => {
      if (menu === exceptMenu) return;
      menu.classList.remove("is-open");
      menu.classList.remove("opens-right");
      menu.closest(".trending-card")?.classList.remove("is-menu-open");
      menu.querySelector(".track-menu-popover").hidden = true;
      menu
        .querySelector("[data-track-menu-toggle]")
        .setAttribute("aria-expanded", "false");
      const libraryPicker = menu.querySelector("[data-track-library-picker]");
      if (libraryPicker) libraryPicker.hidden = true;
      menu
        .querySelector("[data-toggle-library-picker]")
        ?.setAttribute("aria-expanded", "false");
    });
  };

  const showQueueActionFeedback = (message, isError = false) => {
    if (!mainContent) return;
    let status = document.getElementById("queue-action-status");
    if (!status) {
      status = document.createElement("p");
      status.id = "queue-action-status";
      status.className = "feature-message";
      status.setAttribute("aria-live", "polite");
      mainContent.prepend(status);
    }
    status.textContent = message;
    status.classList.toggle("is-error", isError);
    status.setAttribute("role", isError ? "alert" : "status");
  };

  const getTrackActionSong = (actionButton) => {
    const trackId =
      actionButton.dataset.addToQueue ||
      actionButton.dataset.playNext ||
      actionButton.dataset.addToLibraryMenu ||
      actionButton.dataset.toggleTrackLike;
    const trackRow = actionButton.closest(".track-row");
    const trendingCard = actionButton.closest(".trending-card");
    const savedTrackRow = actionButton.closest(".saved-track-row");

    if (trackRow) {
      const album = albums.find((item) =>
        item.tracks.some((track) => track.id === trackId),
      );
      const track = album?.tracks.find((item) => item.id === trackId);
      if (!album || !track) throw new Error("Lagu tidak ditemukan.");
      return {
        ...track,
        artist: album.artist,
        album: album.title,
        year: album.year,
        cover: album.cover,
        artwork:
          track.artwork || album.coverUrl || getArtistArtwork(album.artistId),
      };
    }

    if (trendingCard) {
      return {
        ...parseTrackCard(trendingCard),
        album: "Single",
        artwork:
          trendingCard.querySelector(".trending-artwork")?.src ||
          IMAGE_PLACEHOLDERS.song,
      };
    }

    if (savedTrackRow) {
      const library = readLibraries().find(
        (item) => item.id === savedTrackRow.dataset.libraryId,
      );
      const song = library?.tracks.find(
        (item) => item.id === savedTrackRow.dataset.queueTrack,
      );
      if (!song) throw new Error("Lagu di Library tidak ditemukan.");
      return song;
    }

    throw new Error("Sumber lagu tidak ditemukan.");
  };

  const updateLikeButton = (liked) => {
    isLiked = liked;
    if (!npLikeBtn) return;
    npLikeBtn.classList.toggle("liked", isLiked);
    npLikeBtn.setAttribute("aria-pressed", isLiked ? "true" : "false");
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
      setPlayerLibraryStatus(
        `Gagal membaca Liked Songs: ${error.message}`,
        true,
      );
    }
  };

  // Tambah atau hapus lagu aktif dari Library otomatis Liked Songs.
  const toggleCurrentTrackLike = () => {
    if (!currentTrack) return;
    toggleTrackLike(currentTrack);
  };

  let playerLibraryCloseTimer = null;
  const closePlayerLibraryPicker = () => {
    clearTimeout(playerLibraryCloseTimer);
    if (!playerLibraryPicker) return;
    playerLibraryPicker.hidden = true;
    npAddToLibraryBtn?.setAttribute("aria-expanded", "false");
    if (playerLibrarySelect) playerLibrarySelect.value = "";
    setPlayerLibraryStatus();
  };

  // Isi pilihan koleksi pada pemutar lagu.
  const openPlayerLibraryPicker = () => {
    if (!playerLibraryPicker || !playerLibrarySelect) return;
    clearTimeout(playerLibraryCloseTimer);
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
      // Tampilkan konfirmasi sebentar, lalu tutup kotaknya
      clearTimeout(playerLibraryCloseTimer);
      playerLibraryCloseTimer = setTimeout(closePlayerLibraryPicker, 700);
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
      const activeLine = lyricLines[nextIndex];
      if (activeLine) {
        const lineRect = activeLine.getBoundingClientRect();
        const containerRect = lyricsContent.getBoundingClientRect();
        const targetTop =
          lyricsContent.scrollTop +
          lineRect.top -
          containerRect.top -
          (lyricsContent.clientHeight - lineRect.height) / 2;

        lyricsContent.scrollTo({
          top: Math.max(0, targetTop),
          behavior: "smooth",
        });
      }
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

    lyricsContent.innerHTML = '<p class="lyrics-message">Memuat lirik...</p>';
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

  const syncDemoProfileButton = () => {
    const name = localStorage.getItem(DEMO_AUTH_KEY)?.trim();
    document.querySelectorAll(".user-profile-pill").forEach((profileButton) => {
      const profileName = profileButton.querySelector("span");
      const avatar = profileButton.querySelector(".avatar-circle");
      if (profileName) profileName.textContent = name || "User";
      profileButton.setAttribute(
        "aria-label",
        name ? `Akun demo ${name}` : "Buka akun",
      );
      if (avatar) {
        avatar.textContent = name ? name.charAt(0).toLocaleUpperCase() : "";
        if (!name) {
          const icon = document.createElement("i");
          icon.className = "fa-regular fa-user";
          avatar.append(icon);
        }
      }
    });
  };

  const renderDemoAuthPage = () => {
    const authContent = document.getElementById("auth-content");
    if (!authContent) return;

    const name = localStorage.getItem(DEMO_AUTH_KEY)?.trim();
    if (name) {
      authContent.innerHTML = `
        <section class="auth-card auth-profile-card">
          <div class="auth-profile-avatar" aria-hidden="true">${escapeHTML(name.charAt(0).toLocaleUpperCase())}</div>
          <p class="eyebrow">AKUN DEMO</p>
          <h2>Halo, ${escapeHTML(name)}</h2>
          <p class="auth-description">Kamu sedang masuk ke Usic dengan akun demo.</p>
          <p class="auth-demo-note">Ini hanya simulasi lokal. Tidak ada akun atau kata sandi yang dikirim ke server.</p>
          <button class="auth-submit-button auth-logout-button" type="button" data-demo-logout>Keluar</button>
          <p class="auth-status" id="demo-auth-status" role="status" aria-live="polite"></p>
        </section>
      `;
    } else {
      authContent.innerHTML = `
        <section class="auth-card">
          <p class="eyebrow">SELAMAT DATANG KEMBALI</p>
          <h2>Masuk ke Usic</h2>
          <p class="auth-description">Gunakan akun demo untuk melihat tampilan profil.</p>
          <form class="auth-form" id="demo-login-form">
            <label for="demo-login-name">Nama pengguna</label>
            <input id="demo-login-name" name="name" type="text" maxlength="40" autocomplete="username" placeholder="Contoh: Alex" required>
            <label for="demo-login-password">Kata sandi</label>
            <input id="demo-login-password" name="password" type="password" autocomplete="current-password" placeholder="Masukkan kata sandi apa saja" required>
            <button class="auth-submit-button" type="submit">Masuk</button>
          </form>
          <p class="auth-social-divider">atau coba login sosial</p>
          <div class="auth-social-buttons" aria-label="Login sosial demo">
            <button class="auth-social-button" type="button" data-demo-provider="Google">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84C3.96 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.15C1.41 8.53 1 10.2 1 12s.41 3.47 1.15 4.94l2.88-2.24.81-.6z"/>
                <path fill="#EA4335" d="M12 5.27c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.8 14.97 1 12 1 7.7 1 3.96 3.47 2.15 7.06L5.84 9.9C6.71 7.3 9.14 5.27 12 5.27z"/>
              </svg>
              <span>Google</span>
            </button>
            <button class="auth-social-button" type="button" data-demo-provider="Facebook">
              <i class="fa-brands fa-facebook-f" aria-hidden="true"></i>
              <span>Facebook</span>
            </button>
            <button class="auth-social-button" type="button" data-demo-provider="Apple">
              <i class="fa-brands fa-apple" aria-hidden="true"></i>
              <span>Apple</span>
            </button>
            <button class="auth-social-button" type="button" data-demo-provider="Microsoft">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path fill="#F25022" d="M1 1h10v10H1z"/>
                <path fill="#7FBA00" d="M13 1h10v10H13z"/>
                <path fill="#00A4EF" d="M1 13h10v10H1z"/>
                <path fill="#FFB900" d="M13 13h10v10H13z"/>
              </svg>
              <span>Microsoft</span>
            </button>
          </div>
          <p class="auth-demo-note">Login ini hanya simulasi: nama disimpan di browser, kata sandi tidak disimpan dan tidak dikirim ke server.</p>
          <p class="auth-status" id="demo-auth-status" role="status" aria-live="polite"></p>
        </section>
      `;
    }
    syncDemoProfileButton();
  };

  // Jalankan hitungan waktu tiap 1 detik selama lagu tidak di-pause
  const startTimer = () => {
    clearInterval(timerId);
    timerId = setInterval(() => {
      if (isPaused || isSeeking) return;
      if (elapsedSeconds < totalSeconds) elapsedSeconds += 1;
      updateProgressUI();
      if (elapsedSeconds >= totalSeconds && !advancePlayback()) {
        isPaused = true;
        clearInterval(timerId);
        syncPlayIcons();
      }
    }, 1000);
  };

  // Pasang menu "..." dan gambar cadangan pada kartu lagu di halaman aktif
  const decorateTrackCards = () => {
    getTrackElements().forEach((card) => {
      if (card.querySelector(".track-menu")) return;
      card.insertAdjacentHTML("beforeend", renderTrackMenu());
      const artwork = card.querySelector(".trending-artwork");
      if (artwork) {
        artwork.dataset.fallback = getTrackArtistArtwork(parseTrackCard(card));
      }
    });
  };

  // Halaman "All Songs": semua kartu Trending Songs dalam bentuk grid
  const renderCategoryPage = () => {
    const categoryContent = document.getElementById("category-content");
    const homeTemplate = document.getElementById("page-home");
    if (!categoryContent || !homeTemplate) return;

    const grid = document.createElement("div");
    grid.className = "category-grid";
    homeTemplate.content.querySelectorAll(".trending-card").forEach((card) => {
      grid.appendChild(card.cloneNode(true));
    });
    categoryContent.replaceChildren(grid);
    decorateTrackCards();
  };

  // Halaman "Jump Back In": seluruh riwayat lagu yang baru diputar
  const renderJumpBackAllPage = () => {
    const allContent = document.getElementById("jump-back-all");
    if (!allContent) return;

    try {
      const tracks = readRecentlyPlayed();
      allContent.innerHTML = tracks.length
        ? `<div class="jump-grid">${tracks.map(renderJumpCard).join("")}</div>`
        : '<p class="empty-library jump-empty">Lagu yang kamu putar akan muncul di sini.</p>';
    } catch (error) {
      allContent.innerHTML = `<p class="empty-library jump-empty is-error">${escapeHTML(error.message)}</p>`;
    }
  };

  // Ambil isi halaman dari <template id="page-..."> di index.html lalu tampilkan di #main-content
  const loadPage = async (pageName) => {
    try {
      const template = document.getElementById(`page-${pageName}`);
      if (!template) throw new Error(`Halaman ${pageName} belum dibuat`);

      const htmlText = template.innerHTML;
      if (pageName === "lyrics" && currentPage !== "lyrics") {
        pageBeforeLyrics = currentPage;
      }
      currentPage = pageName;
      mainContent.innerHTML = htmlText;

      if (pageName === "home") {
        const homeGreeting = document.getElementById("home-greeting");
        const demoUser = localStorage.getItem(DEMO_AUTH_KEY)?.trim();
        if (homeGreeting) {
          homeGreeting.textContent = `Hello, ${demoUser || "User"}!`;
        }
        decorateTrackCards();
        renderJumpBackIn();
        renderTrendingArtists();
      }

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
      if (pageName === "search") renderSearchPage(activeSearchQuery);
      if (pageName === "settings") renderDemoAuthPage();
      if (pageName === "category") renderCategoryPage();
      if (pageName === "jump-back") renderJumpBackAllPage();
    } catch (error) {
      mainContent.innerHTML = `<div style="padding: 2rem; color: var(--text-main);"><h3>Error: ${error.message}</h3></div>`;
    }
  };

  // Set info lagu, reset progress ke 0, buka player, dan mulai timer
  const playTrack = (track, queue = [track], index = -1) => {
    currentTrackIndex = index;
    currentTrack = {
      ...track,
      id:
        track.id ||
        `${track.artist.toLowerCase()}::${track.title.toLowerCase()}`,
      duration: track.duration || "3:30",
      cover: track.cover || "cover-violet",
    };
    currentQueue = queue.length ? queue : [currentTrack];
    if (npTitle) npTitle.textContent = currentTrack.title;
    if (npArtist) npArtist.textContent = currentTrack.artist;
    if (miniTitle) miniTitle.textContent = currentTrack.title;
    if (miniArtist) miniArtist.textContent = currentTrack.artist;
    syncPlayerArtwork(
      getTrackArtwork(currentTrack),
      getTrackArtistArtwork(currentTrack),
    );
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
    try {
      rememberTrack(currentTrack);
    } catch (error) {
      setPlayerAudioStatus(
        `Gagal menyimpan riwayat pemutaran: ${error.message}`,
        true,
      );
    }
    syncCurrentTrackLike();

    elapsedSeconds = 0;
    totalSeconds = parseDuration(currentTrack.duration);
    updateProgressUI();
    if (document.getElementById("lyrics-content")) renderLyricsPage();

    if (appLayout) {
      appLayout.classList.add("is-playing");
      appLayout.classList.remove("is-minimized");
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

  const addToQueue = (song, playNext = false) => {
    const queuedSong = normalizeQueueSong(song);
    const existingIndex = queueState.upNext.findIndex(
      (item) => item.id === queuedSong.id,
    );
    if (playNext) {
      if (existingIndex === 0) return false;
      const upNext = queueState.upNext.filter(
        (item) => item.id !== queuedSong.id,
      );
      updateQueueState({
        ...queueState,
        upNext: [queuedSong, ...upNext],
      });
      return true;
    }

    if (existingIndex !== -1) {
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

  const advancePlayback = () => {
    if (playNext()) return true;

    const nextIndex = currentTrackIndex + 1;
    if (nextIndex < currentQueue.length) {
      playTrack(currentQueue[nextIndex], currentQueue, nextIndex);
      return true;
    }

    if (!isAutoplayEnabled || !catalogTracks.length) return false;

    let recentlyPlayedIds = new Set();
    let historyError = "";
    try {
      recentlyPlayedIds = new Set(
        readRecentlyPlayed().map((track) => track.id),
      );
    } catch (error) {
      historyError = `Gagal membaca riwayat Autoplay: ${error.message}`;
    }

    const unplayedTracks = catalogTracks.filter(
      (track) =>
        track.id !== currentTrack?.id && !recentlyPlayedIds.has(track.id),
    );
    const availableTracks = unplayedTracks.length
      ? unplayedTracks
      : catalogTracks.filter((track) => track.id !== currentTrack?.id);
    if (!availableTracks.length) return false;

    const nextTrack =
      availableTracks[Math.floor(Math.random() * availableTracks.length)];
    playTrack(nextTrack, [nextTrack], 0);
    if (historyError) setPlayerAudioStatus(historyError, true);
    return true;
  };

  const playFromQueue = (songId) => {
    const songIndex = queueState.upNext.findIndex((song) => song.id === songId);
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
    syncPlayerArtwork(IMAGE_PLACEHOLDERS.song);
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
        : (currentTrackIndex + step + currentQueue.length) %
          currentQueue.length;
    playTrack(currentQueue[nextIndex], currentQueue, nextIndex);
  };

  audioPlayer.addEventListener("loadedmetadata", () => {
    if (!currentTrack?.audioUrl || !Number.isFinite(audioPlayer.duration))
      return;
    totalSeconds = audioPlayer.duration;
    if (npDuration) npDuration.textContent = formatTime(totalSeconds);
    updateProgressUI();
  });

  audioPlayer.addEventListener("timeupdate", () => {
    if (!currentTrack?.audioUrl || !Number.isFinite(audioPlayer.duration))
      return;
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
    if (advancePlayback()) return;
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
    if (!e.target.closest(".track-menu")) closeTrackMenus();
    if (!e.target.closest("#global-search-form")) {
      closeGlobalSearchPreview();
    }

    const searchPreviewButton = e.target.closest("[data-search-preview]");
    if (searchPreviewButton) {
      e.preventDefault();
      activeSearchQuery = searchPreviewButton.dataset.searchPreview || "";
      activeSearchMood = null;
      if (globalSearchInput) globalSearchInput.value = activeSearchQuery;
      syncSearchClearButton();
      saveSearchHistory(activeSearchQuery);
      loadPage("search");
      if (searchHistoryError) renderGlobalSearchPreview();
      else closeGlobalSearchPreview();
      return;
    }

    if (e.target.closest("[data-clear-search-history]")) {
      try {
        localStorage.removeItem(SEARCH_HISTORY_KEY);
        searchHistoryError = "";
      } catch (error) {
        searchHistoryError = `Riwayat pencarian tidak dapat dihapus: ${error.message}`;
      }
      renderGlobalSearchPreview();
      return;
    }

    const searchMoodButton = e.target.closest("[data-search-mood]");
    if (searchMoodButton) {
      activeSearchQuery = "";
      activeSearchMood = searchMoodButton.dataset.searchMood;
      renderSearchPage();
      return;
    }

    if (e.target.closest("#global-search-clear")) {
      if (globalSearchInput) {
        globalSearchInput.value = "";
        globalSearchInput.focus();
      }
      activeSearchQuery = "";
      activeSearchMood = null;
      syncSearchClearButton();
      if (currentPage === "search") renderSearchPage();
      renderGlobalSearchPreview();
      return;
    }

    if (e.target.closest("[data-clear-search-mood]")) {
      activeSearchMood = null;
      renderSearchPage();
      return;
    }

    if (e.target.closest("[data-demo-logout]")) {
      try {
        localStorage.removeItem(DEMO_AUTH_KEY);
        renderDemoAuthPage();
      } catch (error) {
        const status = document.getElementById("demo-auth-status");
        if (status) {
          status.textContent = `Gagal keluar: ${error.message}`;
          status.classList.add("is-error");
        }
      }
      return;
    }

    const demoProviderButton = e.target.closest("[data-demo-provider]");
    if (demoProviderButton) {
      const status = document.getElementById("demo-auth-status");
      if (status) {
        status.textContent = `Login ${demoProviderButton.dataset.demoProvider} belum terhubung. Tombol ini hanya demo.`;
        status.classList.remove("is-error");
      }
      return;
    }

    const menuToggle = e.target.closest("[data-track-menu-toggle]");
    if (menuToggle) {
      const menu = menuToggle.closest(".track-menu");
      const popover = menu?.querySelector(".track-menu-popover");
      if (!menu || !popover) return;
      const shouldOpen = popover.hidden;
      closeTrackMenus(menu);
      const menuBounds = menuToggle.getBoundingClientRect();
      const contentBounds = mainContent?.getBoundingClientRect();
      const opensRight =
        contentBounds &&
        contentBounds.right - menuBounds.right >=
          menuBounds.left - contentBounds.left;
      menu.classList.toggle("opens-right", shouldOpen && opensRight);
      const libraryPicker = menu.querySelector("[data-track-library-picker]");
      if (libraryPicker) libraryPicker.hidden = true;
      menu
        .querySelector("[data-toggle-library-picker]")
        ?.setAttribute("aria-expanded", "false");
      popover.hidden = !shouldOpen;
      menu.classList.toggle("is-open", shouldOpen);
      menu
        .closest(".trending-card")
        ?.classList.toggle("is-menu-open", shouldOpen);
      menuToggle.setAttribute("aria-expanded", String(shouldOpen));
      return;
    }

    // Toggle Dark Mode / Light Mode
    if (e.target.closest("#theme-toggle")) {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      applyTheme(currentTheme === "light" ? "dark" : "light");
      return;
    }

    // Buka form Library dan langsung fokus ke kolom nama.
    if (e.target.closest("[data-create-library-shortcut]")) {
      activeLibraryId = null;
      isLibraryCreateOpen = true;
      loadPage("library").then(() => {
        document.getElementById("library-name")?.focus();
      });
      return;
    }

    if (e.target.closest("[data-cancel-create-library]")) {
      isLibraryCreateOpen = false;
      renderLibraryPage();
      return;
    }

    const logoPresetButton = e.target.closest("[data-library-logo-preset]");
    if (logoPresetButton) {
      const preset = LIBRARY_LOGO_PRESETS.find(
        (item) => item.id === logoPresetButton.dataset.libraryLogoPreset,
      );
      if (!preset) return;
      const logoInput = document.getElementById("library-logo-file");
      const selectedPreset = document.getElementById("library-logo-preset");
      const logoPreview = document.getElementById("library-logo-preview");
      const logoStatus = document.getElementById("library-logo-status");
      if (logoInput) logoInput.value = "";
      if (selectedPreset) selectedPreset.value = preset.src;
      if (logoPreview) logoPreview.src = preset.src;
      if (logoStatus) {
        logoStatus.textContent = `Logo ${preset.label} dipilih`;
        logoStatus.classList.remove("is-error");
      }
      document
        .querySelectorAll("[data-library-logo-preset]")
        .forEach((button) => {
          button.setAttribute(
            "aria-pressed",
            String(button === logoPresetButton),
          );
        });
      return;
    }

    // Atur koleksi tujuan untuk lagu yang sedang diputar.
    if (e.target.closest("#np-add-to-library")) {
      if (playerLibraryPicker?.hidden) {
        openPlayerLibraryPicker();
      } else if (playerLibraryPicker) {
        closePlayerLibraryPicker();
      }
      return;
    }

    if (e.target.closest("#player-library-add")) {
      addCurrentTrackToLibrary();
      return;
    }

    if (e.target.closest("[data-jump-back-prev]")) {
      jumpBackPage = Math.max(0, jumpBackPage - 1);
      renderJumpBackIn();
      return;
    }

    if (e.target.closest("[data-jump-back-next]")) {
      jumpBackPage = Math.min(jumpBackPageCount - 1, jumpBackPage + 1);
      renderJumpBackIn();
      return;
    }

    const recentTrackButton = e.target.closest("[data-play-recent]");
    if (recentTrackButton) {
      try {
        const track = readRecentlyPlayed().find(
          (item) => item.id === recentTrackButton.dataset.playRecent,
        );
        if (track) playTrack(track, [track], 0);
        else renderJumpBackIn();
      } catch (error) {
        setPlayerAudioStatus(
          `Gagal memuat riwayat pemutaran: ${error.message}`,
          true,
        );
      }
      return;
    }

    // Buka album atau pilih lagu untuk dimasukkan ke Library tertentu.
    const artistCard = e.target.closest("[data-open-artist]");
    if (artistCard) {
      const artistId = artistCard.dataset.openArtist;
      if (document.getElementById("artist-content")) {
        activeArtistId = artistId;
        renderArtistDetail(artistId);
      } else {
        loadPage("artist").then(() => {
          activeArtistId = artistId;
          renderArtistDetail(artistId);
        });
      }
      return;
    }

    const searchAlbumButton = e.target.closest("[data-open-search-album]");
    if (searchAlbumButton) {
      const album = albums.find(
        (item) => item.id === searchAlbumButton.dataset.openSearchAlbum,
      );
      if (album) {
        activeArtistId = null;
        loadPage("album").then(() => renderAlbumDetail(album));
      }
      return;
    }

    const albumPlaybackButton = e.target.closest(
      "[data-play-album], [data-shuffle-album]",
    );
    if (albumPlaybackButton) {
      const albumId =
        albumPlaybackButton.dataset.playAlbum ||
        albumPlaybackButton.dataset.shuffleAlbum;
      const album = albums.find((item) => item.id === albumId);
      if (!album) return;

      const queue = createAlbumQueue(album);
      const playbackQueue = albumPlaybackButton.hasAttribute(
        "data-shuffle-album",
      )
        ? shuffleTracks(queue)
        : queue;
      if (playbackQueue.length) {
        playTrack(playbackQueue[0], playbackQueue, 0);
      }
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
      const queue = createAlbumQueue(album);
      const index = queue.findIndex(
        (track) => track.id === playAlbumTrackButton.dataset.playAlbumTrack,
      );
      if (index !== -1) playTrack(queue[index], queue, index);
      return;
    }

    const trackLikeButton = e.target.closest("[data-toggle-track-like]");
    if (trackLikeButton) {
      try {
        toggleTrackLike(getTrackActionSong(trackLikeButton));
      } catch (error) {
        setPlayerLibraryStatus(
          `Gagal memperbarui Liked Songs: ${error.message}`,
          true,
        );
      }
      return;
    }

    const playNextButton = e.target.closest("[data-play-next]");
    if (playNextButton) {
      try {
        const song = getTrackActionSong(playNextButton);
        const added = addToQueue(song, true);
        closeTrackMenus();
        showQueueActionFeedback(
          added
            ? `"${song.title}" akan diputar setelah lagu ini.`
            : `"${song.title}" sudah menjadi lagu berikutnya.`,
        );
      } catch (error) {
        closeTrackMenus();
        showQueueActionFeedback(
          `Gagal menjadwalkan lagu berikutnya: ${error.message}`,
          true,
        );
      }
      return;
    }

    const addQueueButton = e.target.closest("[data-add-to-queue]");
    if (addQueueButton) {
      try {
        const song = getTrackActionSong(addQueueButton);
        const added = addToQueue(song);
        closeTrackMenus();
        showQueueActionFeedback(
          added
            ? `"${song.title}" ditambahkan ke Queue.`
            : `"${song.title}" sudah ada di Up Next.`,
        );
      } catch (error) {
        closeTrackMenus();
        showQueueActionFeedback(
          `Gagal menambahkan lagu ke Queue: ${error.message}`,
          true,
        );
      }
      return;
    }

    const addToLibraryMenuButton = e.target.closest(
      "[data-add-to-library-menu]",
    );
    const libraryPickerToggle = e.target.closest(
      "[data-toggle-library-picker]",
    );
    if (libraryPickerToggle) {
      try {
        const picker = libraryPickerToggle.parentElement?.querySelector(
          "[data-track-library-picker]",
        );
        if (!picker) throw new Error("Pilihan Library tidak tersedia.");

        if (picker.hidden) {
          const libraries = readLibraries();
          const trackId = libraryPickerToggle.dataset.trackMenuId || "";
          picker.innerHTML = libraries.length
            ? libraries
                .map(
                  (library) => `
                    <button
                      class="track-menu-library-option"
                      type="button"
                      role="menuitem"
                      data-add-to-library-menu="${escapeHTML(trackId)}"
                      data-library-id="${escapeHTML(library.id)}"
                    >${escapeHTML(library.name)}</button>
                  `,
                )
                .join("")
            : '<p class="track-menu-library-empty">Belum ada Library.</p>';
          picker.hidden = false;
          libraryPickerToggle.setAttribute("aria-expanded", "true");
        } else {
          picker.hidden = true;
          libraryPickerToggle.setAttribute("aria-expanded", "false");
        }
      } catch (error) {
        showQueueActionFeedback(
          `Gagal membuka pilihan Library: ${error.message}`,
          true,
        );
      }
      return;
    }

    if (addToLibraryMenuButton) {
      try {
        const song = getTrackActionSong(addToLibraryMenuButton);
        const selectedLibraryId = addToLibraryMenuButton.dataset.libraryId;
        if (!selectedLibraryId) {
          throw new Error("Pilih Library terlebih dahulu.");
        }
        const added = addSongToLibrary(song, selectedLibraryId);
        closeTrackMenus();
        showQueueActionFeedback(
          added
            ? `"${song.title}" ditambahkan ke Library.`
            : `"${song.title}" sudah ada di Library tersebut.`,
        );
      } catch (error) {
        closeTrackMenus();
        showQueueActionFeedback(
          `Gagal menambahkan lagu ke Library: ${error.message}`,
          true,
        );
      }
      return;
    }

    const playLibraryTrackButton = e.target.closest(
      "[data-play-library-track]",
    );
    if (playLibraryTrackButton) {
      try {
        const library = readLibraries().find(
          (item) => item.id === playLibraryTrackButton.dataset.fromLibrary,
        );
        const queue = library?.tracks || [];
        const index = queue.findIndex(
          (track) =>
            track.id === playLibraryTrackButton.dataset.playLibraryTrack,
        );
        if (index !== -1) playTrack(queue[index], queue, index);
      } catch (error) {
        setPlayerAudioStatus(
          `Gagal memuat lagu dari Library: ${error.message}`,
          true,
        );
      }
      return;
    }

    if (albumCard) {
      const album = albums.find(
        (item) => item.id === albumCard.dataset.albumId,
      );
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
      isLibraryCreateOpen = false;
      renderLibraryPage();
      return;
    }

    const renameLibraryButton = e.target.closest("[data-rename-library]");
    if (renameLibraryButton) {
      try {
        const library = readLibraries().find(
          (item) => item.id === renameLibraryButton.dataset.renameLibrary,
        );
        if (!library) throw new Error("Library tidak ditemukan.");
        const name = window.prompt(
          "Masukkan nama Library yang baru:",
          library.name,
        );
        if (name !== null) renameLibrary(library.id, name);
      } catch (error) {
        renderLibraryPage(
          `Gagal mengganti nama Library: ${error.message}`,
          true,
        );
      }
      return;
    }

    const deleteLibraryButton = e.target.closest("[data-delete-library]");
    if (deleteLibraryButton) {
      try {
        const library = readLibraries().find(
          (item) => item.id === deleteLibraryButton.dataset.deleteLibrary,
        );
        if (!library) throw new Error("Library tidak ditemukan.");
        const confirmed = window.confirm(
          `Hapus Library "${library.name}" beserta semua lagu di dalamnya?`,
        );
        if (confirmed) deleteLibrary(library.id);
      } catch (error) {
        renderLibraryPage(`Gagal menghapus Library: ${error.message}`, true);
      }
      return;
    }

    const libraryCard = e.target.closest("[data-open-library]");
    if (libraryCard) {
      activeLibraryId = libraryCard.dataset.openLibrary;
      isLibraryCreateOpen = false;
      renderLibraryPage();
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
        const message = `Gagal memutar lagu dari Queue: ${error.message}`;
        renderQueuePage(message, true);
        setPlayerAudioStatus(message, true);
      }
      return;
    }

    const removeQueueButton = e.target.closest("[data-remove-queue]");
    if (removeQueueButton) {
      try {
        removeFromQueue(removeQueueButton.dataset.removeQueue);
        renderQueuePage("Lagu dihapus dari Up Next.");
      } catch (error) {
        const message = `Gagal menghapus lagu: ${error.message}`;
        renderQueuePage(message, true);
        setPlayerAudioStatus(message, true);
      }
      return;
    }

    if (e.target.closest("[data-clear-queue]")) {
      try {
        clearQueue();
        renderQueuePage("Queue berhasil dikosongkan.");
      } catch (error) {
        const message = `Gagal mengosongkan Queue: ${error.message}`;
        renderQueuePage(message, true);
        setPlayerAudioStatus(message, true);
      }
      return;
    }

    // Pindah halaman saat elemen .nav-link diklik
    const link = e.target.closest(".nav-link");
    if (link) {
      e.preventDefault();
      const targetPage = link.getAttribute("data-target");
      if (targetPage) {
        if (targetPage === "lyrics" && currentPage === "lyrics") {
          loadPage(pageBeforeLyrics);
          return;
        }
        if (targetPage === "search") {
          activeSearchQuery = globalSearchInput?.value.trim() || "";
        }
        if (targetPage === "library") {
          activeLibraryId = link.dataset.libraryId || null;
          isLibraryCreateOpen = false;
        }
        if (
          (targetPage === "queue" || targetPage === "lyrics") &&
          window.matchMedia("(max-width: 600px)").matches
        ) {
          appLayout?.classList.add("is-minimized");
        }
        if (link.closest(".main-nav")) {
          document.querySelectorAll(".main-nav .nav-link").forEach((nav) => {
            nav.classList.toggle("active", nav === link);
          });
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

    if (e.target.closest("#trending-artists-next")) {
      const carousel = document.getElementById("trending-artists-carousel");
      if (carousel)
        carousel.scrollBy({
          left: carousel.clientWidth + 20,
          behavior: "smooth",
        });
      return;
    }

    if (e.target.closest("#trending-artists-prev")) {
      const carousel = document.getElementById("trending-artists-carousel");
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

    if (e.target.closest("#np-autoplay")) {
      toggleAutoplay();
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
    if (
      e.target.closest("#mini-player-expand") ||
      e.target.closest("#mini-player-restore")
    ) {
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
    const songId = e.dataTransfer?.getData("text/plain") || draggedQueueSongId;
    try {
      moveQueueSong(songId, targetEntry.dataset.queueId);
      renderQueuePage();
    } catch (error) {
      const message = `Gagal mengatur Queue: ${error.message}`;
      renderQueuePage(message, true);
      setPlayerAudioStatus(message, true);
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

  document.body.addEventListener("change", (e) => {
    const logoInput = e.target.closest("#library-logo-file");
    if (!logoInput) return;

    const file = logoInput.files?.[0];
    if (!file) return;

    const logoPreview = document.getElementById("library-logo-preview");
    const logoStatus = document.getElementById("library-logo-status");
    if (!logoPreview || !logoStatus) return;

    readLibraryLogo(file)
      .then((artwork) => {
        const selectedPreset = document.getElementById("library-logo-preset");
        if (selectedPreset) selectedPreset.value = "";
        document
          .querySelectorAll("[data-library-logo-preset]")
          .forEach((button) => {
            button.setAttribute("aria-pressed", "false");
          });
        logoPreview.src = artwork;
        logoStatus.textContent = file.name;
        logoStatus.classList.remove("is-error");
      })
      .catch((error) => {
        const selectedPreset = document.getElementById("library-logo-preset");
        logoPreview.src = selectedPreset?.value || IMAGE_PLACEHOLDERS.library;
        logoStatus.textContent = error.message;
        logoStatus.classList.add("is-error");
      });
  });

  // Tangani pencarian dan pembuatan Library tanpa memuat ulang aplikasi.
  document.body.addEventListener("submit", async (e) => {
    const searchForm = e.target.closest("#global-search-form");
    if (searchForm) {
      e.preventDefault();
      activeSearchQuery = globalSearchInput?.value.trim() || "";
      activeSearchMood = null;
      syncSearchClearButton();
      saveSearchHistory(activeSearchQuery);
      loadPage("search");
      if (searchHistoryError) renderGlobalSearchPreview();
      else closeGlobalSearchPreview();
      return;
    }

    const loginForm = e.target.closest("#demo-login-form");
    if (loginForm) {
      e.preventDefault();
      const nameInput = loginForm.querySelector("#demo-login-name");
      const passwordInput = loginForm.querySelector("#demo-login-password");
      const name = nameInput?.value.trim() || "";
      const password = passwordInput?.value || "";
      const status = document.getElementById("demo-auth-status");
      if (!name || !password.trim()) {
        if (status) {
          status.textContent = "Isi nama pengguna dan kata sandi.";
          status.classList.add("is-error");
        }
        return;
      }

      try {
        localStorage.setItem(DEMO_AUTH_KEY, name);
        renderDemoAuthPage();
      } catch (error) {
        if (status) {
          status.textContent = `Gagal masuk: ${error.message}`;
          status.classList.add("is-error");
        }
      }
      return;
    }

    const form = e.target.closest("#create-library-form");
    if (!form) return;

    e.preventDefault();
    const name = form.elements.libraryName.value;
    const logoFile = form.querySelector("#library-logo-file")?.files?.[0];
    const selectedLogo =
      form.querySelector("#library-logo-preset")?.value ||
      IMAGE_PLACEHOLDERS.library;
    if (!logoFile) {
      createLibrary(name, selectedLogo);
      return;
    }

    try {
      const artwork = await readLibraryLogo(logoFile);
      createLibrary(name, artwork);
    } catch (error) {
      const logoStatus = form.querySelector("#library-logo-status");
      if (logoStatus) {
        logoStatus.textContent = error.message;
        logoStatus.classList.add("is-error");
      }
    }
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
    syncPlayerArtwork(
      getTrackArtwork(currentTrack),
      getTrackArtistArtwork(currentTrack),
    );
    totalSeconds = parseDuration(currentTrack.duration);
    if (npDuration) npDuration.textContent = currentTrack.duration;
    appLayout?.classList.add("is-playing");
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

  syncDemoProfileButton();
  renderSidebarLibraries();

  // Tampilkan halaman home saat web pertama kali dibuka
  loadPage("home");
});
