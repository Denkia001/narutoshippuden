// script.js
// Keep JS minimal: only set saved theme on load (no UI/debug controls)
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
