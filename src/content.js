document.addEventListener("DOMContentLoaded", () => {
  console.log("YouTube page loaded - content script active");

  // Example: find all input boxes and change placeholder text
  const inputs = document.querySelectorAll("input[type='text'], textarea");
  inputs.forEach(input => {
    input.placeholder = "Modified by extension";
  });
});
