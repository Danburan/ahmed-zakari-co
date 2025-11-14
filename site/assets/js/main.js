document.addEventListener('DOMContentLoaded', function(){
  // set year in footer
  var y = new Date().getFullYear();
  var yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // navigation toggle for small screens
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', function(){
    if(mainNav.classList.contains('open')) mainNav.classList.remove('open');
    else mainNav.classList.add('open');
  });
});
