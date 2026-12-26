
export function requestMedia({ setMode, slideIndex, slideType, itemIndex = null }) {
  setMode('media', {
    slideIndex,
    slideType,
    itemIndex
  });
}
