(function () {
  if (
    // check if dark mode are already applied
    localStorage.theme === "dark" ||
    // condition1: user has manually set the theme to dark
    (!("theme" in localStorage) &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

    // condition2: user has not chosen a theme yet and the system prefers dark mode
  ) {
    document.documentElement.classList.add("dark");
  }
})();
