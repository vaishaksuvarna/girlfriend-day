/* =========================================================
   main.js — Part 1
   Initialization • Loader • Hero • Typing • Scroll
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------
       Initialize Libraries
    ------------------------------ */

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1200,
            once: true,
            easing: "ease-in-out"
        });
    }

    if (typeof gsap !== "undefined" && gsap.registerPlugin) {
        gsap.registerPlugin(ScrollTrigger);
    }

    /* -----------------------------
       Loading Screen
    ------------------------------ */

    const loader = document.getElementById("loader");
    const percent = document.getElementById("loadingPercent");

    let progress = 0;

    const loading = setInterval(() => {

        progress++;

        if (percent) {
            percent.textContent = progress + "%";
        }

        if (progress >= 100) {

            clearInterval(loading);

            setTimeout(() => {

                loader.classList.add("hide");

            }, 400);

        }

    }, 25);

    /* -----------------------------
       Typed Hero Text
    ------------------------------ */

    if (typeof Typed !== "undefined") {

        new Typed("#typed", {

            strings: [

                CONFIG.heroTitle,

                `I Love You ${CONFIG.girlfriendName} ❤️`

            ],

            typeSpeed: 55,

            backSpeed: 25,

            backDelay: 2500,

            loop: true

        });

    }

    /* -----------------------------
       Smooth Scroll
    ------------------------------ */

    const startBtn = document.getElementById("startBtn");

    if (startBtn) {

        startBtn.addEventListener("click", () => {

            document
                .getElementById("letter")
                .scrollIntoView({

                    behavior: "smooth"

                });

        });

    }

    /* -----------------------------
       Hero Animation
    ------------------------------ */

    if (typeof gsap !== "undefined") {

        gsap.from(".hero-content", {

            opacity: 0,

            y: 120,

            duration: 1.8,

            ease: "power4.out"

        });

        gsap.from("nav", {

            y: -80,

            opacity: 0,

            duration: 1,

            delay: .3

        });

    }

    /* -----------------------------
       Love Letter Typing
    ------------------------------ */

    const letter = document.getElementById("loveLetter");

    if (letter) {

        let index = 0;

        const text = CONFIG.loveLetter.trim();

        function typeLetter() {

            if (index < text.length) {

                letter.innerHTML += text.charAt(index);

                index++;

                setTimeout(typeLetter, 25);

            }

        }

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    typeLetter();

                    observer.disconnect();

                }

            });

        });

        observer.observe(letter);

    }

    /* -----------------------------
       Navbar Active Link (Intersection Observer)
    ------------------------------ */

    const links = document.querySelectorAll("nav a");

    const sections = document.querySelectorAll("section");

    const navObserverOptions = {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0
    };

    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                links.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === "#" + id) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });

    /* -----------------------------
       Mobile Hamburger Menu
    ------------------------------ */

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {

        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("nav-active");
            hamburger.classList.toggle("active");
        });

        links.forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("nav-active");
                hamburger.classList.remove("active");
            });
        });

    }

});

