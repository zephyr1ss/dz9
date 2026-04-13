let containers = document.querySelectorAll(".container");

containers.forEach(function (container) {
    let openBtn = container.querySelector(".open");
    let closeBtn = container.querySelector(".close");
    let win = container.querySelector(".window");

    function openWindow() {
        document.querySelectorAll(".window").forEach(function (w) {
            w.classList.remove("active");
        });
        document.querySelectorAll(".open").forEach(function (btn) {
            btn.classList.remove("active");
        });

        win.classList.add("active");
        openBtn.classList.add("active");
    }

    function closeWindow() {
        win.classList.remove("active");
        openBtn.classList.remove("active");
    }

    openBtn.addEventListener("click", openWindow);
    closeBtn.addEventListener("click", closeWindow);
});