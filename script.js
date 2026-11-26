// Click any project screenshot or certificate to enlarge it.
// Arrow keys / buttons move through images in the same group. Esc or click outside to close.
(function () {
  const box = document.getElementById("lightbox");
  const big = box.querySelector("img");
  const caption = box.querySelector(".lb-caption");
  let group = [];
  let index = 0;

  function show(i) {
    index = (i + group.length) % group.length;
    big.src = group[index].src;
    big.alt = group[index].alt;
    caption.textContent = group[index].alt;
    const multi = group.length > 1;
    box.querySelector(".lb-prev").style.display = multi ? "" : "none";
    box.querySelector(".lb-next").style.display = multi ? "" : "none";
  }

  function open(img) {
    const parent = img.closest(".gallery");
    group = parent ? Array.from(parent.querySelectorAll("img")) : [img];
    show(group.indexOf(img));
    box.classList.add("open");
    box.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function close() {
    box.classList.remove("open");
    box.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery img, .cert img").forEach(function (img) {
    img.addEventListener("click", function () { open(img); });
  });

  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(index - 1); });
  box.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(index + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });

  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();

// Copy email button (works on any host, including where mailto links are blocked)
(function () {
  const btn = document.getElementById("copy-email");
  if (!btn) return;
  const email = "hjayasinghe764@gmail.com";
  btn.addEventListener("click", function () {
    const done = function () { btn.textContent = "Email copied"; setTimeout(function () { btn.textContent = "Copy email"; }, 2000); };
    const fallback = function () {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(".email"));
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
      btn.textContent = "Press Ctrl/Cmd + C";
    };
    try { navigator.clipboard.writeText(email).then(done, fallback); } catch (e) { fallback(); }
  });
})();
