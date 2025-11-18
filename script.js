/* Interactivity: nav toggle, filters, modal, theme, smooth scroll */
document.addEventListener('DOMContentLoaded', function(){
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle for small screens
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', ()=> {
    nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
    nav.style.flexDirection = 'column';
  });

  // smooth links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
      if(window.innerWidth < 800){ nav.style.display = ''; }
    });
  });

  // filters
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.project-card');
  filters.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      filters.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');
      cards.forEach(c=>{
        if(f === 'all' || c.getAttribute('data-type') === f) c.style.display = '';
        else c.style.display = 'none';
      });
    });
  });

  // modal view
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  document.querySelectorAll('.view-btn').forEach((b, i)=>{
    b.addEventListener('click', (e)=>{
      const card = e.target.closest('.project-card');
      const title = card.dataset.title;
      const desc = card.dataset.desc;
      const tech = card.dataset.tech;
      const link = card.dataset.link;
      modalBody.innerHTML = `<h2>${title}</h2><p class="muted">${tech}</p><p>${desc}</p><p><a href="${link}" target="_blank">Open project / repo</a></p>`;
      modal.setAttribute('aria-hidden','false');
    });
  });
  modalClose.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
  modal.addEventListener('click', (e)=> { if(e.target === modal) modal.setAttribute('aria-hidden','true'); });

  // theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const current = localStorage.getItem('theme') || 'light';
  if(current === 'dark') document.documentElement.setAttribute('data-theme','dark');
  themeToggle.addEventListener('click', ()=>{
    const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', now === 'dark' ? 'dark' : 'light');
    localStorage.setItem('theme', now);
  });

});


function loopTypeWriter(element, speed = 50, pause = 3000) {
  const text = element.dataset.text;

  function typeText() {
    let i = 0;
    element.textContent = '';

    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        setTimeout(eraseText, pause);
      }
    }

    function eraseText() {
      let j = text.length;
      function erase() {
        if (j >= 0) {
          element.textContent = text.slice(0, j);
          j--;
          setTimeout(erase, speed / 2); // erase faster than typing
        } else {
          setTimeout(typeText, 500); // small pause before typing again
        }
      }
      erase();
    }

    type();
  }

  typeText();
}

// Apply to all typewriter elements
document.querySelectorAll('.typewriter').forEach(el => {
  loopTypeWriter(el, 50, 3000);
});


function sequentialTypeWriter(elements, speed = 50, pause = 3000) {
  let current = 0;

  function typeNext() {
    if (current >= elements.length) current = 0;
    const el = elements[current];
    const text = el.dataset.text;
    let i = 0;
    el.textContent = '';

    function type() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        setTimeout(() => {
          erase();
        }, pause);
      }
    }

    function erase() {
      let j = text.length;
      function eraseChar() {
        if (j >= 0) {
          el.textContent = text.slice(0, j);
          j--;
          setTimeout(eraseChar, speed / 2);
        } else {
          current++;
          setTimeout(typeNext, 500);
        }
      }
      eraseChar();
    }

    type();
  }

  typeNext();
}

// Apply to hero elements sequentially
const heroElements = [
  document.querySelector('.hero h2'),
  document.querySelector('.hero p.lead')
];

// Add data-text attributes dynamically
heroElements[0].dataset.text = heroElements[0].textContent;
heroElements[1].dataset.text = heroElements[1].textContent;

sequentialTypeWriter(heroElements, 50, 3000);