

window.addEventListener('load', function() {
    initializeWebsite();
});

function initializeWebsite() {
    setupSmoothScroll();
    setupHeaderScroll();
    setupWishlist();
    setupCart();
    setupPagination();
    setupNewsletter();
    setupSearch();
    setupAnimations();
}




function setupSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');
    
    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            if (href === '#' || !href) return;
            
            e.preventDefault();
            var target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}



function setupHeaderScroll() {
    var header = document.querySelector('.header');
    if (!header) return;
    
    window.addEventListener('scroll', function() {
        var scroll = window.pageYOffset;
        
        if (scroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}


function setupWishlist() {
    var buttons = document.querySelectorAll('.wishlist-btn');
    
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', handleWishlistClick);
    }
}

function handleWishlistClick(e) {
    e.preventDefault();
    var btn = this;
    
    if (btn.textContent === '♡') {
        btn.textContent = '♥';
        btn.style.color = '#FF6B6B';
        btn.style.transform = 'scale(1.3)';
        
        setTimeout(function() {
            btn.style.transform = 'scale(1)';
        }, 200);
    } else {
        btn.textContent = '♡';
        btn.style.color = '#666666';
    }
}



var cartCount = 0;

function setupCart() {
    var buttons = document.querySelectorAll('.add-to-cart');
    
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', handleCartClick);
    }
}

function handleCartClick(e) {
    e.preventDefault();
    var btn = this;
    var originalText = btn.textContent;
    
    btn.textContent = '✓';
    btn.style.color = '#4CAF50';
    btn.style.transform = 'scale(1.2)';
    
    setTimeout(function() {
        btn.textContent = originalText;
        btn.style.color = '';
        btn.style.transform = 'scale(1)';
    }, 1000);
    
    cartCount++;
    updateCartCounter();
    shakeCart();
}

function updateCartCounter() {
    var cartBtn = document.querySelector('.cart-btn');
    if (!cartBtn) return;
    
    var counter = cartBtn.querySelector('.cart-counter');
    
    if (!counter) {
        counter = document.createElement('span');
        counter.className = 'cart-counter';
        counter.style.position = 'absolute';
        counter.style.top = '-5px';
        counter.style.right = '-5px';
        counter.style.background = '#FF4757';
        counter.style.color = 'white';
        counter.style.borderRadius = '50%';
        counter.style.width = '20px';
        counter.style.height = '20px';
        counter.style.display = 'flex';
        counter.style.alignItems = 'center';
        counter.style.justifyContent = 'center';
        counter.style.fontSize = '10px';
        counter.style.fontWeight = 'bold';
        
        cartBtn.style.position = 'relative';
        cartBtn.appendChild(counter);
    }
    
    counter.textContent = cartCount;
    counter.style.display = cartCount > 0 ? 'flex' : 'none';
}

function shakeCart() {
    var cartBtn = document.querySelector('.cart-btn');
    if (!cartBtn) return;
    
    cartBtn.style.animation = 'shake 0.5s';
    
    setTimeout(function() {
        cartBtn.style.animation = '';
    }, 500);
}



var currentPage = 3;
var totalPages = 4;

function setupPagination() {
    var paginationText = document.querySelector('.pagination-text');
    var prevBtn = document.querySelector('.pagination-btn.prev');
    var nextBtn = document.querySelector('.pagination-btn.next');
    
    if (!paginationText || !prevBtn || !nextBtn) return;
    
    prevBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            updatePaginationDisplay();
            animateProducts();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentPage < totalPages) {
            currentPage++;
            updatePaginationDisplay();
            animateProducts();
        }
    });
}

function updatePaginationDisplay() {
    var paginationText = document.querySelector('.pagination-text');
    var prevBtn = document.querySelector('.pagination-btn.prev');
    var nextBtn = document.querySelector('.pagination-btn.next');
    
    if (!paginationText || !prevBtn || !nextBtn) return;
    
    paginationText.textContent = '0' + currentPage + '/0' + totalPages;
    
    prevBtn.style.opacity = currentPage === 1 ? '0.3' : '1';
    nextBtn.style.opacity = currentPage === totalPages ? '0.3' : '1';
    prevBtn.style.cursor = currentPage === 1 ? 'not-allowed' : 'pointer';
    nextBtn.style.cursor = currentPage === totalPages ? 'not-allowed' : 'pointer';
}

