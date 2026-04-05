// ===== DOM Elements =====
const header = document.querySelector('.header');
const searchBtn = document.querySelector('.search-btn');
const wishlistBtn = document.querySelector('.wishlist-btn');
const cartBtn = document.querySelector('.cart-btn');
const menuBtn = document.querySelector('.menu-btn');
const newsletterForm = document.querySelector('.newsletter-form');
const wishlistBtns = document.querySelectorAll('.wishlist-btn-product');

// ===== Header Scroll Effect =====
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.06)';
    }
    
    lastScroll = currentScroll;
});

// ===== Search Functionality =====
searchBtn.addEventListener('click', () => {
    const searchTerm = prompt('검색어를 입력해주세요:');
    if (searchTerm && searchTerm.trim()) {
        console.log(`검색: ${searchTerm}`);
        // 실제 구현 시에는 검색 페이지로 이동하거나 검색 결과를 표시
        alert(`"${searchTerm}" 검색 결과가 준비 중입니다.`);
    }
});

// ===== Wishlist Functionality =====
wishlistBtn.addEventListener('click', () => {
    // 로컬스토리지에서 위시리스트 가져오기
    const wishlist = JSON.parse(localStorage.getItem('bellaWishlist') || '[]');
    
    if (wishlist.length === 0) {
        showNotification('위시리스트가 비어있습니다. 상품을 추가해보세요!');
        return;
    }
    
    // 위시리스트 모달 표시
    showWishlistModal(wishlist);
});

