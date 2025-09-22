document.addEventListener("DOMContentLoaded", () => {
    const filterBtn = document.getElementById("filterBtn");
    const minPriceInput = document.getElementById("minPrice");
    const maxPriceInput = document.getElementById("maxPrice");

    filterBtn.addEventListener("click", () => {
        const minPrice = parseInt(minPriceInput.value) || 0;
        const maxPrice = parseInt(maxPriceInput.value) || Infinity;

        
        const products = document.querySelectorAll(".dude3");

        products.forEach(product => {
            const priceElement = product.querySelector(".ii");
            if (priceElement) {
                const priceText = priceElement.textContent.replace("тг", "").trim();
                const price = parseInt(priceText);

                if (price >= minPrice && price <= maxPrice) {
                    product.style.display = "block";
                } else {
                    product.style.display = "none";
                }
            }
        });
    });
});