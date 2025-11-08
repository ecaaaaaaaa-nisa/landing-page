// Baner gergeser
(function(){
  const slider = document.getElementById('slider');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const dotsContainer = document.getElementById('dots');
  let current = 0;
  let autoplayTimer = null;
  const AUTOPLAY_MS = 4500;
  function createDots(){
    slides.forEach((s,i)=>{
      const btn = document.createElement('button');
      btn.className = 'dot' + (i===0 ? ' active' : '');
      btn.setAttribute('aria-label', `Go to slide ${i+1}`);
      btn.setAttribute('data-index', i);
      btn.setAttribute('role','tab');
      dotsContainer.appendChild(btn);
      btn.addEventListener('click', ()=> goTo(i));
    });
  }
  function updateUI(){
    slides.forEach((s,i)=>{
      const isActive = i===current;
      s.classList.toggle('active', isActive);
      s.setAttribute('aria-hidden', (!isActive).toString());
    });
    const dots = Array.from(dotsContainer.children);
    dots.forEach((d,i)=> d.classList.toggle('active', i===current));
  }
  function goTo(index){
    current = ((index % slides.length) + slides.length) % slides.length;
    updateUI();
    restartAutoplay();
  }
  function next(){
    goTo(current + 1);
  }
  function prev(){
    goTo(current - 1);
  }
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowLeft') prev();
    if(e.key === 'ArrowRight') next();
  });
  let startX = 0;
  slider.addEventListener('touchstart', (e)=> {
    startX = e.changedTouches[0].screenX;
  }, {passive:true});
  slider.addEventListener('touchend', (e)=> {
    const dx = e.changedTouches[0].screenX - startX;
    if(Math.abs(dx) > 40){
      if(dx < 0) next();
      else prev();
    }
  });
  function startAutoplay(){
    stopAutoplay();
    autoplayTimer = setInterval(next, AUTOPLAY_MS);
  }
  function stopAutoplay(){
    if(autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
  function restartAutoplay(){
    stopAutoplay();
    startAutoplay();
  }
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
  slider.addEventListener('focusin', stopAutoplay);
  slider.addEventListener('focusout', startAutoplay);
  createDots();
  updateUI();
  startAutoplay();
})();

// Kategori
(function(){
  const carousel = document.getElementById('categoryCarousel');
  const prev = document.querySelector('.cat-prev');
  const next = document.querySelector('.cat-next');

  if(!carousel) return;
  function getScrollAmount(){
    const card = carousel.querySelector('.cat-card');
    if(!card) return 220;
    const style = window.getComputedStyle(card);
    const w = card.offsetWidth;
    const gap = parseInt(getComputedStyle(carousel).gap) || 16;
    return w + gap;
  }
  prev.addEventListener('click', ()=> {
    carousel.scrollBy({ left: -getScrollAmount()*1.5, behavior: 'smooth' });
  });
  next.addEventListener('click', ()=> {
    carousel.scrollBy({ left: getScrollAmount()*1.5, behavior: 'smooth' });
  });
  let isDown = false;
  let startX;
  let scrollLeft;
  carousel.addEventListener('mousedown', (e)=>{
    isDown = true;
    carousel.classList.add('dragging');
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
    e.preventDefault();
  });
  window.addEventListener('mouseup', ()=> {
    isDown = false;
    carousel.classList.remove('dragging');
  });
  carousel.addEventListener('mousemove', (e)=>{
    if(!isDown) return;
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1; 
    carousel.scrollLeft = scrollLeft - walk;
  });
  let touchStartX = 0;
  let touchStartScroll = 0;
  carousel.addEventListener('touchstart', (e)=> {
    touchStartX = e.touches[0].clientX;
    touchStartScroll = carousel.scrollLeft;
  }, {passive:true});
  carousel.addEventListener('touchmove', (e)=> {
    const dx = e.touches[0].clientX - touchStartX;
    carousel.scrollLeft = touchStartScroll - dx;
  }, {passive:true});
  const wrapper = document.querySelector('.carousel-wrapper');
  if(wrapper){
    wrapper.addEventListener('keydown', (e)=>{
      if(e.key === 'ArrowLeft') prev.click();
      if(e.key === 'ArrowRight') next.click();
    });
  }
  carousel.style.scrollSnapType = 'x mandatory';
  const cards = Array.from(carousel.querySelectorAll('.cat-card'));
  cards.forEach(c => c.style.scrollSnapAlign = 'center');

})();

//  PRODUCT FILTER & INTERAKTIF 
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

// Filter Produk
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      productCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "block";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 100);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.9)";
          setTimeout(() => {
            card.style.display = "none";
          }, 200);
        }
      });
    });
  });

// Style hati 
  const wishlists = document.querySelectorAll(".wishlist i");
  wishlists.forEach(icon => {
    icon.addEventListener("click", (e) => {
      e.target.classList.toggle("fa-regular");
      e.target.classList.toggle("fa-solid");
      e.target.style.color = e.target.classList.contains("fa-solid") ? "#e74c3c" : "#1a5833";
      e.target.style.transition = "all 0.3s ease";
      e.target.style.transform = "scale(1.2)";
      setTimeout(() => (e.target.style.transform = "scale(1)"), 200);
    });
  });
});

// Review
(function(){
  const items = document.querySelectorAll(".testimonial-item");
  const dotsContainer = document.getElementById("testimonialDots");
  let current = 0;
  let timer;

  items.forEach((_, i) => {
    const dot = document.createElement("button");
    if(i === 0) dot.classList.add("active");
    dot.addEventListener("click", ()=>showSlide(i));
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll("button");

  function showSlide(i){
    items[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (i + items.length) % items.length;
    items[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function nextSlide(){
    showSlide(current + 1);
  }

  function startAuto(){
    clearInterval(timer);
    timer = setInterval(nextSlide, 5000);
  }

  startAuto();
})();

// Animasi
document.addEventListener("DOMContentLoaded", () => {
  const scrollElements = document.querySelectorAll(
    ".scroll-animate, .scroll-fade, .scroll-slide-left, .scroll-slide-right"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  scrollElements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.1}s`;
  observer.observe(el);
});
});
// minimal enhancer untuk landing page supaya tombol Add to Cart memicu popup
document.addEventListener('DOMContentLoaded', () => {
  // open popup when Add To Cart clicked (prevent card click)
  document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      // detail: try to find parent product id/title
      const card = e.target.closest('.product-card');
      const title = card?.querySelector('.product-info h4')?.textContent || '';
      const id = (title || '').toLowerCase().replace(/\s+/g, '-');
      window.dispatchEvent(new CustomEvent('openPopup', { detail: { source: id } }));
    });
  });

  // open product-detail page when click on card (image/title area) - original behavior preserved
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-cart') || e.target.closest('.wishlist') || e.target.closest('button')) return;
      const title = card.querySelector('.product-info h4')?.textContent || '';
      const id = title.toLowerCase().replace(/\s+/g, '-');
      window.location.href = `product-detail.html?product=${id}`;
    });
  });
});
