let data = [];

const listeners = new Set();

let currentLocation = window.location.pathname + window.location.search;

const notify = () => {
  listeners.forEach((listener) => listener(data));
};

const checkLocation = () => {
  const location = window.location.pathname + window.location.search;

  if (location !== currentLocation) {
    currentLocation = location;
    data = [];
    notify();
  }
};

window.addEventListener("popstate", checkLocation);

export const selected = {
  get() {
    return data;
  },

  push(value) {
    data = [...data, value];
    notify();
  },

  set(value) {
    data = [...value];
    notify();
  },

  remove(id) {
    data = data.filter((item) => item.id !== id);
    notify();
  },

  clear() {
    data = [];
    notify();
  },

  subscribe(listener) {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },
};