/* =========================================================
   main.js — Part 2
   Petals • Sparkles • Cursor • Floating Notes
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ----------------------------------
       Floating Rose Petals
    ----------------------------------- */

    function createPetal() {

        const petal = document.createElement("div");

        petal.className = "petal";

        petal.innerHTML = ["🌸","🌹","💖"][Math.floor(Math.random()*3)];

        petal.style.left = Math.random()*100 + "vw";

        petal.style.animationDuration =
            6 + Math.random()*6 + "s";

        petal.style.fontSize =
            18 + Math.random()*18 + "px";

        document.body.appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },12000);

    }

    setInterval(createPetal,500);

    /* ----------------------------------
       Sparkles
    ----------------------------------- */

    function createSparkle(){

        const sparkle=document.createElement("div");

        sparkle.className="sparkle";

        sparkle.style.left=Math.random()*100+"vw";

        sparkle.style.top=Math.random()*100+"vh";

        sparkle.style.animationDuration=
        1+Math.random()*3+"s";

        document.body.appendChild(sparkle);

        setTimeout(()=>{

            sparkle.remove();

        },4000);

    }

    setInterval(createSparkle,300);

    /* ----------------------------------
       Mouse Glow & Heart Cursor Trail (Desktop Only)
    ----------------------------------- */

    const hasHover = window.matchMedia("(hover: hover)").matches;

    if (hasHover) {

        const glow=document.createElement("div");

        glow.className="cursor-glow";

        document.body.appendChild(glow);

        document.addEventListener("mousemove",(e)=>{

            glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;

        });

        document.querySelectorAll("button,a").forEach(el=>{

            el.addEventListener("mouseenter",()=>{

                glow.classList.add("active");

            });

            el.addEventListener("mouseleave",()=>{

                glow.classList.remove("active");

            });

        });

        document.addEventListener("mousemove",(e)=>{

            if(Math.random()>.75){

                const heart=document.createElement("div");

                heart.className="trail-heart";

                heart.innerHTML="❤️";

                heart.style.left=e.clientX+"px";

                heart.style.top=e.clientY+"px";

                document.body.appendChild(heart);

                setTimeout(()=>{

                    heart.remove();

                },800);

            }

        });

    }

    /* ----------------------------------
       Floating Love Notes
    ----------------------------------- */

    function floatingNote(){

        const note=document.createElement("div");

        note.className="floating-note";

        note.innerHTML=

        CONFIG.notes[
            Math.floor(
                Math.random()*CONFIG.notes.length
            )
        ];

        note.style.left=
        Math.random()*80+10+"vw";

        note.style.top="100vh";

        note.style.position="fixed";

        note.style.padding="15px 20px";

        note.style.borderRadius="18px";

        if (hasHover) {
            note.style.background = "rgba(255,255,255,.25)";
            note.style.backdropFilter = "blur(15px)";
        } else {
            note.style.background = "rgba(255,255,255,.9)";
        }

        note.style.boxShadow=
        "0 15px 30px rgba(0,0,0,.15)";

        note.style.zIndex="50";

        note.style.color="#ff4d88";

        note.style.fontWeight="600";

        note.style.transition="10s linear";

        document.body.appendChild(note);

        requestAnimationFrame(()=>{

            note.style.transform="translateY(-120vh)";

        });

        setTimeout(()=>{

            note.remove();

        },10000);

    }

    setInterval(floatingNote,5000);

    /* ----------------------------------
       Hero Floating Animation
    ----------------------------------- */

    if(typeof gsap!=="undefined"){

        gsap.to(".hero-content",{

            y:-20,

            repeat:-1,

            yoyo:true,

            ease:"sine.inOut",

            duration:3

        });

    }

    /* ----------------------------------
       Scroll Fade Sections
    ----------------------------------- */

    const hidden=document.querySelectorAll("section");

    const revealObserver=

    new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:.15

    });

    hidden.forEach(sec=>{

        sec.classList.add("hidden");

        revealObserver.observe(sec);

    });

});

