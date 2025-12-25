const links = document.querySelectorAll(".bookmark-box a");

links.forEach(link => {
    link.addEventListener("click", () => {
        console.log(`Opening: ${link.textContent}`);
    });
});
