/* Navbar តូច និងមានស្រមោល ពេលរមូរចុះក្រោម */
(function () {
  var bar = document.querySelector(".top-bar");
  if (!bar) return;
  function update() { bar.classList.toggle("scrolled", window.scrollY > 30); }
  update();
  window.addEventListener("scroll", update, { passive: true });
})();
