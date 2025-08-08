let currentImageIndex = 0;
const images = Array.from(document.querySelectorAll('.gallery-item img'));

function openLightbox(index) {
  currentImageIndex = index;
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  lightboxImg.src = images[currentImageIndex].src;
  lightbox.style.display = 'block';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.style.display = 'none';
}

function nextImage() {
  currentImageIndex++;
  if (currentImageIndex >= images.length) {
    currentImageIndex = 0;
  }

  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = images[currentImageIndex].src;
}

function prevImage() {
  currentImageIndex--;
  if (currentImageIndex < 0) {
    currentImageIndex = images.length - 1;
  }

  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = images[currentImageIndex].src;
}

function filterImages(category) {
  const items = document.querySelectorAll('.gallery-item');

  items.forEach(item => {
    const match = item.classList.contains(category);
    if (category === 'all' || match) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}
