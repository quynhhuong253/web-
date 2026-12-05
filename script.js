// 1. DANH SÁCH SẢN PHẨM (Dùng chung cho toàn website)
const bakeryProducts = [
    { id: 1, name: "Bánh sừng bò bơ Pháp", price: 65000, image: "Bánh-sừng-bò-bơ-Pháp.png" },
    { id: 2, name: "Bánh mì socola", price: 85000, image: "Bánh-mì-socola.png" },
    { id: 3, name: "Triple Pistache", price: 100000, image: "Triple-Pistache.png" },
    { id: 4, name: "The Cookie", price: 105000, image: "banh-quy-cookie.png" },
    { id: 5, name: "Kouign Amann", price: 78000, image: "Kouign-Amann.png" },
    { id: 6, name: "Bánh sừng bò Matcha", price: 115000, image: "Bánh-sừng-bò-Matcha.png" },
    { id: 7, name: "Bánh brownie chuối", price: 95000, image: "Bánh-brownie-chuối.png" },
    { id: 8, name: "Bánh sừng bò hạnh nhân", price: 86000, image: "Bánh-sừng-bò-hạnh-nhân.png" },
    { id: 9, name: "Croque giăm bông và phô mai", price: 130000, image: "Croque-giăm-bông-và-phô-mai.png" },
    { id: 10, name: "Croissandog", price: 132000, image: "Croissandog.png" },
    { id: 11, name: "Pizza Margherita", price: 122000, image: "Pizza-Margherita.png" },
    { id: 12, name: "Bánh sừng bò kẹp salad trứng", price: 122000, image: "Bánh-sừng-bò-kẹp-salad-trứng.png" },
    { id: 13, name: "Hộp đồ ngọt và đồ mặn", price: 700000, image: "Hộp-đồ-ngọt-và-đồ-mặn.png" },
    { id: 14, name: "Hộp dành cho người yêu socola", price: 605000, image: "Hộp-dành-cho-người-yêu-socola.png" },
    { id: 15, name: "Hộp đồ ăn mặn", price: 760000, image: "Hộp-đồ-ăn-mặn.png" },
    { id: 16, name: "Hộp bơ Pháp", price: 380000, image: "Hộp-bơ-Pháp.png" }
];

// Dùng chung khóa 'cart' để đồng bộ 100% với trang giohang.html
const CART_KEY = 'cart';

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatVND(amount) {
    return Number(amount || 0).toLocaleString('en-US') + 'VND';
}

// 2. TỰ ĐỘNG CHÈN CSS & HTML CỦA NGĂN KÉO GIỎ HÀNG VÀO MỌI TRANG
function initCartDrawer() {
    if (document.getElementById('bnhCartDrawer')) return;

    // Chèn CSS chuẩn mẫu The 350F
    const style = document.createElement('style');
    style.textContent = `
        .bnh-cart-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.45);
            z-index: 9998;
            opacity: 0;
            visibility: hidden;
            transition: 0.3s ease;
        }
        .bnh-cart-overlay.open {
            opacity: 1;
            visibility: visible;
        }
        .bnh-cart-drawer {
            position: fixed;
            top: 0;
            right: -420px;
            width: 100%;
            max-width: 400px;
            height: 100vh;
            background: #ffffff;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            box-shadow: -5px 0 25px rgba(0, 0, 0, 0.15);
            transition: right 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
            font-family: 'Plus Jakarta Sans', sans-serif;
            color: #2c1e16;
        }
        .bnh-cart-drawer.open {
            right: 0;
        }
        .bnh-cart-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 20px 24px;
            border-bottom: 1px solid #eee8e1;
        }
        .bnh-cart-back {
            background: none;
            border: none;
            font-size: 20px;
            color: #2c1e16;
            cursor: pointer;
            padding: 4px 8px;
        }
        .bnh-cart-header h3 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 22px;
            font-weight: 700 !important;
            letter-spacing: 1px;
            color: #172e46;
            margin: 0;
        }
        .bnh-cart-body {
            flex: 1;
            overflow-y: auto;
            padding: 20px 24px;
        }
        .bnh-empty-msg {
            color: #b85d3b;
            font-size: 13.5px;
            margin-top: 8px;
        }
        .bnh-cart-item {
            display: flex;
            align-items: center;
            gap: 14px;
            padding-bottom: 16px;
            margin-bottom: 16px;
            border-bottom: 1px solid #f3ece4;
        }
        .bnh-cart-item img {
            width: 66px;
            height: 66px;
            object-fit: cover;
            border-radius: 10px;
            border: 1px solid #eee8e1;
        }
        .bnh-item-info {
            flex: 1;
        }
        .bnh-item-info h4 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 17px;
            font-weight: 700 !important;
            color: #172e46;
            margin-bottom: 4px;
        }
        .bnh-item-price {
            font-size: 13px;
            color: #b85d3b;
            font-weight: 600 !important;
            margin-bottom: 8px;
        }
        .bnh-qty-box {
            display: inline-flex;
            align-items: center;
            border: 1px solid #d8cec2;
            border-radius: 6px;
            overflow: hidden;
        }
        .bnh-qty-box button {
            width: 26px;
            height: 24px;
            border: none;
            background: #fffaf4;
            color: #2c1e16;
            cursor: pointer;
        }
        .bnh-qty-box button:hover {
            background: #ffedda;
        }
        .bnh-qty-box span {
            padding: 0 10px;
            font-size: 12.5px;
        }
        .bnh-remove-btn {
            background: none;
            border: none;
            color: #9e8e82;
            font-size: 14px;
            cursor: pointer;
            padding: 4px;
        }
        .bnh-remove-btn:hover {
            color: #b85d3b;
        }
        .bnh-cart-footer {
            padding: 20px 24px 26px;
            border-top: 1px solid #eee8e1;
            background: #ffffff;
        }
        .bnh-summary-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 13.5px;
            margin-bottom: 12px;
            color: #2c1e16;
        }
        .bnh-summary-row span:first-child {
            font-weight: 600 !important;
        }
        .bnh-checkout-btn {
            display: block;
            width: 100%;
            text-align: center;
            background: #ffcf82;
            color: #2c1e16;
            font-weight: 600 !important;
            font-size: 13.5px;
            padding: 13px;
            border-radius: 8px;
            margin-top: 16px;
            text-decoration: none;
            transition: 0.25s;
        }
        .bnh-checkout-btn:hover {
            background: #b85d3b;
            color: #ffffff;
        }
    `;
    document.head.appendChild(style);

    // Chèn HTML ngăn kéo giỏ hàng
    const drawerHTML = `
        <div class="bnh-cart-overlay" id="bnhCartOverlay" onclick="toggleCart()"></div>
        <aside class="bnh-cart-drawer" id="bnhCartDrawer">
            <div class="bnh-cart-header">
                <button class="bnh-cart-back" onclick="toggleCart()" title="Đóng">←</button>
                <h3>GIỎ HÀNG</h3>
                <div style="width: 28px;"></div>
            </div>
            <div class="bnh-cart-body" id="bnhCartItems">
                <p class="bnh-empty-msg">Chưa có sản phẩm trong giỏ hàng.</p>
            </div>
            <div class="bnh-cart-footer">
                <div class="bnh-summary-row">
                    <span>Số lượng</span>
                    <span id="bnhCartQty">0 sản phẩm</span>
                </div>
                <div class="bnh-summary-row">
                    <span>Tổng thanh toán</span>
                    <span id="bnhCartTotal">0VND</span>
                </div>
                <a href="giohang.html" class="bnh-checkout-btn">Xem giỏ hàng →</a>
            </div>
        </aside>
    `;
    document.body.insertAdjacentHTML('beforeend', drawerHTML);

    // Tự động bắt sự kiện bấm vào nút ".cart" trên thanh menu của bất kỳ trang nào
    document.querySelectorAll('.cart').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            toggleCart();
        });
    });
}

