document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".add-to-favorite");


  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseInt(button.dataset.price);
      const img = button.dataset.img;
      const desc = button.dataset.desc;

      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


      let existing = favorites.find(item => item.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        favorites.push({ name, price, img, desc, quantity: 1 });
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
      alert('Добавлен в избранное!');
    });
  });


  const favoriteList = document.getElementById("favorite-list");
  const totalPriceEl = document.getElementById("total-price");

  if (favoriteList) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    renderFavorites();

    function renderFavorites() {
      favoriteList.innerHTML = "";
      let total = 0;

      favorites.forEach((item, index) => {
        total += item.price * item.quantity;

        const card = document.createElement("div");
        card.classList.add("fav-card");
        card.innerHTML = `

          <img src="${item.img}" class="gg  pon" alt="${item.name}">
          <h4 class="tx">${item.name}</h4>
          <p class="F">${item.desc}</p>
          <p class="QQ">Цена: ${item.price} тг</p>
          <div class="controls">
            <button class="decrease" data-index="${index}">➖</button>
            <span class="PPP">${item.quantity}</span>
            <button class="increase" data-index="${index}">➕</button>
            <button class="remove" data-index="${index}">Удалить</button>
          </div>
          <p class="DD"><b >Итого: ${item.price * item.quantity} тг</b></p>
        `;
        favoriteList.appendChild(card);
      });

      totalPriceEl.textContent = total;


      document.querySelectorAll(".increase").forEach(btn => {
        btn.addEventListener("click", () => {
          favorites[btn.dataset.index].quantity++;
          localStorage.setItem("favorites", JSON.stringify(favorites));
          renderFavorites();
        });
      });

      document.querySelectorAll(".decrease").forEach(btn => {
        btn.addEventListener("click", () => {
          let idx = btn.dataset.index;
          if (favorites[idx].quantity > 1) {
            favorites[idx].quantity--;
          } else {
            favorites.splice(idx, 1);
          }
          localStorage.setItem("favorites", JSON.stringify(favorites));
          renderFavorites();
        });
      });

      document.querySelectorAll(".remove").forEach(btn => {
        btn.addEventListener("click", () => {
          favorites.splice(btn.dataset.index, 1);
          localStorage.setItem("favorites", JSON.stringify(favorites));
          renderFavorites();
        });
      });
    }
  }
});

// --- Модальное окно для оплаты ---
const modal = document.getElementById("cardModal");
const buyBtn = document.querySelector(".buy");
const closeBtn = document.querySelector(".close");

if (buyBtn) {
  buyBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

const cardForm = document.getElementById("cardForm");
if (cardForm) {
  cardForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Нельзя");
    modal.style.display = "none";
  });
}