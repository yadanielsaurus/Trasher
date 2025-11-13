let cartCount = 0;
const cartButton = document.getElementById('cart-button');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

function updateCartDisplay() {
    cartButton.textContent = `Keranjang (${cartCount})`;
}

addToCartButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const productId = event.target.dataset.productId;
        
        cartCount++;
        updateCartDisplay();
        
        console.log(`Produk ID ${productId} ditambahkan ke keranjang. Total: ${cartCount}`);
        
        alert(`Produk berhasil ditambahkan! Total di keranjang: ${cartCount}`);
    });
});

cartButton.addEventListener('click', () => {
    console.log("Tombol Keranjang diklik.");

    if (cartCount > 0) {
        alert(`Anda memiliki ${cartCount} item di keranjang.`);
    } else {
        alert("Keranjang Anda masih kosong.");
    }
});