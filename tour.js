const IMG = n => `images/photo-${n}.jpg`;
const ITEMS = [{
        c: "company",
        tag: "Company 01",
        t: "Mata Technologies Inc.",
        s: "A Cebu-based company that builds virtual tours and virtual maps for tourism and real estate.",
        m: "I learned how the company operates, how it offers internships and how big its community is. Their virtual tours show what a place is like and give people an interactive experience.",
        p: [41, 40, 42, 60]
    },
    {
        c: "company",
        tag: "Company 02",
        t: "Mariosoft Solutions Inc.",
        s: "A software company that gave us a live product demonstration of its business platform, from dashboards to records and totals.",
        m: "I learned how POS systems help businesses manage daily operations, plus how products are developed, installed and supported. The founder also shared that it is okay to accept a job without prior experience, as long as you are willing to learn and grow.",
        p: [3, 2, 44, 43, 45, 61]
    },
    {
        c: "company",
        tag: "Company 03",
        t: "Cubeworks Technology Consulting and Solutions, Inc.",
        s: "Cubeworks welcomed Holy Cross of Davao College to its Cebu City IoT laboratory to talk about industrial IoT and digital transformation.",
        m: "I learned how they help businesses work more efficiently through document management, automation and monitoring systems. Some topics were new to me, but I enjoyed seeing how these technologies are used in real life.",
        p: [21, 62]
    },
    {
        c: "company",
        tag: "Company 04",
        t: "Sansan Global Development Center, Inc.",
        s: "The Cebu development center of Japanese cloud-based solutions provider Sansan, where engineers build product features for global markets.",
        m: "We were introduced to the company’s services and operations, and I learned how they handle business contact information, business cards, invoices and contacts more efficiently.",
        p: [47, 46, 48, 49, 55, 54, 63]
    },
    {
        c: "company",
        tag: "Company 05",
        t: "Rivan IT Cebu",
        s: "An IT training center for CCNA, CCNP and VoIP, where we tried networking workstations and watched a fiber optic splicing demonstration.",
        m: "I learned how IT training prepares students for networking careers, and it showed me how what we study in school connects to real jobs.",
        p: [14, 26, 27, 28, 53, 22, 13, 15, 16, 64]
    },
    {
        c: "company",
        tag: "Company 06",
        t: "PAGASA Visayas Planetarium",
        s: "At PAGASA’s Cebu complex in Mactan we saw the weather station and explored space inside the Visayas Planetarium.",
        m: "We saw how weather data is collected and used for forecasts and warnings. It made me appreciate the work behind the weather updates we rely on, especially during typhoon season.",
        p: [11, 52, 51, 65]
    },
    {
        c: "place",
        tag: "Cebu City",
        t: "Magellan’s Cross",
        s: "A small chapel holds the cross that marks the Spanish expedition’s arrival, with a painted ceiling that tells the story.",
        m: "The 1941 marker records that King Humabon, his family and about 800 subjects were baptized at this spot.",
        p: [6, 4, 36]
    },
    {
        c: "place",
        tag: "Cebu City",
        t: "Basilica del Santo Niño",
        s: "Our guide spoke to us at the front of this old stone church, home of the Santo Niño image.",
        m: "Standing before the coral-stone walls while the guide told the history made the visit feel alive.",
        p: [5, 37, 39]
    },
    {
        c: "place",
        tag: "Fun stop",
        t: "Anjo World",
        s: "We took a break at Anjo World, riding the carousel and watching the roller coaster in matching purple earmuffs.",
        m: "A good trip needs a breather, and this one gave us some of our best photos.",
        p: [1, 58, 24, 33, 32, 31, 34]
    },
    {
        c: "place",
        tag: "Anjo World",
        t: "Snow World Cebu",
        s: "Inside Snow World we wore green winter jackets and gloves and posed before a glowing ice sculpture.",
        m: "Stepping from tropical Cebu into a freezing snow room was one of the biggest surprises of the trip.",
        p: [23]
    },
    {
        c: "place",
        tag: "Getting there",
        t: "Airport and flight",
        s: "Early mornings at the airport, a sunrise at the gate and a propeller plane at dawn started the adventure.",
        m: "Seeing the planes up close as an IT student made the flight part of the lesson.",
        p: [35, 30, 50, 57]
    },
    {
        c: "place",
        tag: "Cebu City",
        t: "Rooftop view",
        s: "A quiet moment on a rooftop garden with a wide view of the Cebu City skyline and the mountains behind it.",
        m: "Seeing the city from above after a busy day of visits was a nice way to slow down and take it all in.",
        p: [56]
    },
    {
        c: "place",
        tag: "Downtime",
        t: "Meals and rest",
        s: "Between visits we stopped for meals, including the SOMAC Korean buffet and a table by a big window over the street.",
        m: "Good food and a short rest kept us going through a full schedule.",
        p: [25, 29, 66]
    },
    {
        c: "keepsake",
        tag: "Keepsakes",
        t: "Certificate and learning journal",
        s: "At the end of the tour, World of Adventures Travel and Tours awarded us a Certificate of Completion for the November 25–27, 2026 Educational Tour in Cebu, signed by all six companies we visited.",
        m: "The HCDC Learning Journal is where I wrote my notes after each visit, so this certificate and journal sum up what the tour taught me.",
        p: [59, 67]
    }
];