// 3. CÁC HÀM THAO TÁC GIỎ HÀNG
function toggleCart(event) {
    if (event) event.preventDefault();
    const drawer = document.getElementById('bnhCartDrawer');
    const overlay = document.getElementById('bnhCartOverlay');
    if (drawer && overlay) {
        drawer.classList.toggle('open');
        overlay.classList.toggle('open');
    }
}

function addToCart(productId) {
    const product = bakeryProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity = (existing.quantity || existing.qty || 1) + 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    renderCartUI();

    // Tự động trượt mở giỏ hàng sau khi bấm thêm
    const drawer = document.getElementById('bnhCartDrawer');
    if (drawer && !drawer.classList.contains('open')) {
        toggleCart();
    }
}

function updateCartQty(productId, delta) {
    let cart = getCart();
    const index = cart.findIndex(item => item.id === productId);
    if (index === -1) return;

    const currentQty = cart[index].quantity || cart[index].qty || 1;
    const newQty = currentQty + delta;

    if (newQty <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].quantity = newQty;
    }

    saveCart(cart);
    renderCartUI();
}

function removeCartItem(productId) {
    let cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
    renderCartUI();
}

function renderCartUI() {
    const cart = getCart();
    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        const qty = Number(item.quantity || item.qty || 1);
        const price = Number(item.price || 0);
        totalQty += qty;
        totalPrice += price * qty;
    });

    // Cập nhật số lượng trên thanh menu (Giỏ hàng (X))
    document.querySelectorAll('.cart').forEach(btn => {
        btn.textContent = `Giỏ hàng (${totalQty})`;
    });

    const itemsContainer = document.getElementById('bnhCartItems');
    const qtyEl = document.getElementById('bnhCartQty');
    const totalEl = document.getElementById('bnhCartTotal');

    if (!itemsContainer) return;

    qtyEl.textContent = `${totalQty} sản phẩm`;
    totalEl.textContent = formatVND(totalPrice);

    if (cart.length === 0) {
        itemsContainer.innerHTML = `<p class="bnh-empty-msg">Chưa có sản phẩm trong giỏ hàng.</p>`;
        return;
    }

    itemsContainer.innerHTML = cart.map(item => {
        const qty = Number(item.quantity || item.qty || 1);
        return `
            <div class="bnh-cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="bnh-item-info">
                    <h4>${item.name}</h4>
                    <p class="bnh-item-price">${formatVND(item.price)}</p>
                    <div class="bnh-qty-box">
                        <button onclick="updateCartQty(${item.id}, -1)">−</button>
                        <span>${qty}</span>
                        <button onclick="updateCartQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="bnh-remove-btn" onclick="removeCartItem(${item.id})" title="Xóa">✕</button>
            </div>
        `;
    }).join('');
}

// Khởi chạy khi tải xong trang
document.addEventListener('DOMContentLoaded', () => {
    initCartDrawer();
    renderCartUI();
});