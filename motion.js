// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Shoe after shoe, the clock runs, and then the customer flies away
  const SC = ["#ff5e7e", "#3d7dff", "#ffb703", "#9b5de5", "#ff7b2e"];
  function scene(p) {
    const a = part(p, 0.03, 0.64), n = a * 12, f = part(p, 0.74, 0.8), fly = part(p, 0.86, 1), hr = 9 + part(p, 0, 0.64) * 9 + part(p, 0.7, 0.8), v = Math.sin(p * 60) * 4;
    for (let i = 0; i < 6; i++) $("g" + i).setAttribute("transform", `translate(${96 + i * 68} ${392 + Math.sin(p * 60 + i) * 5})`); $("hd").setAttribute("transform", `translate(${496} ${356 + v})`);
    for (let k = 0; k < 12; k++) { const o = 11 - k, u = Math.max(0, Math.min(1, n - o)), i = k >> 1, x = k % 2 ? 16 : -10; $("s" + k).style.opacity = u > 0 ? 1 : 0; $("s" + k).setAttribute("transform", `translate(${x + (1 - u) * 30} ${78 - (1 - u) * 190}) scale(.62) rotate(${(1 - u) * 60})`); }
    for (let i = 0; i < 9; i++) $("b" + i).style.opacity = n / 12 > (9 - i) / 9.01 ? 0 : 1; $("hh").setAttribute("transform", `rotate(${hr * 30} 490 110)`); $("mh").setAttribute("transform", `rotate(${hr * 360} 490 110)`);
    $("cp").style.opacity = 1 - f; $("bf").style.opacity = f; $("bf").setAttribute("transform", `translate(${300 + fly * 90} ${300 - fly * 120}) scale(${0.3 + f * 0.7})`); const w = 0.45 + Math.abs(Math.sin(p * 110)) * 0.55; $("wl").setAttribute("transform", `scale(${w} 1)`); $("wr").setAttribute("transform", `scale(${w} 1)`);
    let h = ""; if (f > 0) for (let k = 0; k < 12; k++) h += `<path transform="translate(${70 + k * 42} ${486 + (k % 3) * 26 - (1 - part(p, 0.74, 0.86)) * 40}) rotate(${(k * 67) % 50 - 25})" d="M-22 0V-26Q-20-36-6-34L2-32Q6-18 26-16Q34-14 34-4V6H-22Z" fill="${SC[k % 5]}"/>`; $("ps").innerHTML = h;
  }
  const AT = [0, 0.25, 0.5, 0.77]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