// 위시리스트 모달 표시 함수
function showWishlistModal(wishlistIds) {
    // 기존 모달 제거
    const existingModal = document.querySelector('.wishlist-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // 위시리스트 상품들 가져오기
    const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));
    
    // 모달 생성
    const modal = document.createElement('div');
    modal.className = 'wishlist-modal';
    modal.innerHTML = `
        <div class="wishlist-modal-content">
            <button class="wishlist-modal-close">&times;</button>
            <h2>위시리스트 (${wishlistProducts.length})</h2>
            <div class="wishlist-products-grid">
                ${wishlistProducts.map(product => `
                    <div class="wishlist-product-card" data-id="${product.id}">
                        <div class="wishlist-product-image">
                            ${product.images && product.images[0] 
                                ? `<img src="${product.images[0]}" alt="${product.name}">`
                                : `<div class="wishlist-placeholder" style="background: linear-gradient(145deg, ${product.gradient ? product.gradient[0] : '#F5E6E0'}, ${product.gradient ? product.gradient[1] : '#E8D5D0'});">${product.name}</div>`
                            }
                        </div>
                        <div class="wishlist-product-info">
                            <h3>${product.name}</h3>
                            <p class="wishlist-product-price">${formatPrice(product.price)}</p>
                            <div class="wishlist-product-actions">
                                <button class="btn-add-cart-wishlist" data-id="${product.id}">장바구니 담기</button>
                                <button class="btn-remove-wishlist" data-id="${product.id}">제거</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="wishlist-modal-footer">
                <button class="btn-close-wishlist">닫기</button>
            </div>
        </div>
    `;
    
    // 스타일 추가
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        padding: 20px;
    `;
    
    const content = modal.querySelector('.wishlist-modal-content');
    content.style.cssText = `
        background-color: white;
        border-radius: 8px;
        padding: 30px;
        max-width: 900px;
        width: 100%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
    `;
    
    const closeBtn = modal.querySelector('.wishlist-modal-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 24px;
        background: none;
        border: none;
        cursor: pointer;
        color: #666;
    `;
    
    const grid = modal.querySelector('.wishlist-products-grid');
    grid.style.cssText = `
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 20px;
        margin: 20px 0;
    `;
    
    const productCards = modal.querySelectorAll('.wishlist-product-card');
    productCards.forEach(card => {
        card.style.cssText = `
            border: 1px solid #e8e4e0;
            border-radius: 4px;
            overflow: hidden;
            transition: transform 0.2s;
        `;
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
        
        const image = card.querySelector('.wishlist-product-image');
        image.style.cssText = `
            aspect-ratio: 3/4;
            overflow: hidden;
        `;
        const img = image.querySelector('img');
        if (img) {
            img.style.cssText = `
                width: 100%;
                height: 100%;
                object-fit: cover;
            `;
        }
        const placeholder = image.querySelector('.wishlist-placeholder');
        if (placeholder) {
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #999;
                font-size: 0.8rem;
                padding: 10px;
                text-align: center;
            `;
        }
        
        const info = card.querySelector('.wishlist-product-info');
        info.style.cssText = `
            padding: 15px;
        `;
        const title = info.querySelector('h3');
        title.style.cssText = `
            font-size: 0.95rem;
            margin-bottom: 8px;
            color: #333;
        `;
        const price = info.querySelector('.wishlist-product-price');
        price.style.cssText = `
            font-size: 1.1rem;
            font-weight: 600;
            color: #2c2c2c;
            margin-bottom: 12px;
        `;
        const actions = info.querySelector('.wishlist-product-actions');
        actions.style.cssText = `
            display: flex;
            gap: 8px;
        `;
        
        const addCartBtn = card.querySelector('.btn-add-cart-wishlist');
        addCartBtn.style.cssText = `
            flex: 1;
            padding: 8px 12px;
            background-color: #2c2c2c;
            color: white;
            border: none;
            border-radius: 2px;
            cursor: pointer;
            font-size: 0.85rem;
        `;
        addCartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = e.target.dataset.id;
            const product = products.find(p => p.id === productId);
            if (product) {
                let cart = JSON.parse(localStorage.getItem('bellaCart') || '[]');
                const existingIndex = cart.findIndex(item => item.productId === product.id);
                if (existingIndex > -1) {
                    cart[existingIndex].quantity += 1;
                } else {
                    cart.push({
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        quantity: 1
                    });
                }
                localStorage.setItem('bellaCart', JSON.stringify(cart));
                updateCartCount();
                showNotification('장바구니에 추가되었습니다.');
            }
        });
        
        const removeBtn = card.querySelector('.btn-remove-wishlist');
        removeBtn.style.cssText = `
            flex: 1;
            padding: 8px 12px;
            background-color: white;
            color: #c75050;
            border: 1px solid #c75050;
            border-radius: 2px;
            cursor: pointer;
            font-size: 0.85rem;
        `;
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = e.target.dataset.id;
            let wishlist = JSON.parse(localStorage.getItem('bellaWishlist') || '[]');
            wishlist = wishlist.filter(id => id !== productId);
            localStorage.setItem('bellaWishlist', JSON.stringify(wishlist));
            showNotification('위시리스트에서 제거되었습니다.');
            // 모달 새로고침
            modal.remove();
            showWishlistModal(wishlist);
        });
    });
    
    const footer = modal.querySelector('.wishlist-modal-footer');
    footer.style.cssText = `
        text-align: center;
        margin-top: 20px;
        padding-top: 20px;
        border-top: 1px solid #e8e4e0;
    `;
    
    const closeFooterBtn = modal.querySelector('.btn-close-wishlist');
    closeFooterBtn.style.cssText = `
        padding: 10px 30px;
        background-color: #2c2c2c;
        color: white;
        border: none;
        border-radius: 2px;
        cursor: pointer;
        font-size: 0.9rem;
    `;
    closeFooterBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    // 모달 닫기 기능
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    document.body.appendChild(modal);
}

// 가격 포맷팅 함수
function formatPrice(price) {
    return new Intl.NumberFormat('ko-KR').format(price) + '원';
}

wishlistBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // 하트 아이콘 토글
        if (btn.textContent === '♡') {
            btn.textContent = '♥';
            btn.style.color = '#c75050';
            showNotification('위시리스트에 추가되었습니다.');
        } else {
            btn.textContent = '♡';
            btn.style.color = '';
            showNotification('위시리스트에서 제거되었습니다.');
        }
    });
});

// ===== Cart Functionality =====
cartBtn.addEventListener('click', () => {
    alert('장바구니 페이지가 준비 중입니다.');
});

