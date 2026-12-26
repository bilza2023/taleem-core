
export function recieveMedia({ asset, target, applyAsset, setMode }) {
  if (!asset || !target || typeof applyAsset !== 'function') return;

  applyAsset({
    asset,
    slideIndex: target.slideIndex,
    slideType: target.slideType,
    itemIndex: target.itemIndex
  });

  setMode('edit');
}
