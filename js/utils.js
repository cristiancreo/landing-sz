function loadHTML(placeholderId, url, callback) {
  var el = document.getElementById(placeholderId);
  if (!el) return;
  fetch(url)
    .then(function(r) { return r.text(); })
    .then(function(html) {
      var tmp = document.createElement('div');
      tmp.innerHTML = html.trim();
      var node = tmp.firstElementChild;
      el.replaceWith(node);
      if (callback) callback();
    })
    .catch(function(err) {
      console.warn('loadHTML failed for ' + url, err);
    });
}

function initIncludes(basePath, callback) {
  var els = document.querySelectorAll('[data-include]');
  if (!els.length) { if (callback) callback(); return; }
  var pending = els.length;
  function done() { if (--pending === 0 && callback) callback(); }
  els.forEach(function(el) {
    var src = (basePath || '') + el.getAttribute('data-include');
    fetch(src)
      .then(function(r) { return r.text(); })
      .then(function(html) {
        var tmp = document.createElement('div');
        tmp.innerHTML = html.trim();
        el.replaceWith(tmp.firstElementChild || tmp);
        done();
      })
      .catch(function(err) {
        console.warn('initIncludes failed for ' + src, err);
        done();
      });
  });
}

function initBurger() {
  var burger = document.getElementById('burger');
  var menu   = document.getElementById('mobileMenu') || document.getElementById('mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', function() {
      var isOpen = menu.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      burger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    var triggers = menu.querySelectorAll('.navbar__mobile-dropdown-trigger');
    triggers.forEach(function(trigger) {
      trigger.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        triggers.forEach(function(other) {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            var otherMenu = other.nextElementSibling;
            if (otherMenu) otherMenu.classList.remove('open');
          }
        });
        trigger.setAttribute('aria-expanded', String(!isExpanded));
        var dropMenu = trigger.nextElementSibling;
        if (dropMenu) dropMenu.classList.toggle('open', !isExpanded);
      });
    });
  }
}

function initNavbar() {
  var currentScript = document.currentScript || (function() {
    var scripts = document.scripts;
    return scripts[scripts.length - 1];
  })();

  var scriptPath = currentScript ? currentScript.src : '';
  var basePath = scriptPath.substring(0, scriptPath.lastIndexOf('/')) || '.';
  basePath = basePath.replace('/js', '');

  var navbarPath = basePath + '/components/navbar.html';
  var footerPath = basePath + '/components/footer.html';

  loadHTML('navbar-placeholder', navbarPath, initBurger);
  loadHTML('footer-placeholder', footerPath);
}

function initFadeUp() {
  var els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) return;
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.style.opacity   = '1';
        e.target.style.transform = 'none';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(function(el) { obs.observe(el); });
}

var initScrollAnimations = initFadeUp;

function injectMockData() {
  document.querySelectorAll('[data-mock]').forEach(function(el) {
    var path = el.getAttribute('data-mock').split('.');
    var val = window;
    for (var i = 0; i < path.length; i++) {
      if (val == null) break;
      val = val[path[i]];
    }
    if (val != null) el.textContent = val;
  });
}

function renderFeatureSection(cfg) {
  var pills = (cfg.pills || []).map(function(p) {
    return '<span class="bio-pill"><i class="fa-solid fa-' + p.icon + '"></i> ' + p.label + '</span>';
  }).join('');
  var badge1 = cfg.badge1
    ? '<div class="bio-badge bio-badge--1"><i class="fa-solid fa-' + cfg.badge1.icon + '"></i> ' + cfg.badge1.label + '</div>'
    : '';
  var badge2 = cfg.badge2
    ? '<div class="bio-badge bio-badge--2"><i class="fa-solid fa-' + cfg.badge2.icon + '"></i> ' + cfg.badge2.label + '</div>'
    : '';
  var visId = cfg.visualId ? ' id="' + cfg.visualId + '"' : '';
  return (
    '<section class="bio-feature ' + (cfg.bg || 'bio-feature--white') + '">' +
      '<div class="bio-feature__inner' + (cfg.reverse ? ' bio-feature__inner--rev' : '') + '">' +
        '<div>' +
          '<div class="bio-feature__eyebrow">' +
            '<span class="bio-feature__num">' + cfg.num + '</span>' +
            '<span class="bio-feature__tag">' + cfg.tag + '</span>' +
          '</div>' +
          '<h2 class="bio-feature__title">' + cfg.title + '</h2>' +
          '<p class="bio-feature__desc">' + cfg.desc + '</p>' +
          '<div class="bio-feature__pills">' + pills + '</div>' +
        '</div>' +
        '<div class="bio-vis"' + visId + '>' +
          badge1 + badge2 + (cfg.visualHTML || '') +
        '</div>' +
      '</div>' +
    '</section>'
  );
}

document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initBurger();
  initFadeUp();
  injectMockData();
});
