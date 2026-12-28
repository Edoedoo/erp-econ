const dropdownRegistry = new Set();
let popstateRegistered = false;
const resetDropdown = () => {
  dropdownRegistry.forEach((set) => {
    set(null);
  });
};

export const handleShowDropdown = (key, set) => {
  dropdownRegistry.add(set);

  if (!popstateRegistered) {
    window.addEventListener("popstate", resetDropdown);
    popstateRegistered = true;
  }
  set((prev) => (prev === key ? null : key));
};

export const handleCloseDropdownOutside = ({
  e,
  refSearch,
  refHeaderCenter,
  // setShowDropdown,
  setDropdownSearch,
  setShowDropdownHeaderCenter,
}) => {
  if (refSearch?.current && !refSearch.current.contains(e.target)) {
    setDropdownSearch(null);
    // setOpenDropdown(null);
  }
  if (refHeaderCenter?.current && !refHeaderCenter.current.contains(e.target)) {
    setShowDropdownHeaderCenter(null);
  }
};
