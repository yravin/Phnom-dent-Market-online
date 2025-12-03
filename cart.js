// Products data (same as index)
const products = [
    { id: 2, name: "Organic Bananas", price: 6.50, unit: "per kg",
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500", category: "Fresh Produce" },

    { id: 3, name: "Fresh Salmon Fillet", price: 35.90, unit: "per 500g",
      image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=500", category: "Seafood" },

    { id: 4, name: "Whole Grain Bread", price: 4.90, unit: "per loaf",
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500", category: "Bakery" },

    { id: 5, name: "Fresh Milk", price: 8.90, unit: "per 1L",
      image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500", category: "Dairy & Eggs" },

    { id: 6, name: "Orange Juice", price: 12.90, unit: "per 1L",
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500", category: "Beverages" },

    { id: 7, name: "Free Range Eggs", price: 9.90, unit: "per dozen",
      image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500", category: "Dairy & Eggs" },

    { id: 8, name: "Fresh Strawberries", price: 15.90, unit: "per 500g",
      image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=500", category: "Fresh Produce" },
      { id: 9, name: "Fresh Australian Beef Steak", price: 28.90, unit: "per 500g",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxqZnpH9BNsrfQ-vIkxC2gD3_LDY3tQ4WZiw&s", category: "Meat & Poultry" },
       {
                id: 10,
                name: "CARRORT",
                price: 2.00,
                unit: "per 500g",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20241224/1735026372-15252.jpg",
                category: "Meat & Poultry"
            },
            {
                id: 11,
                name: "ROMAIN LETTUCE",
                price: 1.50,
                unit: "per kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20250123/1737601269-Untitled-design-(9).webp",
                category: "Fresh Produce"
            },
            {
                id: 13,
                name: "Fresh Salmon Fillet",
                price: 35.90,
                unit: "per 500g",
                image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=500",
                category: "Seafood"
            },
            {
                id: 14,
                name: "BABY CORN",
                price: 1.90,
                unit: "per loaf",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20250123/1737600381-Untitled-design-(8).webp",
                category: "Bakery"
            },
            {
                id: 15,
                name: "LONG NAPA",
                price: 1.50,
                unit: "1Kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20241224/1735019547-16007.jpg",
                category: "Dairy & Eggs"
            },
            {
                id: 16,
                name: "BEEF TOMATO",
                price: 2.00,
                unit: "1Kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20241224/1735019416-15253.jpg",
                category: "Beverages"
            },
            {
                id: 17,
                name: "Free Range Eggs",
                price: 9.90,
                unit: "per dozen",
                image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500",
                category: "Dairy & Eggs"
            },
            {
                id: 18,
                name: "Fresh Strawberries",
                price: 15.90,
                unit: "per 500g",
                image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=500",
                category: "Fresh Produce"
            },
            {
                id: 19,
                name: "BEEF TENDERLOIN",
                price: 5.00,
                unit: "per 500g",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/catalog/product/2260473000008b.jpg",
                category: "Meat & Poultry"
            },
             {
                id: 20,
                name: "AUSSIE RIP EYE ",
                price: 8.00 ,
                unit: "1kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20240308/1709885743-General-Photo-Template.jpg",
                category: "Meat"
            },
            {
                id: 21,
                name: "PORK HEART",
                price: 3.00 ,
                unit: "50g",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20250520/1747731808-3903-(50).png",
                category: ""
            },
            {
                id: 22,
                name: "WHITE SQUID ",
                price:11.00,
                unit: "1Kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20251009/1759993872-Untitled-design-(7).png",
                category: ""
            },
            {
                id: 23,
                name: "RIVER PRAWN",
                price:10.00 ,
                unit: "1Kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20230929/1695982320-2271177000003.jpg",
                category: ""
            },
            {
                id: 24,
                name: "NODULA ARK",
                price:5.00 ,
                unit: "1Kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/catalog/product/2270221000006_01.jpg",
                category: ""
            },
            {
                id: 25,
                name: "FLOWER CRAB",
                price: 10.00,
                unit: "1kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/catalog/product/2271024000002n.jpg",
                category: ""
            },
            {
                id: 26,
                name: "SABA FISH",
                price:5.00 ,
                unit: "1kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/catalog/product/2270714000001G.jpg",
                category: ""
            },
            {
                id: 27,
                name: "UFC ORANGE JUICE 100%",
                price: 2.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20230727/1690451648-8850025519016.jpg",
                category: "Meat & Poultry"
            },
            {
                id: 28,
                name: "ORANGE PRESERVES",
                price: 1.50,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20240622/1719043900-8935118302222.jpg",
                category: "Fresh Produce"
            },
            {
                id: 29,
                name: "MILO",
                price: 35.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20240620/1718881132-8850127010213.jpg",
                category: "Seafood"
            },
            {
                id: 30,
                name: "COCA-COLA ",
                price: 8.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20230124/qDoVSIYQH1fAoIl3bQkg7VUvcSf0yOuQbjT1PD0q.jpg",
                category: "Bakery"
            },
            {
                id: 31,
                name: "7 UP CAN ",
                price: 8.50,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20231223/1703321513-8846000010098.jpg",
                category: "Dairy & Eggs"
            },
            {
                id: 32,
                name: "PERRIER PEACH FLAVOR CAN 250ML",
                price: 2.00,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20251021/1761035591-Untitled-design-(10).webp",
                category: "Beverages"
            },
            {
                id: 33,
                name: "PERRIER LIME SLIM ",
                price: 1.00,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/catalog/product/7613036669412-a.jpg",
                category: "Dairy & Eggs"
            },
            {
                id: 34,
                name: "MALEE",
                price: 2.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/phpFRdVfk-1643436545.png",
                category: "Fresh Produce"
            },
            {
                id: 35,
                name: "នំពងមាន់ ស្លឹកតយ",
                price: 2.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20250110/1736502205-2255510000004.jpg",
                category: "Meat & Poultry"
            },
            {
                id: 36,
                name: "នំពងមាន់",
                price: 1.50,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20250123/1737626031-2251522000001.jpg",
                category: "Fresh Produce"
            },
            {
                id: 37,
                name: "HOTEL BREAD",
                price: 35.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/phpEZjvpL-1644294600.png",
                category: "Seafood"
            },
            {
                id: 38,
                name: "SANDWICH PLAIN",
                price: 1.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/phprDulav-1644295115.png",
                category: "Bakery"
            },
            {
                id: 39,
                name: "សាំងវ៉ិចសាច់ហែម&បន្លែ",
                price: 1.50,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/phpGvOycG-1645597471.png",
                category: "Dairy & Eggs"
            },
            {
                id: 40,
                name: "ក្រូសង់សាំងវ៉ិចសាច់ជ្រូក",
                price: 2.00,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/20220904/eu5AMjugoNIlVYh605Q6b6FRMJY3yY2KMLvDX0cN.jpg",
                category: "Beverages"
            },
            {
                id: 41,
                name: "បាហ្គែត សាំងវ៉ិច ",
                price: 1.90,
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/phpAxeyE4-1651483902.png",
                category: "Dairy & Eggs"
            },
            {
                id: 42,
                name: "សាំងវ៉ិចពងមាន់&ហតដក",
                price: 1.90,
                unit: "per 500g",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/phpExxK07-1645597753.png",
                category: "Fresh Produce"
            }
];


// Get ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"));

// Find product
let product = products.find(p => p.id === productId);

// Not found
if (!product) {
    document.body.innerHTML = "<h2 class='text-center mt-5'>Product Not Found</h2>";
}


// Load UI
document.getElementById("productName").innerText = product.name;
document.getElementById("productUnit").innerText = product.unit;
document.getElementById("productPrice").innerText = "$" + product.price.toFixed(2);
document.getElementById("productImage").src = product.image;
document.getElementById("productCategory").innerText = product.category;


// Quantity Selector
let qty = 1;

function changeQty(v) {
    qty += v;
    if (qty < 1) qty = 1;
    document.getElementById("quantity").innerText = qty;
}


// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const qty = parseInt(document.getElementById("quantity").innerText);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Reset quantity
    document.getElementById("quantity").innerText = 1;

    // Update cart badge
    updateCartCount();

    // Show toast
    const toast = document.createElement("div");
    toast.className = "position-fixed bottom-0 end-0 p-3";
    toast.style.zIndex = "11";
    toast.innerHTML = `
        <div class="toast show" role="alert">
            <div class="toast-header">
                <i class="fas fa-check-circle text-success me-2"></i>
                <strong class="me-auto">Added to Cart</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">${qty} x ${product.name} added to your cart.</div>
        </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}
