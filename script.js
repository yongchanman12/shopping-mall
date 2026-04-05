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
    alert('위시리스트 페이지가 준비 중입니다.');
});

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
