
const boot = document.querySelector("#boot");
document.querySelector("#enter").addEventListener("click", () => {
    boot.classList.add("hide"); setMusic(true); document.body.style.overflow = "hidden"; show.classList.add("on"); go(0);
    setTimeout(() => boot.remove(), 900);
});
document.querySelectorAll(".reason").forEach(button => button.addEventListener("click", () => button.classList.toggle("open")));
document.querySelector("#reveal").addEventListener("click", () => {
    document.querySelector("#secretMessage").classList.add("show");
    document.querySelector("#reveal").textContent = "MESSAGE UNLOCKED ♥";
});

const lightbox = document.querySelector("#photoLightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
function openPhoto(card) {
    const image = card.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = card.querySelector("h3")?.textContent || image.alt;
    lightbox.classList.add("open");
}
document.querySelectorAll(".gallery-photo").forEach(card => {
    card.addEventListener("click", () => openPhoto(card));
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openPhoto(card); }
    });
});
function closePhoto() { lightbox.classList.remove("open"); lightboxImage.src = ""; }
document.querySelector("#lightboxClose").addEventListener("click", closePhoto);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closePhoto(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closePhoto(); });

const canvas = document.querySelector("#stars"), ctx = canvas.getContext("2d");
let stars = [];
function resize() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); stars = Array.from({ length: 95 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.2 + .2, a: Math.random() * .65 + .15, s: Math.random() * .006 + .002 })); }
function draw() { ctx.clearRect(0, 0, innerWidth, innerHeight); stars.forEach(p => { p.a += p.s; if (p.a > .8 || p.a < .12) p.s *= -1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(242,210,218,${p.a})`; ctx.fill(); }); requestAnimationFrame(draw); }
addEventListener("resize", resize); resize(); draw();

// Music: MP3 built into this page
const musicBtn = document.querySelector("#music"), song = document.querySelector("#song");
let playing = false;
function label(on) { playing = on; musicBtn.textContent = on ? "♪ MUSIC ON" : "♪ MUSIC OFF"; musicBtn.setAttribute("aria-pressed", on) }
function setMusic(on) { if (on) song.play().then(() => label(true)).catch(() => label(false)); else { song.pause(); label(false) } }
musicBtn.addEventListener("click", () => setMusic(!playing));

// Six-photo slideshow
const show = document.querySelector("#show");
const photos = [...document.querySelectorAll(".gallery-photo")].slice(0, 6).map(c => ({ src: c.querySelector("img").src, title: c.querySelector("h3").textContent }));
const slides = photos.map(p => { const d = document.createElement("div"); d.className = "slide";["bg", "fg"].forEach(k => { const i = new Image(); i.src = p.src; i.className = k; i.alt = k === "fg" ? p.title : ""; d.appendChild(i) }); document.querySelector("#slides").appendChild(d); return d });
let at = 0, auto;
function go(n) {
    if (n >= slides.length) return finish();
    at = Math.max(0, n); slides.forEach((d, i) => d.classList.toggle("on", i === at));
    document.querySelector("#cap").textContent = photos[at].title;
    document.querySelector("#count").textContent = (at + 1) + " / " + slides.length;
    document.querySelector("#back").disabled = at === 0;
    document.querySelector("#next").textContent = at === slides.length - 1 ? "OUR WORLD" : "NEXT";
    clearTimeout(auto); auto = setTimeout(() => go(at + 1), 5500);
}
function finish() {
    clearTimeout(auto); document.body.style.overflow = ""; scrollTo(0, 0);
    document.body.classList.add("ready"); show.classList.remove("on");
}
document.querySelector("#next").onclick = () => go(at + 1);
document.querySelector("#back").onclick = () => go(at - 1);
document.querySelector("#skip").onclick = finish;
document.addEventListener("keydown", e => { if (!show.classList.contains("on")) return; if (e.key === "ArrowRight") go(at + 1); if (e.key === "ArrowLeft") go(at - 1); if (e.key === "Escape") finish() });
