export function recieveMedia({ asset, target, applyAsset, setMode }) {
  if (!asset || !target || typeof applyAsset !== 'function') return;

  const payload = {
    asset,
    slideIndex: target.slideIndex,
    slideType: target.slideType,
    itemIndex: target.itemIndex,
    spItemIndex: target.spItemIndex ?? null
  };

  switch (target.slideType) {
    case 'imageSlide':
      applyAsset(payload);
      break;

    case 'imageWithText':
      applyAsset(payload);
      break;

    case 'imageAndBullets':
      applyAsset(payload);
      break;

    case 'imageGrid':
      applyAsset(payload);
      break;

    case 'narrationSlide':
      applyAsset(payload);
      break;

    case 'eq':
      applyAsset(payload);
      break;

    default:
      console.warn('Media receiving: unsupported slide type:', target.slideType);
      return;
  }

  setMode('edit');
}