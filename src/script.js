const click_listener = document
    .querySelector('[aria-label="Share"]')
    .addEventListener("click",
        function () {
            if (window
                .getComputedStyle(document
                    .getElementsByClassName("style-scope ytd-popup-container")[1],
                    null).display === "block") {

                var here = document.getElementById("share-url");

                here.value = here.value.replace(/[?&]si=[^?&]+/, "");
            }
        });
my_element.addEventListener("click", function (e) {
  console.log(this.className); // logs the className of my_element
  console.log(e.currentTarget === this); // logs `true`
});