/* =========================================================
   main.js — Part 3
   Gallery • Timeline • Reasons • Memory Carousel
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ----------------------------------
       Build Photo Gallery
    ----------------------------------- */

    const galleryGrid = document.getElementById("galleryGrid");

    if (galleryGrid && CONFIG.gallery.length) {

        CONFIG.gallery.forEach((image, index) => {

            const card = document.createElement("div");
            card.className = "gallery-card";
            card.setAttribute("data-aos", "zoom-in");

            card.innerHTML = `
                <a href="${image}"
                   data-lightbox="love-gallery"
                   data-title="Memory ${index + 1} ❤️">

                    <img
                        src="${image}"
                        loading="lazy"
                        decoding="async"
                        alt="Memory ${index + 1}">
                </a>

                <div class="caption">
                    Our Beautiful Memory #${index + 1}
                </div>
            `;

            galleryGrid.appendChild(card);

        });

    }

    /* ----------------------------------
       Reasons Cards
    ----------------------------------- */

    const reasonsGrid = document.getElementById("reasonsGrid");

    if (reasonsGrid) {

        CONFIG.reasons.forEach((reason, index) => {

            const card = document.createElement("div");

            card.className = "reason-card";

            card.setAttribute("data-aos", "fade-up");

            card.setAttribute("data-aos-delay", index * 60);

            card.innerHTML = `

                <h3>❤️ Reason ${index + 1}</h3>

                <p>${reason}</p>

            `;

            reasonsGrid.appendChild(card);

        });

    }

    /* ----------------------------------
       Dynamic Timeline
    ----------------------------------- */

    const timelineContainer = document.querySelector(".timeline");

    if (timelineContainer) {

        timelineContainer.innerHTML = "";

        CONFIG.timeline.forEach((item, index) => {

            const event = document.createElement("div");

            event.className = "event";

            event.setAttribute("data-aos",
                index % 2 === 0 ? "fade-right" : "fade-left");

            event.innerHTML = `

                <h2>${item.icon}</h2>

                <span>${item.title}</span>

                <p>${item.description}</p>

            `;

            timelineContainer.appendChild(event);

        });

    }

    /* ----------------------------------
       Memory Carousel
    ----------------------------------- */

    const slider = document.querySelector(".slider");

    if (slider) {

        CONFIG.memories.forEach(memory => {

            const card = document.createElement("div");

            card.className = "memory";

            card.innerHTML = `

                <img
                    src="${memory.image}"
                    loading="lazy"
                    decoding="async"
                    alt="${memory.title}">

                <div class="memory-content">

                    <h3>${memory.title}</h3>

                    <small>${memory.date}</small>

                    <p>

                        ${memory.description}

                    </p>

                </div>

            `;

            slider.appendChild(card);

        });

    }

    /* ----------------------------------
       Auto Sliding Carousel
    ----------------------------------- */

    let autoIndex = 0;

    function autoSlide() {

        if (!slider) return;

        autoIndex++;

        if (autoIndex >= slider.children.length) {

            autoIndex = 0;

        }

        slider.scrollTo({

            left:
                slider.children[autoIndex].offsetLeft,

            behavior: "smooth"

        });

    }

    setInterval(autoSlide, 4000);

    if (typeof gsap !== "undefined") {

        gsap.utils.toArray(".memory").forEach(card => {

            gsap.from(card, {

                x: 80,

                opacity: 0,

                duration: 1,

                scrollTrigger: {

                    trigger: card,

                    start: "top 90%"

                }

            });

        });

    }

    /* ----------------------------------
       Image Fade In
    ----------------------------------- */

    document.querySelectorAll("img").forEach(img => {

        img.classList.add("lazy");

        function handleLoad() {
            img.classList.remove("lazy");
            img.classList.add("loaded");
        }

        if (img.complete) {
            handleLoad();
        } else {
            img.onload = handleLoad;
            img.onerror = () => {
                img.classList.remove("lazy");
                img.classList.add("loaded");
            };
        }

    });

});

