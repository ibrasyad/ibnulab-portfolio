const dialog = document.querySelector('.article-lightbox');
  const articleBody = document.querySelector('.article .body');

  if (dialog instanceof HTMLDialogElement && articleBody) {
    const viewerImage = dialog.querySelector('.article-lightbox__image');
    const caption = dialog.querySelector('.article-lightbox__caption');
    const count = dialog.querySelector('.article-lightbox__count');
    const closeButton = dialog.querySelector('.article-lightbox__close');
    const previousButton = dialog.querySelector('.article-lightbox__previous');
    const nextButton = dialog.querySelector('.article-lightbox__next');
    const thumbnails = dialog.querySelector('.article-lightbox__thumbnails');
    let images = [];
    let activeIndex = 0;
    let previousFocus = null;

    const collectImages = () => [...articleBody.querySelectorAll('img')]
      .filter((image) => image.complete ? image.naturalWidth > 0 : true);

    const showImage = (index) => {
      images = collectImages();
      if (!images.length) return;
      activeIndex = (index + images.length) % images.length;
      const source = images[activeIndex];
      viewerImage.src = source.currentSrc || source.src;
      // The visible figcaption carries the source description; keeping the
      // adjacent image decorative avoids announcing the same text twice.
      viewerImage.alt = '';
      caption.textContent = source.alt || '';
      count.textContent = `${activeIndex + 1} / ${images.length}`;
      const restoreThumbnailFocus = thumbnails.contains(document.activeElement);
      thumbnails.replaceChildren();
      images.forEach((image, index) => {
        const thumbnail = document.createElement('button');
        const preview = document.createElement('img');
        thumbnail.type = 'button';
        thumbnail.className = 'article-lightbox__thumbnail';
        thumbnail.setAttribute('aria-label', `Show image ${index + 1}${image.alt ? `: ${image.alt}` : ''}`);
        if (index === activeIndex) thumbnail.setAttribute('aria-current', 'true');
        preview.src = image.currentSrc || image.src;
        preview.alt = '';
        preview.loading = 'lazy';
        thumbnail.append(preview);
        thumbnail.addEventListener('click', () => showImage(index));
        thumbnails.append(thumbnail);
      });
      const activeThumbnail = thumbnails.querySelector('[aria-current="true"]');
      activeThumbnail?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (restoreThumbnailFocus) activeThumbnail?.focus();
      previousButton.disabled = images.length < 2;
      nextButton.disabled = images.length < 2;
    };

    const openImage = (image) => {
      images = collectImages();
      const index = images.indexOf(image);
      if (index < 0) return;
      previousFocus = image;
      showImage(index);
      if (!dialog.open) dialog.showModal();
    };

    articleBody.addEventListener('click', (event) => {
      const image = event.target.closest('img');
      if (image && articleBody.contains(image)) {
        event.preventDefault();
        openImage(image);
      }
    });

    articleBody.querySelectorAll('img').forEach((image) => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      image.setAttribute('aria-label', image.alt ? `Enlarge image: ${image.alt}` : 'Enlarge image');
    });

    articleBody.addEventListener('keydown', (event) => {
      const image = event.target.closest('img[role="button"]');
      if (image && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        openImage(image);
      }
    });

    closeButton.addEventListener('click', () => dialog.close());
    previousButton.addEventListener('click', () => showImage(activeIndex - 1));
    nextButton.addEventListener('click', () => showImage(activeIndex + 1));

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault();
        showImage(activeIndex - 1);
      }
      if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault();
        showImage(activeIndex + 1);
      }
    });

    dialog.addEventListener('close', () => {
      viewerImage.removeAttribute('src');
      previousFocus?.focus();
      previousFocus = null;
    });
  }