// ===== Mobile Menu =====
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        alert('모바일 메뉴가 준비 중입니다.');
    });
}

// ===== Newsletter Form =====
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('.newsletter-input');
        const email = emailInput.value.trim();
        
        if (!email) {
            alert('이메일 주소를 입력해주세요.');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('올바른 이메일 주소를 입력해주세요.');
            return;
        }
        
        // 실제 구현 시에는 서버로 이메일 전송
        showNotification('구독 감사합니다! 10% 할인 쿠폰이 이메일로 발송됩니다.');
        emailInput.value = '';
    });
}

// ===== Email Validation =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== Notification System =====
function showNotification(message) {
    // 기존 알림 제거
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 알림 생성
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // 스타일 추가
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
    
    // 애니메이션
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // 자동 닫기
    const autoClose = setTimeout(() => {
        closeNotification(notification);
    }, 3000);
    
    // 수동 닫기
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

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerHeight = header.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Intersection Observer for Animation =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 카테고리 아이템에 애니메이션 적용
document.querySelectorAll('.category-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
    observer.observe(item);
});

// 상품 카드에 애니메이션 적용
document.querySelectorAll('.product-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.5s ease ${index * 0.15}s, transform 0.5s ease ${index * 0.15}s`;
    observer.observe(card);
});

// 상품 카드 플레이스홀더에 그라디언트 적용 (데이터 로드 후)
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        products = data.products;
        
        // 상품 카드 플레이스홀더 업데이트 - 실제 이미지 표시
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach((card, index) => {
            if (products[index]) {
                const product = products[index];
                const placeholder = card.querySelector('.product-placeholder');
                if (placeholder && product.images && product.images.length > 0) {
                    // 실제 이미지로 변경
                    const img = document.createElement('img');
                    img.src = product.images[0];
                    img.alt = product.name;
                    img.style.width = '100%';
                    img.style.height = '100%';
                    img.style.objectFit = 'cover';
                    placeholder.innerHTML = '';
                    placeholder.appendChild(img);
                    placeholder.style.background = 'none';
                    placeholder.style.padding = '0';
                }
            }
        });
        
        // 카테고리 아이템에 실제 이미지 적용
        if (data.categories) {
            const categoryItems = document.querySelectorAll('.category-item');
            categoryItems.forEach((item, index) => {
                if (data.categories[index]) {
                    const category = data.categories[index];
                    const placeholder = item.querySelector('.category-placeholder');
                    if (placeholder && category.image) {
                        // 실제 이미지로 변경
                        const img = document.createElement('img');
                        img.src = category.image;
                        img.alt = category.name;
                        img.style.width = '100%';
                        img.style.height = '100%';
                        img.style.objectFit = 'cover';
                        placeholder.innerHTML = '';
                        placeholder.appendChild(img);
                        placeholder.style.background = 'none';
                    }
                }
            });
        }
        
        console.log('BELLA 쇼핑몰이 로드되었습니다.');
    } catch (error) {
        console.error('상품 데이터 로드 실패:', error);
    }
});

// ===== Product Card Click Handler =====
// 메인 페이지 상품 카드 클릭 시 상세 페이지로 이동
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // 위시리스트 버튼 클릭은 별도 처리
        if (e.target.closest('.wishlist-btn-product')) {
            return;
        }
        
        // 상품 카드에서 상품 ID 추출 (데이터 속성 또는 순서로)
        const productCards = Array.from(document.querySelectorAll('.product-card'));
        const index = productCards.indexOf(card);
        
        // products 배열에서 해당 상품 ID 가져오기
        if (typeof products !== 'undefined' && products[index]) {
            const productId = products[index].id;
            window.location.href = `product.html?id=${productId}`;
        }
    });
});

// ===== Category Click Handler =====
document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const categoryName = item.querySelector('.category-name').textContent;
        alert(`${categoryName} 카테고리가 준비 중입니다.`);
    });
});

// ===== Load Products Data =====
let products = [];

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        products = data.products;
        console.log('BELLA 쇼핑몰이 로드되었습니다.');
    } catch (error) {
        console.error('상품 데이터 로드 실패:', error);
    }
});
