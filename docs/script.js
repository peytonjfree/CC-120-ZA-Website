const buttons = document.querySelectorAll("[data-toggle-target]");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const extra = document.getElementById(button.dataset.toggleTarget);
        const wasHidden = extra.hidden;

        extra.hidden = !wasHidden;
        button.setAttribute("aria-expanded", String(wasHidden));
        button.textContent = wasHidden ? "Read less" : "Read more";
    });
});
