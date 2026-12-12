// Shared site behaviour: mobile navigation toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  function setOpen(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  // Open or close when the button is tapped
  toggle.addEventListener('click', function (event) {
    event.stopPropagation();
    setOpen(!links.classList.contains('open'));
  });

  // Close after a link is chosen
  links.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  // Close when tapping outside the menu
  document.addEventListener('click', function (event) {
    if (!links.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });

  // Close with the Escape key
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setOpen(false);
  });

  // Reset when the window grows back to desktop width
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) setOpen(false);
  });
});
