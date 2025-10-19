function debounce (fn ,delay) {
  let timer = null;
  const _debounce = function (...args) {
    if(timer) clearTimeout(timer)
    timer = setTimeout(() => {
      
    }, delay);
  }
}