export const engineRoute = ({ path = "", state = {}, replace = false }) => {
  let finalPath = path;

  if (replace) {
    window.history.replaceState(state, "", finalPath);
  } else {
    window.history.pushState(state, "", finalPath);
  }
  window.dispatchEvent(new PopStateEvent("popstate"));
};