// Some photos may not be in the images folder; skip any that fail to load
const exists = src => new Promise(resolve => {
    const im = new Image();
    im.onload = () => resolve(true);
    im.onerror = () => resolve(false);
    im.src = src;
});

async function init() {
    // check every photo at once instead of card by card
    await Promise.all(ITEMS.map(async x => {
        const ok = await Promise.all(x.p.map(n => exists(IMG(n))));
        x.p = x.p.filter((_, i) => ok[i]);
    }));

    const grid = document.getElementById("tour-grid");
    grid.innerHTML = ITEMS.map((x, i) => `<article class="tour__card" data-c="${x.c}">
${x.p.length ? `<button class="tour__photo" type="button" data-tour="${i}" aria-label="Open photos of ${x.t}"><img src="${IMG(x.p[0])}" alt="${x.t}" loading="lazy"></button>` : `<div class="tour__empty">Photos coming soon</div>`}
<div class="tour__body"><span class="tour__num">${x.tag}</span><h4>${x.t}</h4><p>${x.s}</p><div class="tour__more">${x.m}</div>
<div class="tour__acts"><button class="tour__btn tour__mb" type="button" aria-expanded="false">What I learned +</button>${x.p.length ? `<button class="tour__btn" type="button" data-tour="${i}">Photos (${x.p.length})</button>` : ""}</div></div></article>`).join("");

    document.body.insertAdjacentHTML("beforeend", `<div id="tour-lb" hidden role="dialog" aria-modal="true" aria-label="Photo viewer">
<button class="tour__lbb" id="tour-x" type="button" aria-label="Close">✕</button><button class="tour__lbb" id="tour-pv" type="button" aria-label="Previous photo">‹</button><button class="tour__lbb" id="tour-nx" type="button" aria-label="Next photo">›</button>
<img id="tour-li" src="" alt=""><p id="tour-lc"></p></div>`);

    const lb = document.getElementById("tour-lb");
    const li = document.getElementById("tour-li");
    const lc = document.getElementById("tour-lc");
    let ci = 0;
    let k = 0;

    function show() {
        const x = ITEMS[ci];
        li.src = IMG(x.p[k]);
        li.alt = x.t;
        lc.textContent = `${x.t} · ${k + 1} / ${x.p.length}`;
    }

    function openLB(i) {
        ci = i;
        k = 0;
        show();
        lb.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeLB() {
        lb.hidden = true;
        document.body.style.overflow = "";
    }

    function step(d) {
        const n = ITEMS[ci].p.length;
        k = (k + d + n) % n;
        show();
    }

    document.addEventListener("click", e => {
        const p = e.target.closest("[data-tour]");
        if (p) {
            openLB(+p.dataset.tour);
            return;
        }
        const m = e.target.closest(".tour__mb");
        if (m) {
            const o = m.closest(".tour__card").classList.toggle("open");
            m.setAttribute("aria-expanded", o);
            m.textContent = o ? "Hide −" : "What I learned +";
            return;
        }
        const f = e.target.closest(".tour__chip");
        if (f) {
            document.querySelectorAll(".tour__chip").forEach(c => c.classList.toggle("on", c === f));
            document.querySelectorAll(".tour__card").forEach(c => {
                c.hidden = f.dataset.f !== "all" && c.dataset.c !== f.dataset.f;
            });
            return;
        }
        if (e.target === lb) closeLB();
    });

    document.getElementById("tour-x").onclick = closeLB;
    document.getElementById("tour-pv").onclick = () => step(-1);
    document.getElementById("tour-nx").onclick = () => step(1);

    // swipe left/right on phones
    let sx = null;
    lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
        if (sx === null) return;
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        sx = null;
    });

    document.addEventListener("keydown", e => {
        if (lb.hidden) return;
        if (e.key === "Escape") closeLB();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
    });
}

init();
