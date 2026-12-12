const input = document.getElementById("inp");

input.addEventListener("keyup", () => {
  let value = input.value.toLowerCase();

  document.querySelectorAll(".snack-card").forEach(card => {
    let name = card.querySelector(".snack-name").innerText.toLowerCase();
    card.style.display = name.includes(value) ? "block" : "none";
  });

  document.querySelectorAll(".row").forEach(row => {
    let img = row.querySelector(".section-img");
    let cards = row.querySelectorAll(".snack-card");
    if (!img || cards.length === 0) return;

    let showimg = false;
    cards.forEach(card => {
      if (card.style.display !== "none") showimg = true;
    });

    img.style.display = showimg ? "" : "none";
  });
});


const cartopen = document.querySelector('#cartopen');
const cart = document.querySelector('.popup');
const cartclose = document.querySelector('#cartclose');
const pagecontent = document.querySelector('.pagecontent');

cartopen.addEventListener('click', () => {
  cart.classList.add('active');
});

cartclose.addEventListener('click', () => {
  cart.classList.remove('active');
});


const addToCartBtns = document.querySelectorAll('#add-cart');
const cartitems = document.querySelector('#cart-items');


const totalEl = document.createElement('div');
totalEl.className = 'mt-3 fw-bold fs-5';
totalEl.innerText = "Total: Rs 0";
cartitems.parentElement.appendChild(totalEl);


cartitems.style.maxHeight = "450px";
cartitems.style.overflowY = "auto";

function updateTotal() {
  let total = 0;
  [...cartitems.children].forEach(item => {
    let priceText = item.querySelector('.item-price').innerText;
    let price = parseInt(priceText.replace(/\D/g, ""));
    total += price;
  });
  totalEl.innerText = "Total: Rs " + total;
}

addToCartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    const name = card.querySelector('.snack-name').innerText;
    const priceText = card.querySelector('.snack-price').innerText;
    const price = parseInt(priceText.replace(/\D/g, ""));
    const img = card.querySelector('img').src;

    let existingItem = [...cartitems.children].find(item =>
      item.querySelector('.item-name')?.innerText === name
    );

    if (existingItem) {
      let qtyEl = existingItem.querySelector('.qty');
      let qty = parseInt(qtyEl.innerText) + 1;
      qtyEl.innerText = qty;

      existingItem.querySelector('.item-price').innerText =
        "Rs " + (price * qty);

    } else {
      const item = document.createElement('div');
      item.classList.add('d-flex', 'align-items-center', 'mb-2', 'border-bottom', 'pb-2');

      item.innerHTML = `
        <img src="${img}" width="60" height="60" class="rounded me-2">
        <div class="flex-grow-1">
          <strong class="item-name">${name}</strong><br>
          <small>Qty: <span class="qty">1</span></small><br>
          <span class="item-price">Rs ${price}</span>
        </div>
        <button class="btn btn-danger btn-sm delete-item">
          <i class="fa-solid fa-trash"></i>
        </button>
      `;

      item.querySelector('.delete-item').addEventListener('click', () => {
        item.remove();
        updateTotal();
      });

      cartitems.appendChild(item);
    }

    updateTotal();
    cart.classList.add('active');
    pagecontent.classList.add('blur');
  });
});


document.getElementById("clearcart").addEventListener("click", () => {
  cartitems.innerHTML = "";
  updateTotal();
});


const topbtn = document.getElementById('topbtn');

window.addEventListener('scroll', () => {
  topbtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});

topbtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
  });
});