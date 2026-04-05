// ===== DOM Elements =====
const mainImage = document.getElementById('main-image');
const thumbnails = document.getElementById('thumbnails');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const productBrand = document.getElementById('product-brand');
const productName = document.getElementById('product-name');
const productCategory = document.getElementById('product-category');
const currentPrice = document.getElementById('current-price');
const originalPrice = document.getElementById('original-price');
const discountBadge = document.getElementById('discount-badge');
const productDescription = document.getElementById('product-description');
const colorOptions = document.getElementById('color-options');
const sizeOptions = document.getElementById('size-options');
const selectedColorName = document.getElementById('selected-color-name');
const quantityInput = document.getElementById('quantity-input');
const quantityMinus = document.getElementById('quantity-minus');
const quantityPlus = document.getElementById('quantity-plus');
const stockInfo = document.getElementById('stock-info');
const addToCart = document.getElementById('add-to-cart');
const addToWishlist = document.getElementById('add-to-wishlist');
const sizeGuideBtn = document.getElementById('size-guide-btn');
const sizeGuideModal = document.getElementById('size-guide-modal');
const modalClose = document.getElementById('modal-close');
const relatedProductsGrid = document.getElementById('related-products-grid');
const breadcrumbCategory = document.getElementById('category-link');
const breadcrumbProduct = document.getElementById('product-name-breadcrumb');
const fullDescription = document.getElementById('full-description');
const infoBrand = document.getElementById('info-brand');
const infoCategory = document.getElementById('info-category');

// ===== State =====
let products = [];
let currentProduct = null;
let currentImageIndex = 0;
let selectedColor = null;
let selectedSize = null;
let quantity = 1;

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // 상품 데이터 로드
        const response = await fetch('data/products.json');
        const data = await response.json();
        products = data.products;

        // URL에서 상품 ID 가져오기
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');

        if (productId) {
            currentProduct = products.find(p => p.id === productId);
            if (currentProduct) {
                renderProduct();
            } else {
                showProductNotFound();
            }
        } else {
            // 기본 첫 번째 상품 표시
            currentProduct = products[0];
            renderProduct();
        }

        // 관련 상품 표시
        renderRelatedProducts();

    } catch (error) {
        console.error('상품 데이터를 로드하는 중 오류 발생:', error);
        showProductNotFound();
    }
});

// ===== Render Product =====
function renderProduct() {
    // 빵조각 업데이트
    breadcrumbCategory.textContent = currentProduct.category;
    breadcrumbProduct.textContent = currentProduct.name;
    document.title = `${currentProduct.name} - BELLA`;

    // 기본 정보
    productBrand.textContent = currentProduct.brand;
    productName.textContent = currentProduct.name;
    productCategory.textContent = currentProduct.category;
    productDescription.textContent = currentProduct.description;
    fullDescription.innerHTML = `<p>${currentProduct.description}</p>`;

    // 가격
    currentPrice.textContent = formatPrice(currentProduct.price);
    if (currentProduct.originalPrice) {
        originalPrice.textContent = formatPrice(currentProduct.originalPrice);
        const discount = Math.round((1 - currentProduct.price / currentProduct.originalPrice) * 100);
        discountBadge.textContent = `-${discount}%`;
        discountBadge.style.display = 'inline';
    } else {
        originalPrice.textContent = '';
        discountBadge.style.display = 'none';
    }

    // 상품 정보 탭
    infoBrand.textContent = currentProduct.brand;
    infoCategory.textContent = currentProduct.category;

    // 이미지 갤러리
    renderGallery();

    // 색상 옵션
    renderColorOptions();

    // 사이즈 옵션
    renderSizeOptions();

    // 재고 정보
    updateStockInfo();
}

// ===== Render Gallery =====
function renderGallery() {
    // 메인 이미지 (실제 이미지 표시)
    if (currentProduct.images && currentProduct.images.length > 0) {
        mainImage.innerHTML = `<img src="${currentProduct.images[0]}" alt="${currentProduct.name}" style="width: 100%; height: 100%; object-fit: cover;">`;
    } else {
        const gradient = currentProduct.gradient || ['#F5E6E0', '#E8D5D0'];
        mainImage.innerHTML = `<div style="background: linear-gradient(145deg, ${gradient[0]}, ${gradient[1]}); display: flex; align-items: center; justify-content: center; color: #999; font-size: 1rem; width: 100%; height: 100%;">${currentProduct.name}</div>`;
    }

    // 썸네일
    thumbnails.innerHTML = '';
    currentProduct.images.forEach((img, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = `thumbnail ${index === 0 ? 'active' : ''}`;
        thumbnail.innerHTML = `<img src="${img}" alt="${currentProduct.name} ${index + 1}" style="width: 100%; height: 100%; object-fit: cover;">`;
        thumbnail.addEventListener('click', () => selectImage(index));
        thumbnails.appendChild(thumbnail);
    });

    // 네비게이션 버튼 업데이트
    updateGalleryNav();
}

function selectImage(index) {
    currentImageIndex = index;
    mainImage.innerHTML = `<span>${currentProduct.images[index]}</span>`;
    
    // 썸네일 활성 상태 업데이트
    document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });

    updateGalleryNav();
}

