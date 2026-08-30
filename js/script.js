document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Header shadow on scroll
  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () {
    if (header) {
      header.style.boxShadow = window.scrollY > 10 ? '0 8px 24px rgba(0,0,0,.25)' : 'none';
    }
  });

  // Category quick-nav active state (menu page)
  var catLinks = document.querySelectorAll('.cat-nav a');
  var catSections = document.querySelectorAll('.menu-category');
  if (catLinks.length && catSections.length) {
    var byId = {};
    catLinks.forEach(function (l) {
      byId[l.getAttribute('href').replace('#', '')] = l;
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          catLinks.forEach(function (l) { l.classList.remove('active'); });
          var link = byId[entry.target.id];
          if (link) {
            link.classList.add('active');
            link.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        }
      });
    }, { rootMargin: '-160px 0px -70% 0px', threshold: 0 });
    catSections.forEach(function (s) { observer.observe(s); });
  }
});
