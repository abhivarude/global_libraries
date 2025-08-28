var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var index_exports = {};
__export(index_exports, {
  debounce: () => debounce,
  rateLimiter: () => rateLimiter,
  throttle: () => throttle
});
module.exports = __toCommonJS(index_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  debounce,
  rateLimiter,
  throttle
});