function updateGalleryNav() {
    const totalImages = currentProduct.images.length;
    prevBtn.style.display = currentImageIndex > 0 ? 'flex' : 'none';
    nextBtn.style.display = currentImageIndex < totalImages - 1 ? 'flex' : 'none';
}

prevBtn.addEventListener('click', () => {
    if (currentImageIndex > 0) {
        selectImage(currentImageIndex - 1);
    }
});

nextBtn.addEventListener('click', () => {
    const totalImages = currentProduct.images.length;
    if (currentImageIndex < totalImages - 1) {
        selectImage(currentImageIndex + 1);
    }
});

// ===== Render Color Options =====
function renderColorOptions() {
    colorOptions.innerHTML = '';
    
    if (currentProduct.colors && currentProduct.colors.length > 0) {
        selectedColor = currentProduct.colors[0];
        selectedColorName.textContent = selectedColor.name;

        currentProduct.colors.forEach((color, index) => {
            const colorBtn = document.createElement('button');
            colorBtn.className = `color-option ${index === 0 ? 'selected' : ''}`;
            colorBtn.style.backgroundColor = color.hex;
            colorBtn.setAttribute('aria-label', color.name);
            colorBtn.addEventListener('click', () => selectColor(color, colorBtn));
            colorOptions.appendChild(colorBtn);
        });
    }
}

function selectColor(color, btnElement) {
    selectedColor = color;
    selectedColorName.textContent = color.name;

    // 모든 색상 버튼에서 selected 제거
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    btnElement.classList.add('selected');
}

// ===== Render Size Options =====
function renderSizeOptions() {
    sizeOptions.innerHTML = '';

    if (currentProduct.sizes && currentProduct.sizes.length > 0) {
        selectedSize = currentProduct.sizes[0];

        currentProduct.sizes.forEach((size, index) => {
            const sizeBtn = document.createElement('button');
            sizeBtn.className = `size-option ${index === 0 ? 'selected' : ''}`;
            sizeBtn.textContent = size;
            sizeBtn.addEventListener('click', () => selectSize(size, sizeBtn));
            sizeOptions.appendChild(sizeBtn);
        });
    }
}

function selectSize(size, btnElement) {
    selectedSize = size;

    // 모든 사이즈 버튼에서 selected 제거
    document.querySelectorAll('.size-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    btnElement.classList.add('selected');
}

// ===== Quantity Control =====
quantityMinus.addEventListener('click', () => {
    if (quantity > 1) {
        quantity--;
        quantityInput.value = quantity;
    }
});

quantityPlus.addEventListener('click', () => {
    if (quantity < 99) {
        quantity++;
        quantityInput.value = quantity;
    }
});

quantityInput.addEventListener('change', () => {
    let value = parseInt(quantityInput.value);
    if (isNaN(value) || value < 1) value = 1;
    if (value > 99) value = 99;
    quantity = value;
    quantityInput.value = quantity;
});

function updateStockInfo() {
    if (currentProduct.stock > 10) {
        stockInfo.textContent = `재고: ${currentProduct.stock}개`;
        stockInfo.classList.remove('low-stock');
    } else if (currentProduct.stock > 0) {
        stockInfo.textContent = `재고: ${currentProduct.stock}개 (소량)`;
        stockInfo.classList.add('low-stock');
    } else {
        stockInfo.textContent = '품절';
        stockInfo.classList.add('low-stock');
    }
}

// ===== Add to Cart =====
addToCart.addEventListener('click', () => {
    if (!selectedColor) {
        showNotification('색상을 선택해주세요.');
        return;
    }
    if (!selectedSize) {
        showNotification('사이즈를 선택해주세요.');
        return;
    }

    const cartItem = {
        productId: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        color: selectedColor.name,
        size: selectedSize,
        quantity: quantity
    };

    // 장바구니에 추가 (로컬스토리지 사용)
    let cart = JSON.parse(localStorage.getItem('bellaCart') || '[]');
    const existingIndex = cart.findIndex(item => 
        item.productId === cartItem.productId && 
        item.color === cartItem.color && 
        item.size === cartItem.size
    );

    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push(cartItem);
    }

    localStorage.setItem('bellaCart', JSON.stringify(cart));
    
    // 장바구니 카운트 업데이트
    updateCartCount();
    
    showNotification(`장바구니에 ${currentProduct.name}이(가) 추가되었습니다.`);
});

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('bellaCart') || '[]');
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalCount;
}

// ===== Add to Wishlist =====
addToWishlist.addEventListener('click', () => {
    if (!currentProduct) return;

    let wishlist = JSON.parse(localStorage.getItem('bellaWishlist') || '[]');
    const existingIndex = wishlist.findIndex(id => id === currentProduct.id);

    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        addToWishlist.classList.remove('active');
        showNotification('위시리스트에서 제거되었습니다.');
    } else {
        wishlist.push(currentProduct.id);
        addToWishlist.classList.add('active');
        showNotification('위시리스트에 추가되었습니다.');
    }

    localStorage.setItem('bellaWishlist', JSON.stringify(wishlist));
});

