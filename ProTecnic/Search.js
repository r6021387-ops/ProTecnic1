document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const items = document.querySelectorAll(".dude3");

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();

        items.forEach(item => {
            const name = item.querySelector(".hippo").textContent.toLowerCase();
            const desc = item.querySelector(".qq").textContent.toLowerCase();

            if (name.includes(query) || desc.includes(query)) {
                item.style.display = "block";
            } else {
                item.style.display = "none"; 
            }
        });
    });
});