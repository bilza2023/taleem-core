export function requestMedia({ setMode, slideIndex, slideType, itemIndex, spItemIndex = null }) {
  let target;

  switch (slideType) {
    case 'imageSlide':
      target = { slideIndex, slideType, itemIndex };
      break;

    case 'imageWithText':
      target = { slideIndex, slideType, itemIndex };
      break;

    case 'imageAndBullets':
      target = { slideIndex, slideType, itemIndex };
      break;

    case 'imageGrid':
      target = { slideIndex, slideType, itemIndex };
      break;

    case 'narrationSlide':
      target = { slideIndex, slideType, itemIndex };
      break;

    case 'eq':
      target = { slideIndex, slideType, itemIndex, spItemIndex };
      break;

    default:
      console.warn('Media routing: unsupported slide type:', slideType);
      return;
  }

  setMode('media', target);
}