/* =========================================================
   main.js — Part 4 (Final)
   Counter • Heart • Music • Surprise • Finale
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       LOVE COUNTER
    ===================================== */

    const startDate = new Date(CONFIG.relationshipStart);

    function updateCounter(){

        const now = new Date();

        let diff = now - startDate;

        if(diff < 0) diff = 0;

        const seconds = Math.floor(diff/1000)%60;
        const minutes = Math.floor(diff/60000)%60;
        const hours   = Math.floor(diff/3600000)%24;
        const daysTotal= Math.floor(diff/86400000);

        const years = Math.floor(daysTotal/365);
        const months = Math.floor((daysTotal%365)/30);
        const days = Math.floor((daysTotal%365)%30);

        document.getElementById("years").textContent=years;
        document.getElementById("months").textContent=months;
        document.getElementById("days").textContent=days;
        document.getElementById("hours").textContent=hours;
        document.getElementById("minutes").textContent=minutes;
        document.getElementById("seconds").textContent=seconds;
    }

    updateCounter();

    setInterval(updateCounter,1000);

    /* =====================================
       LOVE METER
    ===================================== */

    if(typeof gsap!=="undefined"){

        gsap.from(".meterCircle",{

            scale:0,

            duration:2,

            ease:"elastic.out(1,0.5)"

        });

    }

    /* =====================================
       MUSIC PLAYER
    ===================================== */

    const music=document.getElementById("bgMusic");

    const musicBtn=document.getElementById("musicBtn");

    const volume=document.getElementById("volume");

    if(music){

        music.volume=.5;

    }

    if(volume){

        volume.addEventListener("input",()=>{

            music.volume=volume.value;

        });

    }

    if(musicBtn){

        musicBtn.addEventListener("click",()=>{

            if(music.paused){

                music.play();

                musicBtn.innerHTML="⏸";

            }else{

                music.pause();

                musicBtn.innerHTML="▶";

            }

        });

    }

    /* =====================================
       HEART INTERACTION
    ===================================== */

    const heart=document.getElementById("heart3D");

    if(heart){

        heart.addEventListener("click",()=>{

            if(typeof gsap!=="undefined"){

                gsap.fromTo(

                    heart,

                    {

                        scale:1

                    },

                    {

                        scale:1.35,

                        repeat:1,

                        yoyo:true,

                        duration:.3

                    }

                );

            }

            if(typeof confetti==="function"){

                confetti({

                    particleCount:250,

                    spread:150,

                    origin:{y:.6}

                });

            }

            const msg=document.createElement("div");

            msg.innerHTML="❤️ I Love You Vaishu ❤️";

            msg.style.position="fixed";

            msg.style.top="50%";

            msg.style.left="50%";

            msg.style.transform="translate(-50%,-50%)";

            msg.style.fontSize="3rem";

            msg.style.color="#ff4d88";

            msg.style.fontFamily="Great Vibes";

            msg.style.zIndex="99999";

            msg.style.textShadow="0 0 20px white";

            document.body.appendChild(msg);

            setTimeout(()=>{

                msg.remove();

            },2500);

        });

    }

    /* =====================================
       SURPRISE BUTTON
    ===================================== */

    const surprise=document.getElementById("surpriseBtn");

    if(surprise){

        surprise.addEventListener("click",()=>{

            if(typeof confetti==="function"){

                const duration=5000;

                const end=Date.now()+duration;

                (function frame(){

                    confetti({

                        particleCount:8,

                        spread:360,

                        startVelocity:35,

                        origin:{

                            x:Math.random(),

                            y:Math.random()-0.2

                        }

                    });

                    if(Date.now()<end){

                        requestAnimationFrame(frame);

                    }

                })();

            }

            alert(CONFIG.surpriseTitle);

        });

    }

    /* =====================================
       ENDING TEXT
    ===================================== */

    const ending=document.querySelector("#ending h1");

    if(ending && typeof gsap!=="undefined"){

        gsap.from(

            ending,

            {

                opacity:0,

                y:100,

                duration:2,

                scrollTrigger:{

                    trigger:"#ending",

                    start:"top 70%"

                }

            }

        );

    }

    /* =====================================
       KAYAKING EASTER EGG
    ===================================== */

    let clicks=0;

    if(heart){

        heart.addEventListener("click",()=>{

            clicks++;

            if(clicks===7){

                alert("🛶 Every adventure with you, especially our kayaking day, will always have a special place in my heart. ❤️");

            }

        });

    }

    /* =====================================
       AUTO HEART BURST EVERY 30 SEC
    ===================================== */

    setInterval(()=>{

        if(typeof confetti==="function"){

            confetti({

                particleCount:30,

                spread:80,

                origin:{y:.15},

                shapes:["heart"]

            });

        }

    },30000);

    console.log("❤️ Happy Girlfriend's Day Website Loaded Successfully ❤️");

});