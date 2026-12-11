/* ==========================================================================
   Indigenous Music Today — CULT 120 Awareness Campaign
   Interactive Sound Spectrum, Myth Cards, Modal Visualizer & Sound Check Quiz
   ========================================================================== */

(() => {
  "use strict";

  // Verified contemporary Indigenous artist dataset
  const ARTISTS = [
    {
      id: "halluci-nation",
      name: "The Halluci Nation",
      subtitle: "Formerly A Tribe Called Red",
      nation: "Cayuga & Mohawk · Ottawa, ON",
      genreKey: "electronic",
      genreLabel: "Electronic / Powwow-Step",
      image: "assets/hallucination.jpg",
      imagePosition: "center 24%",
      accent: "#E05A36",
      accentSecondary: "#EAB346",
      waveProfile: { freq: 0.024, amp: 28, speed: 0.055, mode: "bars" },
      summary:
        "Pioneered 'powwow-step,' fusing First Nations powwow drumming and vocals with heavy electronic bass, dubstep, and club production.",
      awardHighlight:
        "3× JUNO winners & first independent Indigenous group in North America to surpass 100M Spotify streams.",
      challenge:
        "By transforming powwow vocal traditions into festival-ready electronic dance music, Bear Witness (Cayuga) and Tim '2oolman' Hill (Mohawk) prove that traditional sound and modern club culture amplify each other rather than collide.",
      awards: [
        "3× JUNO Award winners (Breakthrough Group, Producer of the Year, Group of the Year)",
        "Multiple Polaris Music Prize Shortlist finalists (Nation II Nation, We Are the Halluci Nation)",
        "First independent Indigenous group in North America to surpass 100M Spotify streams",
      ],
      tracks: [
        "“Electric Pow Wow Drum” — signature powwow-step anthem",
        "“Stadium Pow Wow” (feat. Black Bear)",
        "“R.E.D.” (feat. Yasiin Bey, Narcy & Black Bear)",
        "“The Halluci Nation” (feat. John Trudell)",
      ],
      youtubeUrl:
        "https://www.youtube.com/results?search_query=The+Halluci+Nation+Electric+Pow+Wow+Drum+official",
      spotifyUrl: "https://open.spotify.com/search/The%20Halluci%20Nation",
      websiteUrl: "https://thehallucination.com/",
    },
    {
      id: "snotty-nose-rez-kids",
      name: "Snotty Nose Rez Kids",
      subtitle: "Young D & Yung Trybez",
      nation: "Haisla Nation · Kitamaat Village, BC",
      genreKey: "hiphop",
      genreLabel: "Hip-Hop / Rap",
      image: "assets/snotty-nose-rez-kids.webp",
      imagePosition: "center 22%",
      accent: "#EAB346",
      accentSecondary: "#D94F30",
      waveProfile: { freq: 0.032, amp: 24, speed: 0.065, mode: "pulse" },
      summary:
        "Hard-hitting Haisla hip-hop duo combining modern trap production with sharp wit, political commentary, and unapologetic Indigenous pride.",
      awardHighlight:
        "Made JUNO history winning Rap Album/EP of the Year (Red Future, 2025), first Indigenous artists to win the category.",
      challenge:
        "Darren 'Young D' Metz and Quinton 'Yung Trybez' Nyce dismantle the idea that Indigenous artists only belong in folk or heritage spaces, using mainstream rap and satire ('Boujee Natives') to confront stereotypes head-on.",
      awards: [
        "2025 JUNO Award winner: Rap Album/EP of the Year (Red Future) historic first for Indigenous artists",
        "Multiple Polaris Music Prize Shortlist & Longlist nods (The Average Savage, Trapline, Life After)",
        "Multiple Western Canadian Music Award winners (Best Hip Hop Act, Breakout Artist)",
      ],
      tracks: [
        "“Boujee Natives” — sharp satire reclaiming Indigenous success",
        "“Damn Right” — high-energy hip-hop anthem",
        "“Skoden” — fan-favourite rallying track",
        "Red Future (2024/2025 JUNO-winning album)",
      ],
      youtubeUrl:
        "https://www.youtube.com/results?search_query=Snotty+Nose+Rez+Kids+Boujee+Natives+official+video",
      spotifyUrl: "https://open.spotify.com/search/Snotty%20Nose%20Rez%20Kids",
      websiteUrl: "https://snottynoserezkids.com/",
    },
    {
      id: "jeremy-dutcher",
      name: "Jeremy Dutcher",
      subtitle: "Operatic Tenor, Pianist & Composer",
      nation: "Wolastoqiyik · Tobique First Nation (Neqotkuk), NB",
      genreKey: "classical",
      genreLabel: "Classical / Experimental",
      image: "assets/Jeremy-Dutcher.jpg",
      imagePosition: "center 14%",
      accent: "#4FA896",
      accentSecondary: "#EAB346",
      waveProfile: { freq: 0.015, amp: 32, speed: 0.032, mode: "sine" },
      summary:
        "Classically trained operatic tenor who weaves century-old Wolastoqey archival wax-cylinder recordings into sweeping piano and orchestral compositions.",
      awardHighlight:
        "First two-time Polaris Music Prize winner in history (2018 & 2024) and JUNO Award winner.",
      challenge:
        "Dutcher shows that language revitalization doesn't mean looking backward by duetting across time with his ancestors' recordings through operatic vocals and modern classical arrangements, he makes the endangered Wolastoqey language resonate on global stages.",
      awards: [
        "First two-time winner of the Polaris Music Prize (Wolastoqiyik Lintuwakonawa in 2018; Motewolonuwok in 2024)",
        "JUNO Award winner for Indigenous Music Album of the Year (2019)",
        "Internationally acclaimed composer and performer",
      ],
      tracks: [
        "“Mehcinut” — from Wolastoqiyik Lintuwakonawa (2018)",
        "“Skicinuwihkuk” — lush, expansive vocal showcase",
        "Wolastoqiyik Lintuwakonawa (2018 debut album)",
        "Motewolonuwok (2023 album blending Wolastoqey & English)",
      ],
      youtubeUrl:
        "https://www.youtube.com/results?search_query=Jeremy+Dutcher+Mehcinut+official+video",
      spotifyUrl: "https://open.spotify.com/search/Jeremy%20Dutcher",
      websiteUrl: "https://jeremydutcher.com/",
    },
    {
      id: "tanya-tagaq",
      name: "Tanya Tagaq",
      subtitle: "Avant-Garde Vocalist, Improviser & Author",
      nation: "Inuk · Cambridge Bay (Iqaluktuuttiaq), Nunavut",
      genreKey: "avantgarde",
      genreLabel: "Avant-Garde / Experimental",
      image: "assets/Tanja_Tagaq_LeVivier.jpg",
      imagePosition: "center 15%",
      accent: "#C84B59",
      accentSecondary: "#6B8FD4",
      waveProfile: { freq: 0.044, amp: 34, speed: 0.075, mode: "jagged" },
      summary:
        "Reinvented traditional Inuit throat singing (katajjaq) as a fierce solo avant-garde art form alongside electronic, industrial, metal, and orchestral soundscapes.",
      awardHighlight:
        "Polaris Music Prize winner (Animism, 2014), JUNO winner & Officer of the Order of Canada.",
      challenge:
        "Traditionally performed as a playful vocal game between two women, katajjaq becomes a boundary-shattering solo contemporary force in Tagaq's hands confronting colonialism, environmental issues, and MMIWG with uncompromising artistic freedom.",
      awards: [
        "2014 Polaris Music Prize winner for Animism",
        "JUNO Award winner (Aboriginal/Indigenous Recording of the Year)",
        "Appointed Officer of the Order of Canada; acclaimed author of Split Tooth",
      ],
      tracks: [
        "“Uja” — from Polaris-winning album Animism (2014)",
        "“Retribution” — intense avant-garde visual collaboration",
        "“Tongues” — from Tongues (2022), adapted from her novel Split Tooth",
        "Sinaa (2005) & Auk/Blood (2008)",
      ],
      youtubeUrl:
        "https://www.youtube.com/results?search_query=Tanya+Tagaq+Uja+official+video",
      spotifyUrl: "https://open.spotify.com/search/Tanya%20Tagaq",
      websiteUrl: "https://tanyatagaq.com/",
    },
    {
      id: "aysanabee",
      name: "Aysanabee",
      subtitle: "Multi-Instrumentalist & Songwriter",
      nation: "Anisininew / Oji-Cree · Sandy Lake First Nation, ON",
      genreKey: "altrock",
      genreLabel: "Alt-Rock / Indie Soul",
      image: "assets/Aysanabee.jpeg",
      imagePosition: "center 20%",
      accent: "#D97B38",
      accentSecondary: "#4FA896",
      waveProfile: { freq: 0.02, amp: 26, speed: 0.042, mode: "dual" },
      summary:
        "Blending alternative rock, indie folk, and gritty soul with cinematic production and deeply personal intergenerational storytelling.",
      awardHighlight:
        "Multi-JUNO winner (Alternative Album & Contemporary Indigenous Artist) and first Indigenous artist to hit #1 on Canadian Alternative Rock radio.",
      challenge:
        "Aysanabee breaks straight into mainstream alternative rock radio charts while centering deeply Indigenous family history, his debut album Watin interweaves conversations with his grandfather, a residential school survivor, into modern indie-soul arrangements.",
      awards: [
        "Multi-JUNO Award winner (including Alternative Album of the Year & Contemporary Indigenous Artist of the Year)",
        "First Indigenous artist to reach #1 on Mediabase Canada's Alternative Rock chart ('Nomads')",
        "Polaris Music Prize Shortlist finalist for debut album Watin",
      ],
      tracks: [
        "“Nomads” — #1 alternative rock radio breakthrough",
        "“Without You” — tribute to his grandfather",
        "“We Were Here” & “The Way We’re Born”",
        "Watin (2022) & Here and Now (EP)",
      ],
      youtubeUrl:
        "https://www.youtube.com/results?search_query=Aysanabee+Nomads+official+video",
      spotifyUrl: "https://open.spotify.com/search/Aysanabee",
      websiteUrl: "https://aysanabee.com/",
    },
    {
      id: "tia-wood",
      name: "Tia Wood",
      subtitle: "Contemporary Pop & R&B Vocalist",
      nation: "Cree & Salish · Saddle Lake Cree Nation, AB",
      genreKey: "pop",
      genreLabel: "Pop / R&B",
      image: "assets/tia-wood.webp",
      imagePosition: "center 22%",
      accent: "#B86BD4",
      accentSecondary: "#EAB346",
      waveProfile: { freq: 0.018, amp: 24, speed: 0.045, mode: "rings" },
      summary:
        "Rising Cree and Salish pop/R&B powerhouse bringing silky contemporary vocals, modern pop production, and proud Cree heritage to a new generation.",
      awardHighlight:
        "JUNO Award nominee (Contemporary Indigenous Artist of the Year) for major-label debut EP Pretty Red Bird.",
      challenge:
        "Growing up in a celebrated traditional singing family (her father, Earl Wood, sings with Northern Cree), Tia Wood embodies how young Indigenous artists can honour round-dance roots while thriving in mainstream pop and R&B.",
      awards: [
        "JUNO Award nominee for Contemporary Indigenous Artist of the Year (Pretty Red Bird)",
        "Featured live performer on the JUNO Awards broadcast stage",
        "Major-label debut EP Pretty Red Bird celebrating Cree identity in pop/R&B",
      ],
      tracks: [
        "“Dirt Roads” — major-label debut single about her journey from Saddle Lake",
        "“Sage My Soul” — contemporary R&B showcase",
        "“Sky High” & “Never Come Down”",
        "Pretty Red Bird (EP)",
      ],
      youtubeUrl:
        "https://www.youtube.com/results?search_query=Tia+Wood+Dirt+Roads+official+video",
      spotifyUrl: "https://open.spotify.com/search/Tia%20Wood",
      websiteUrl: "https://tiawood.ca/",
    },
  ];

  // Interactive 3-question Sound Check Quiz
  const QUIZ_QUESTIONS = [
    {
      question:
        "Which artist became the first two-time Polaris Music Prize winner by blending century-old Wolastoqey archival recordings with operatic vocals and piano?",
      options: [
        "The Halluci Nation",
        "Jeremy Dutcher",
        "Aysanabee",
        "Snotty Nose Rez Kids",
      ],
      answer: 1,
      explanation:
        "Jeremy Dutcher (Wolastoqiyik, Tobique First Nation) won the Polaris Music Prize in 2018 for Wolastoqiyik Lintuwakonawa and again in 2024 for Motewolonuwok.",
    },
    {
      question:
        "Which Haisla hip-hop duo made JUNO history in 2025 as the first Indigenous artists to win Rap Album/EP of the Year?",
      options: [
        "Tanya Tagaq",
        "Tia Wood",
        "Snotty Nose Rez Kids",
        "The Halluci Nation",
      ],
      answer: 2,
      explanation:
        "Snotty Nose Rez Kids (Young D & Yung Trybez from Kitamaat Village, BC) won Rap Album/EP of the Year for Red Future.",
    },
    {
      question:
        "What is the core takeaway behind challenging the stereotype 'All Indigenous music is traditional'?",
      options: [
        "Indigenous artists have abandoned traditional music completely.",
        "Traditional and modern sounds coexist—Indigenous creators are shaping every contemporary genre on their own terms.",
        "Indigenous music should only be categorized in one single genre.",
        "Modern technology cannot be used to revitalize Indigenous languages.",
      ],
      answer: 1,
      explanation:
        "Tradition and innovation aren't opposites: contemporary Indigenous musicians carry languages, cultural values, and modern stories across EDM, hip-hop, classical, avant-garde, alt-rock, and pop/R&B.",
    },
  ];

  // -------------------------------------------------------------------------
  // Bespoke Original SVG Art per Genre Card (Zero external/copyrighted images)
  // -------------------------------------------------------------------------
  function buildCardArtSvg(artist) {
    const c1 = artist.accent;
    const c2 = artist.accentSecondary;

    switch (artist.genreKey) {
      case "electronic":
        return `
          <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="g-${artist.id}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#221712"/>
                <stop offset="100%" stop-color="${c1}" stop-opacity="0.45"/>
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#g-${artist.id})"/>
            <g fill="${c2}" opacity="0.82">
              <rect x="28" y="110" width="14" height="55" rx="4"/>
              <rect x="54" y="75" width="14" height="90" rx="4"/>
              <rect x="80" y="45" width="14" height="120" rx="4" fill="${c1}"/>
              <rect x="106" y="88" width="14" height="77" rx="4"/>
              <rect x="132" y="34" width="14" height="131" rx="4" fill="${c1}"/>
              <rect x="158" y="62" width="14" height="103" rx="4"/>
              <rect x="184" y="28" width="14" height="137" rx="4" fill="${c2}"/>
              <rect x="210" y="78" width="14" height="87" rx="4"/>
              <rect x="236" y="48" width="14" height="117" rx="4" fill="${c1}"/>
              <rect x="262" y="92" width="14" height="73" rx="4"/>
              <rect x="288" y="58" width="14" height="107" rx="4"/>
              <rect x="314" y="84" width="14" height="81" rx="4" fill="${c1}"/>
              <rect x="340" y="108" width="14" height="57" rx="4"/>
            </g>
          </svg>`;

      case "hiphop":
        return `
          <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="g-${artist.id}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1E1912"/>
                <stop offset="100%" stop-color="${c1}" stop-opacity="0.4"/>
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#g-${artist.id})"/>
            <g stroke="${c1}" stroke-width="2" fill="none" opacity="0.55">
              <circle cx="310" cy="90" r="72"/>
              <circle cx="310" cy="90" r="52"/>
              <circle cx="310" cy="90" r="32"/>
              <circle cx="310" cy="90" r="12" fill="${c2}"/>
            </g>
            <path d="M0 120 L55 120 L75 72 L95 142 L118 55 L140 128 L165 92 L188 120 L400 120"
                  fill="none" stroke="${c2}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`;

      case "classical":
        return `
          <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="g-${artist.id}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#111C1A"/>
                <stop offset="100%" stop-color="${c1}" stop-opacity="0.45"/>
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#g-${artist.id})"/>
            <path d="M0 110 C 80 35, 160 175, 240 85 C 300 20, 350 130, 400 75" fill="none" stroke="${c1}" stroke-width="4"/>
            <path d="M0 132 C 95 65, 175 185, 265 100 C 320 45, 365 145, 400 98" fill="none" stroke="${c2}" stroke-width="2.5" opacity="0.8"/>
            <path d="M0 86 C 75 18, 155 152, 235 66 C 295 8, 345 112, 400 58" fill="none" stroke="#F6F2EA" stroke-width="1.2" opacity="0.4"/>
          </svg>`;

      case "avantgarde":
        return `
          <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="g-${artist.id}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1D1216"/>
                <stop offset="100%" stop-color="${c1}" stop-opacity="0.48"/>
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#g-${artist.id})"/>
            <polyline points="0,95 32,92 48,40 66,148 86,28 106,155 128,58 148,132 170,22 194,160 218,64 242,126 266,42 292,144 316,74 344,112 372,82 400,95"
                      fill="none" stroke="${c1}" stroke-width="3.5" stroke-linejoin="miter"/>
            <polyline points="0,104 42,80 78,130 120,46 164,136 206,52 254,128 302,62 350,118 400,88"
                      fill="none" stroke="${c2}" stroke-width="1.8" opacity="0.72"/>
          </svg>`;

      case "altrock":
        return `
          <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="g-${artist.id}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1E1712"/>
                <stop offset="100%" stop-color="${c1}" stop-opacity="0.45"/>
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#g-${artist.id})"/>
            <g stroke="${c1}" stroke-width="2" opacity="0.6">
              <line x1="0" y1="48" x2="400" y2="48"/>
              <line x1="0" y1="72" x2="400" y2="72"/>
              <line x1="0" y1="96" x2="400" y2="96"/>
              <line x1="0" y1="120" x2="400" y2="120"/>
              <line x1="0" y1="144" x2="400" y2="144"/>
            </g>
            <path d="M0 96 Q 60 32, 120 96 T 240 96 T 360 96 T 420 96"
                  fill="none" stroke="${c2}" stroke-width="4.5" opacity="0.9"/>
          </svg>`;

      default:
        return `
          <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="g-${artist.id}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1C1421"/>
                <stop offset="100%" stop-color="${c1}" stop-opacity="0.48"/>
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#g-${artist.id})"/>
            <g fill="none">
              <circle cx="200" cy="95" r="24" stroke="${c2}" stroke-width="3"/>
              <circle cx="200" cy="95" r="48" stroke="${c1}" stroke-width="2.5" opacity="0.85"/>
              <circle cx="200" cy="95" r="76" stroke="${c2}" stroke-width="1.8" opacity="0.55"/>
              <circle cx="200" cy="95" r="108" stroke="${c1}" stroke-width="1.4" opacity="0.35"/>
            </g>
          </svg>`;
    }
  }

  // -------------------------------------------------------------------------
  // 1. Render Artist Cards & Genre Filtering
  // -------------------------------------------------------------------------
  const artistGrid = document.getElementById("artistGrid");
  const filterStatus = document.getElementById("filterStatus");
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  let currentFilter = "all";

  function renderArtists(filterKey) {
    currentFilter = filterKey;
    const filtered =
      filterKey === "all"
        ? ARTISTS
        : ARTISTS.filter((artist) => artist.genreKey === filterKey);

    artistGrid.innerHTML = filtered
      .map((artist) => {
        const idx = ARTISTS.findIndex((a) => a.id === artist.id);
        return `
          <article class="artist-card" data-genre="${artist.genreKey}">
            <div class="artist-art">
              <img
                class="artist-photo"
                src="${artist.image}"
                alt="${artist.name} (${artist.nation})"
                style="object-position: ${artist.imagePosition};"
                loading="lazy"
              />
              <span class="genre-badge">${artist.genreLabel}</span>
              <span class="artist-index">0${idx + 1}</span>
            </div>
            <div class="artist-body">
              <h3>${artist.name}</h3>
              <p class="artist-nation">${artist.nation}</p>
              <p class="artist-summary">${artist.summary}</p>
              <p class="artist-award">${artist.awardHighlight}</p>
              <button type="button" class="artist-cta" data-artist-index="${idx}">
                <span>Read Story &amp; Listen</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    filterStatus.textContent = `Showing ${filtered.length} of ${ARTISTS.length} artists`;

    artistGrid.querySelectorAll(".artist-cta").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(Number(btn.dataset.artistIndex));
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderArtists(btn.dataset.filter);
    });
  });

  renderArtists("all");

  // -------------------------------------------------------------------------
  // 2. Myth vs. Reality Interactive Cards
  // -------------------------------------------------------------------------
  const mythCards = Array.from(document.querySelectorAll(".myth-card"));
  const toggleAllMythsBtn = document.getElementById("toggleAllMyths");

  function setMythState(card, revealed) {
    card.dataset.revealed = String(revealed);
    const box = card.querySelector(".reality-box");
    const btn = card.querySelector(".myth-toggle");
    const label = btn.querySelector("span");
    box.setAttribute("aria-hidden", String(!revealed));
    btn.setAttribute("aria-expanded", String(revealed));
    label.textContent = revealed ? "Hide Reality" : "Reveal Reality";
  }

  function syncToggleAllLabel() {
    const allOpen = mythCards.every((c) => c.dataset.revealed === "true");
    toggleAllMythsBtn.textContent = allOpen
      ? "Reset All Cards"
      : "Reveal All Realities";
  }

  mythCards.forEach((card) => {
    const btn = card.querySelector(".myth-toggle");
    btn.addEventListener("click", () => {
      const nextState = card.dataset.revealed !== "true";
      setMythState(card, nextState);
      syncToggleAllLabel();
    });
  });

  toggleAllMythsBtn.addEventListener("click", () => {
    const allOpen = mythCards.every((c) => c.dataset.revealed === "true");
    mythCards.forEach((card) => setMythState(card, !allOpen));
    syncToggleAllLabel();
  });

  // -------------------------------------------------------------------------
  // 3. Artist Spotlight Modal + Dynamic Canvas Wave Visualizer
  // -------------------------------------------------------------------------
  const modal = document.getElementById("artistModal");
  const modalClose = document.getElementById("modalClose");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  const modalCounter = document.getElementById("modalCounter");
  const modalGenre = document.getElementById("modalGenre");
  const modalArtistName = document.getElementById("modalArtistName");
  const modalNation = document.getElementById("modalNation");
  const modalChallenge = document.getElementById("modalChallenge");
  const modalAwards = document.getElementById("modalAwards");
  const modalTracks = document.getElementById("modalTracks");
  const modalYoutube = document.getElementById("modalYoutube");
  const modalSpotify = document.getElementById("modalSpotify");
  const modalWebsite = document.getElementById("modalWebsite");
  const modalArtistPhoto = document.getElementById("modalArtistPhoto");
  const modalCanvas = document.getElementById("modalWaveCanvas");

  let activeArtistIndex = 0;
  let modalRaf = null;
  let lastFocusedTrigger = null;

  function populateModal(index) {
    activeArtistIndex = (index + ARTISTS.length) % ARTISTS.length;
    const artist = ARTISTS[activeArtistIndex];

    modalCounter.textContent = `${activeArtistIndex + 1} / ${ARTISTS.length}`;
    modalGenre.textContent = artist.genreLabel;
    modalArtistName.textContent = artist.name;
    modalNation.textContent = `${artist.nation} · ${artist.subtitle}`;
    modalChallenge.textContent = artist.challenge;

    modalAwards.innerHTML = artist.awards
      .map((item) => `<li>${item}</li>`)
      .join("");
    modalTracks.innerHTML = artist.tracks
      .map((item) => `<li>${item}</li>`)
      .join("");

    modalYoutube.href = artist.youtubeUrl;
    modalSpotify.href = artist.spotifyUrl;
    modalWebsite.href = artist.websiteUrl;

    if (modalArtistPhoto) {
      modalArtistPhoto.src = artist.image;
      modalArtistPhoto.alt = `${artist.name} (${artist.nation})`;
      modalArtistPhoto.style.objectPosition = artist.imagePosition;
    }

    startModalWave(artist);
  }

  function openModal(index) {
    lastFocusedTrigger = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    populateModal(index);
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modalRaf) {
      cancelAnimationFrame(modalRaf);
      modalRaf = null;
    }
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  modalClose.addEventListener("click", closeModal);
  modalPrev.addEventListener("click", () =>
    populateModal(activeArtistIndex - 1),
  );
  modalNext.addEventListener("click", () =>
    populateModal(activeArtistIndex + 1),
  );

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  function startModalWave(artist) {
    if (modalRaf) cancelAnimationFrame(modalRaf);
    const ctx = modalCanvas.getContext("2d");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let phase = 0;

    function resize() {
      const rect = modalCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      modalCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
      modalCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    function draw() {
      const width = modalCanvas.clientWidth || 760;
      const height = modalCanvas.clientHeight || 175;
      const { freq, amp, speed, mode } = artist.waveProfile;

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric backdrop gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, "#151311");
      bgGrad.addColorStop(1, artist.accent + "44");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      if (mode === "bars") {
        const count = 34;
        const barW = width / count;
        for (let i = 0; i < count; i++) {
          const v =
            Math.abs(
              Math.sin(i * 0.42 + phase) * Math.cos(i * 0.18 - phase * 0.6),
            ) *
              (height * 0.58) +
            14;
          ctx.fillStyle = i % 2 === 0 ? artist.accent : artist.accentSecondary;
          ctx.globalAlpha = 0.72;
          ctx.fillRect(i * barW + 4, height - v - 18, Math.max(4, barW - 8), v);
        }
        ctx.globalAlpha = 1;
      } else {
        for (let layer = 0; layer < 3; layer++) {
          ctx.beginPath();
          const layerAmp = amp * (1 - layer * 0.24);
          const layerFreq = freq * (1 + layer * 0.22);
          for (let x = 0; x <= width; x += 6) {
            let yOffset =
              Math.sin(x * layerFreq + phase * (1 + layer * 0.35)) * layerAmp;
            if (mode === "jagged") {
              yOffset += Math.sin(x * 0.14 - phase * 2) * (layerAmp * 0.38);
            } else if (mode === "pulse") {
              yOffset =
                Math.sign(yOffset) * Math.pow(Math.abs(yOffset), 0.85) * 1.1;
            }
            const y = height * 0.48 + yOffset;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle =
            layer === 0 ? artist.accent : artist.accentSecondary;
          ctx.lineWidth = layer === 0 ? 3.2 : 1.7;
          ctx.globalAlpha = layer === 0 ? 0.92 : 0.48;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      if (!reducedMotion && !modal.hidden) {
        phase += speed;
        modalRaf = requestAnimationFrame(draw);
      }
    }

    draw();
  }

  // -------------------------------------------------------------------------
  // 4. Interactive Sound Check Quiz
  // -------------------------------------------------------------------------
  const quizContainer = document.getElementById("quizContainer");
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  function renderQuiz() {
    if (quizIndex >= QUIZ_QUESTIONS.length) {
      const message =
        quizScore === QUIZ_QUESTIONS.length
          ? "Perfect score! You’re tuned into the full spectrum of contemporary Indigenous music."
          : "Nice work! Every artist above proves Indigenous music spans far beyond a single label.";

      quizContainer.innerHTML = `
        <div class="quiz-score">
          <strong>${quizScore} / ${QUIZ_QUESTIONS.length}</strong>
          <p class="section-intro" style="margin: 0 auto 1.4rem;">${message}</p>
          <button type="button" class="btn btn-primary" id="quizRestart">Try Again</button>
        </div>
      `;
      document.getElementById("quizRestart").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        renderQuiz();
      });
      return;
    }

    const q = QUIZ_QUESTIONS[quizIndex];
    quizAnswered = false;

    quizContainer.innerHTML = `
      <div class="quiz-progress">
        <span>Question ${quizIndex + 1} of ${QUIZ_QUESTIONS.length}</span>
        <span>Score: ${quizScore}</span>
      </div>
      <h3 class="quiz-question">${q.question}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) =>
              `<button type="button" class="quiz-option" data-option="${idx}">${opt}</button>`,
          )
          .join("")}
      </div>
      <div id="quizFeedbackSlot"></div>
      <div class="quiz-footer" id="quizFooterSlot"></div>
    `;

    const optionButtons = Array.from(
      quizContainer.querySelectorAll(".quiz-option"),
    );
    optionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;

        const chosen = Number(btn.dataset.option);
        const isCorrect = chosen === q.answer;
        if (isCorrect) quizScore += 1;

        optionButtons.forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer) b.classList.add("is-correct");
          else if (i === chosen && !isCorrect) b.classList.add("is-wrong");
        });

        document.getElementById("quizFeedbackSlot").innerHTML = `
          <div class="quiz-feedback ${isCorrect ? "" : "is-wrong"}">
            <strong>${isCorrect ? "Correct!" : "Not quite — here’s the story:"}</strong>
            ${q.explanation}
          </div>
        `;

        document.getElementById("quizFooterSlot").innerHTML = `
          <button type="button" class="btn btn-primary" id="quizNextBtn">
            ${quizIndex === QUIZ_QUESTIONS.length - 1 ? "See Final Score" : "Next Question →"}
          </button>
        `;

        document.getElementById("quizNextBtn").addEventListener("click", () => {
          quizIndex += 1;
          renderQuiz();
        });
      });
    });
  }

  renderQuiz();

  // -------------------------------------------------------------------------
  // 5. Hero Ambient Frequency Wave Canvas
  // -------------------------------------------------------------------------
  const heroCanvas = document.getElementById("heroWaveCanvas");
  if (heroCanvas) {
    const ctx = heroCanvas.getContext("2d");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let phase = 0;

    function resizeHero() {
      const rect = heroCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
      heroCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeHero();
    window.addEventListener("resize", resizeHero);

    function drawHero() {
      const w = heroCanvas.clientWidth || 1200;
      const h = heroCanvas.clientHeight || 600;
      ctx.clearRect(0, 0, w, h);

      const waves = [
        {
          color: "#B83B24",
          amp: 34,
          freq: 0.0055,
          speed: 1,
          yRatio: 0.68,
          lw: 2.4,
        },
        {
          color: "#C88728",
          amp: 24,
          freq: 0.008,
          speed: 1.4,
          yRatio: 0.74,
          lw: 1.8,
        },
        {
          color: "#1A5444",
          amp: 18,
          freq: 0.011,
          speed: 0.8,
          yRatio: 0.8,
          lw: 1.6,
        },
      ];

      waves.forEach((wave) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y =
            h * wave.yRatio +
            Math.sin(x * wave.freq + phase * wave.speed) * wave.amp +
            Math.cos(x * wave.freq * 0.5 - phase * 0.5) * (wave.amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.lw;
        ctx.stroke();
      });

      if (!reducedMotion) {
        phase += 0.016;
        requestAnimationFrame(drawHero);
      }
    }

    drawHero();
  }

  // -------------------------------------------------------------------------
  // 6. Dark / Light Projector Theme + Presentation Mode + Keyboard Shortcuts
  // -------------------------------------------------------------------------
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const presentToggle = document.getElementById("presentToggle");
  const presentBar = document.getElementById("presentBar");

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeLabel.textContent = isDark ? "Light" : "Dark";
    try {
      localStorage.setItem("cult120-theme", theme);
    } catch (_) {
      // Ignore storage errors on restricted file:// environments
    }
  }

  try {
    const savedTheme = localStorage.getItem("cult120-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    }
  } catch (_) {
    // Ignore
  }

  themeToggle.addEventListener("click", () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  presentToggle.addEventListener("click", () => {
    const isPresent =
      document.documentElement.classList.toggle("presentation-mode");
    presentToggle.setAttribute("aria-pressed", String(isPresent));
    presentBar.hidden = !isPresent;
  });

  const SECTION_SHORTCUTS = {
    1: "#top",
    2: "#myths",
    3: "#spectrum",
    4: "#quiz",
    5: "#takeaway",
  };

  document.addEventListener("keydown", (event) => {
    if (!modal.hidden) {
      if (event.key === "Escape") closeModal();
      else if (event.key === "ArrowLeft") populateModal(activeArtistIndex - 1);
      else if (event.key === "ArrowRight") populateModal(activeArtistIndex + 1);
      return;
    }

    if (
      document.documentElement.classList.contains("presentation-mode") &&
      SECTION_SHORTCUTS[event.key]
    ) {
      const target = document.querySelector(SECTION_SHORTCUTS[event.key]);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  });
})();