// ===== Size Guide Modal =====
sizeGuideBtn.addEventListener('click', () => {
    sizeGuideModal.classList.add('active');
});

modalClose.addEventListener('click', () => {
    sizeGuideModal.classList.remove('active');
});

sizeGuideModal.addEventListener('click', (e) => {
    if (e.target === sizeGuideModal) {
        sizeGuideModal.classList.remove('active');
    }
});

// ===== Tabs =====
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;

        // 모든 탭 비활성화
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        // 선택된 탭 활성화
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// ===== Related Products =====
function renderRelatedProducts() {
    if (!currentProduct) return;

    // 같은 카테고리의 상품들 필터링 (현재 상품 제외)
    const relatedProducts = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);

    // 만약 같은 카테고리 상품이 4개 미만이면 다른 카테고리에서도 추가
    if (relatedProducts.length < 4) {
        const otherProducts = products
            .filter(p => p.id !== currentProduct.id && !relatedProducts.includes(p))
            .slice(0, 4 - relatedProducts.length);
        relatedProducts.push(...otherProducts);
    }

    relatedProductsGrid.innerHTML = '';

    relatedProducts.forEach(product => {
        const card = createProductCard(product);
        relatedProductsGrid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.addEventListener('click', () => {
        window.location.href = `product.html?id=${product.id}`;
    });

    const badgeHtml = product.badge 
        ? `<span class="product-badge ${product.badge}">${product.badge.toUpperCase()}</span>` 
        : '';

    const priceHtml = product.originalPrice
        ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>
           <span class="sale-price">${formatPrice(product.price)}</span>`
        : formatPrice(product.price);

    // 실제 이미지 또는 그라디언트 플레이스홀더
    let imageContent = '';
    if (product.images && product.images.length > 0) {
        imageContent = `<img src="${product.images[0]}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">`;
    } else {
        const gradient = product.gradient || ['#F5E6E0', '#E8D5D0'];
        const placeholderStyle = `background: linear-gradient(145deg, ${gradient[0]}, ${gradient[1]}); display: flex; align-items: center; justify-content: center; color: #999; font-size: 0.8rem; width: 100%; height: 100%; padding: 0.5rem; text-align: center;`;
        imageContent = `<div style="${placeholderStyle}">${product.name}</div>`;
    }

    card.innerHTML = `
        <div class="product-image">
            <div class="product-placeholder">${imageContent}</div>
            ${badgeHtml}
            <button class="wishlist-btn-product" aria-label="위시리스트 추가">♡</button>
        </div>
        <div class="product-info">
            <span class="product-brand">${product.brand}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">${priceHtml}</p>
        </div>
    `;

    // 위시리스트 버튼 이벤트
    const wishlistBtn = card.querySelector('.wishlist-btn-product');
    wishlistBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        let wishlist = JSON.parse(localStorage.getItem('bellaWishlist') || '[]');
        const existingIndex = wishlist.findIndex(id => id === product.id);

        if (existingIndex > -1) {
            wishlist.splice(existingIndex, 1);
            wishlistBtn.textContent = '♡';
            wishlistBtn.style.color = '';
            showNotification('위시리스트에서 제거되었습니다.');
        } else {
            wishlist.push(product.id);
            wishlistBtn.textContent = '♥';
            wishlistBtn.style.color = '#c75050';
            showNotification('위시리스트에 추가되었습니다.');
        }

        localStorage.setItem('bellaWishlist', JSON.stringify(wishlist));
    });

    return card;
}

// ===== Utility Functions =====
function formatPrice(price) {
    return new Intl.NumberFormat('ko-KR').format(price) + '원';
}

function showNotification(message) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background-color: #2c2c2c;
        color: #ffffff;
        padding: 16px 24px;
        border-radius: 4px;
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 0.9rem;
        z-index: 9999;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        transition: transform 0.3s ease;
    `;

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: #ffffff;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    const autoClose = setTimeout(() => {
        closeNotification(notification);
    }, 3000);

    closeBtn.addEventListener('click', () => {
        clearTimeout(autoClose);
        closeNotification(notification);
    });
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(-50%) translateY(100px)';
    setTimeout(() => {
        notification.remove();
    }, 300);
}

function showProductNotFound() {
    document.querySelector('.product-detail').innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 100px 0;">
            <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">상품을 찾을 수 없습니다.</h2>
            <p style="color: var(--color-text-muted); margin-bottom: 2rem;">요청하신 상품이 존재하지 않거나 삭제되었습니다.</p>
            <a href="index.html" class="btn btn-primary">홈으로 돌아가기</a>
        </div>
    `;
    document.querySelector('.product-tabs').style.display = 'none';
    document.querySelector('.related-products').style.display = 'none';
}

// ===== Initialize Cart Count =====
updateCartCount();

// ===== Check Wishlist Status =====
document.addEventListener('DOMContentLoaded', () => {
    const wishlist = JSON.parse(localStorage.getItem('bellaWishlist') || '[]');
    if (currentProduct && wishlist.includes(currentProduct.id)) {
        addToWishlist.classList.add('active');
    }
});