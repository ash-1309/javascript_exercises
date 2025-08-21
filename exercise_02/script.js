// Learn Debouncing & Throttling in JavaScript

const delayTime = 500;
const debouncedInput = document.getElementById('debounced-input');
const throttledInput = document.getElementById('throttled-input');

function handleDebouncedInput(e) {
  if (e.target.value !== '') {
    console.log(e.target.value);
  }
};

function handleThrottledInput(e) {
  if (e.target.value !== '') {
    console.log(e.target.value);
  }
};

function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
};

function throttle(fn, delay) {
  let timerId = null;
  return function (...args) {
    if (timerId) return;
    timerId = setTimeout(() => {
      timerId = null;
      fn(...args);
    }, delay);
  };
}

const debouncedFunc = debounce(handleDebouncedInput, delayTime);
const throttledFunc = throttle(handleThrottledInput, delayTime);

debouncedInput.addEventListener('input', debouncedFunc);
throttledInput.addEventListener('input', throttledFunc);