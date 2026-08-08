// Gallery viewer: every album card keeps its own images and review text.
const modal = document.querySelector('#albumModal');
const modalImage = document.querySelector('#modalImage');
const modalTitle = document.querySelector('#modalTitle');
const modalCaption = document.querySelector('#modalCaption');
const modalReview = document.querySelector('#modalReview');
const counter = document.querySelector('#slideCounter');
const thumbs = document.querySelector('#modalThumbs');

let slides = [];
let activeSlide = 0;

function renderSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  const slide = slides[activeSlide];

  modalImage.src = slide.src;
  modalImage.alt = slide.alt;
  modalCaption.textContent = slide.caption;
  counter.textContent = `${activeSlide + 1} / ${slides.length}`;

  thumbs.querySelectorAll('button').forEach((button, thumbIndex) => {
    button.classList.toggle('active', thumbIndex === activeSlide);
  });
}

function openAlbum(card) {
  modalTitle.textContent = card.dataset.album;
  modalReview.textContent = card.dataset.review;
  slides = [...card.querySelectorAll('.album-images img')].map(image => ({
    src: image.src,
    alt: image.alt,
    caption: image.dataset.caption || image.alt
  }));

  thumbs.innerHTML = '';
  slides.forEach((slide, index) => {
    const button = document.createElement('button');
    button.innerHTML = `<img src="${slide.src}" alt="${slide.alt}">`;
    button.addEventListener('click', () => renderSlide(index));
    thumbs.append(button);
  });

  renderSlide(0);
  modal.showModal();
}

document.querySelectorAll('.gallery-card').forEach(card => {
  card.querySelector('.album-open').addEventListener('click', () => openAlbum(card));
});

document.querySelector('.modal-close').addEventListener('click', () => modal.close());
document.querySelector('.previous').addEventListener('click', () => renderSlide(activeSlide - 1));
document.querySelector('.next').addEventListener('click', () => renderSlide(activeSlide + 1));

document.addEventListener('keydown', event => {
  if (!modal.open) return;
  if (event.key === 'ArrowLeft') renderSlide(activeSlide - 1);
  if (event.key === 'ArrowRight') renderSlide(activeSlide + 1);
});
