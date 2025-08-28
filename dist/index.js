// src/index.js
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
function throttle(fn, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
function rateLimiter(fn, limit, interval) {
  let calls = 0;
  let queue = [];
  setInterval(() => {
    calls = 0;
    if (queue.length) {
      const next = queue.shift();
      next();
    }
  }, interval);
  return function(...args) {
    if (calls < limit) {
      calls++;
      fn.apply(this, args);
    } else {
      queue.push(() => fn.apply(this, args));
    }
  };
}
export {
  debounce,
  rateLimiter,
  throttle
};