function animateProducts() {
    var cards = document.querySelectorAll('.product-card');
    
    for (var i = 0; i < cards.length; i++) {
        (function(index, card) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(function() {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        })(i, cards[i]);
    }
}



function setupNewsletter() {
    var form = document.querySelector('.newsletter-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        var input = form.querySelector('input[type="email"]');
        var button = form.querySelector('button');
        
        if (!input || !button) return;
        
        var email = input.value;
        
        if (isValidEmail(email)) {
            var originalText = button.textContent;
            
            button.textContent = '✓ Подписка оформлена!';
            button.style.backgroundColor = '#4CAF50';
            input.value = '';
            
            setTimeout(function() {
                button.textContent = originalText;
                button.style.backgroundColor = '';
            }, 3000);
        } else {
            input.style.borderColor = '#FF4757';
            var originalPlaceholder = input.placeholder;
            input.placeholder = 'Введите корректный email';
            
            setTimeout(function() {
                input.style.borderColor = '';
                input.placeholder = originalPlaceholder;
            }, 2000);
        }
    });
}

function isValidEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


function setupSearch() {
    var searchBtn = document.querySelector('.search-btn');
    if (!searchBtn) return;
    
    searchBtn.addEventListener('click', function() {
        var existing = document.querySelector('.search-bar');
        
        if (existing) {
            existing.remove();
            return;
        }
        
        var searchBar = document.createElement('div');
        searchBar.className = 'search-bar';
        searchBar.style.position = 'fixed';
        searchBar.style.top = '0';
        searchBar.style.left = '0';
        searchBar.style.right = '0';
        searchBar.style.background = 'white';
        searchBar.style.padding = '20px';
        searchBar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        searchBar.style.display = 'flex';
        searchBar.style.gap = '10px';
        searchBar.style.zIndex = '10000';
        
        var input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Поиск продуктов...';
        input.style.flex = '1';
        input.style.padding = '15px';
        input.style.border = '2px solid #E89A9D';
        input.style.borderRadius = '25px';
        input.style.fontSize = '16px';
        
        var closeBtn = document.createElement('button');
        closeBtn.textContent = '×';
        closeBtn.style.width = '40px';
        closeBtn.style.height = '40px';
        closeBtn.style.border = 'none';
        closeBtn.style.background = '#E89A9D';
        closeBtn.style.color = 'white';
        closeBtn.style.borderRadius = '50%';
        closeBtn.style.fontSize = '24px';
        closeBtn.style.cursor = 'pointer';
        
        searchBar.appendChild(input);
        searchBar.appendChild(closeBtn);
        document.body.appendChild(searchBar);
        
        input.focus();
        
        closeBtn.addEventListener('click', function() {
            searchBar.remove();
        });
    });
}



function setupAnimations() {
    addShakeAnimation();
    setupParallax();
    setupPromoCards();
}

function addShakeAnimation() {
    var style = document.createElement('style');
    style.textContent = '@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }';
    document.head.appendChild(style);
}

function setupParallax() {
    var heroImage = document.querySelector('.hero-image img');
    if (!heroImage) return;
    
    window.addEventListener('scroll', function() {
        var scrolled = window.pageYOffset;
        
        if (scrolled < 800) {
            heroImage.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
        }
    });
}

function setupPromoCards() {
    var cards = document.querySelectorAll('.promo-card');
    
    for (var i = 0; i < cards.length; i++) {
        cards[i].addEventListener('mousemove', handlePromoMouseMove);
        cards[i].addEventListener('mouseleave', handlePromoMouseLeave);
    }
}

function handlePromoMouseMove(e) {
    var card = this;
    var rect = card.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    
    var centerX = rect.width / 2;
    var centerY = rect.height / 2;
    
    var rotateX = (y - centerY) / 20;
    var rotateY = (centerX - x) / 20;
    
    card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';
}

function handlePromoMouseLeave() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
}



console.log('Self Care Club - Website loaded successfully! ✨');