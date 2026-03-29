// === PRODUCT DATABASE ===
const productsData = [
    {
        id: 1,
        title: "Kryo SaaS Landing",
        category: "SaaS",
        price: 299,
        image: "https://via.placeholder.com/300x200",
        demoLink: "https://tumhara-live-preview-link.com", // Live website ka link
        buyLink: "https://cosmofeed.com/pay/your-link",    // Cosmofeed payment link
        isNew: true
    },
    {
        id: 2,
        title: "Modern Portfolio UI",
        category: "Portfolio",
        price: 149,
        image: "https://via.placeholder.com/300x200",
        demoLink: "#",
        buyLink: "#",
        isNew: false
    },
    {
        id: 3,
        title: "Neon Arcade Pro",
        category: "Arcade",
        price: 399,
        image: "https://via.placeholder.com/300x200",
        demoLink: "#",
        buyLink: "#",
        isNew: true
    },
    {
        id: 4,
        title: "Developer Portfolio",
        category: "Portfolio",
        price: 199,
        image: "https://via.placeholder.com/300x200",
        demoLink: "#",
        buyLink: "#",
        isNew: false
    },
    {
        id: 5,
        title: "Agency Template",
        category: "SaaS",
        price: 499,
        image: "https://via.placeholder.com/300x200",
        demoLink: "#",
        buyLink: "#",
        isNew: false
    },
    {
        id: 6,
        title: "Retro Arcade Logic",
        category: "Arcade",
        price: 249,
        image: "https://via.placeholder.com/300x200",
        demoLink: "#",
        buyLink: "#",
        isNew: false
    }
];
// ===============================================

let currentCategory = 'All';
let currentMaxPrice = 2000;
let currentSort = 'popular';
let searchQuery = '';

const productGrid = document.getElementById('productGrid');

function getViews() { return JSON.parse(localStorage.getItem('kryoViews')) || {}; }
function trackView(id) {
    let views = getViews();
    views[id] = (views[id] || 0) + 1;
    localStorage.setItem('kryoViews', JSON.stringify(views));
}

function renderProducts() {
    let filtered = productsData.filter(p => {
        const matchCategory = currentCategory === 'All' || p.category === currentCategory;
        const matchPrice = p.price <= currentMaxPrice;
        const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchPrice && matchSearch;
    });

    if (currentSort === 'low-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'high-low') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'popular') {
        const views = getViews();
        filtered.sort((a, b) => (views[b.id] || 0) - (views[a.id] || 0));
    }

    productGrid.innerHTML = "";
    if (filtered.length === 0) {
        productGrid.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>No products found.</p>";
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        const badge = p.isNew ? `<div class="badge-new">NEW</div>` : '';
        
        // --- UPDATED HTML FOR 3 BUTTONS ---
        card.innerHTML = `
            ${badge}
            <img src="${p.image}" alt="${p.title}">
            <h2 class="product-title">${p.title}</h2>
            <div class="product-price">₹${p.price}</div>
            <div class="action-btns">
                <a href="${p.demoLink}" class="demo-btn" target="_blank" onclick="trackView(${p.id})">Demo</a>
                <a href="${p.buyLink}" class="buy-btn" target="_blank">Buy</a>
                <button class="share-btn" onclick="shareProduct('${p.title}', ${p.id})">
                    <i class="fas fa-share-alt"></i>
                </button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function setCategory(cat, btnElement) {
    currentCategory = cat;
    document.querySelectorAll('.categories button').forEach(b => b.classList.remove('active'));
    btnElement.classList.add('active');
    renderProducts();
}

function setPrice(val) {
    currentMaxPrice = val;
    document.getElementById('priceValue').innerText = val;
    renderProducts();
}

function setSort(val) { currentSort = val; renderProducts(); }

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

async function shareProduct(title, id) {
    if (navigator.share) {
        await navigator.share({ title: title, text: `Check out ${title} on Kryo!`, url: window.location.href });
    } else {
        alert('Link copied!');
    }
}

renderProducts();