const products = [
    {
        id: 1,
        nameitem: "iPhone",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "https://www.apple.com/newsroom/images/product/iphone/standard/Apple-iPhone13-green-hero-2up-220308_big_carousel.jpg.slideshow-medium_2x.jpg",
        price: 700,
    },
       {
        id: 2,
        nameitem: "MacBook",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "https://parto.id/asset/foto_produk/311.jpg",
        price: 1600,
    },
    {
        id: 3,
        nameitem: "iPad",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        img: "https://macstore.id/wp-content/uploads/2024/01/ipad-pro-finish-select-202212-12-9inch-space-gray-wifi_AV1.jpeg",
        price: 1200,
    },
    
];
const productcontainer = document.querySelector(".products");
const cartlist = document.querySelector(".cart-list");
const carttotal = document.getElementById("cart-total");
const btncheckout = document.getElementById("btn-checkout");
const cart = {};
function displayproduct(){
    productcontainer.innerHTML = "";
    products.forEach(products =>
       {
        const card = document.createElement("article");
        card.className = "product-card";
        card.setAttribute("tabindex", "0");
        card.innerHTML = `
            <img class="product-image" src=${products.img}></img>
            <h3 class="product-name">${products.nameitem}</h3>
            <p class="product-desc">${products.desc}<p>
            <div class="product-price">
               $ ${products.price}
            </div>
            <button class="btn-add" >
                Add To Cart
            </button>
        `;
        productcontainer.appendChild(card); 
        card.querySelector(".btn-add").addEventListener("click", () => addtoCart(products.id));
            
       }
       
    )
    
}
function addtoCart(productId){
    if(cart[productId]){
        cart[productId]++;

    }
    else{
        cart[productId] = 1;
    }

    displayCart();
}
function displayCart(){
    cartlist.innerHTML = '';
    const productIds = Object.keys(cart);
    if(productIds.length === 0){
      
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'cart-empty';
        emptyMessage.textContent = 'Your Cart is Empty';
        cartlist.appendChild(emptyMessage);
        carttotal.textContent = '$0.00';
        btncheckout.disabled = true;
        btncheckout.style.cursor = 'not-allowed';
        btncheckout.style.opacity='0.5';
        return;
    }
      
    let total = 0;
 
    productIds.forEach(id => {
        const product = products.find(p => p.id == id);
     
         if(!product){
            return;
        }
       
    const quantity = cart[id];
    const itemTotal = product.price * quantity;
    total+=itemTotal;
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `<span class="cart-item-name">${product.nameitem}</span>
            <span class="cart-item-quantity" role="group" aria-label="Quantity of ${product.nameitem}">
              <button class="quantity-btn" aria-label="Decrease quantity of ${product.nameitem}" id="decrease">-</button>
              <span aria-live="polite" aria-atomic="true">${quantity}</span>
              <button class="quantity-btn" aria-label="Increase quantity of ${product.nameitem}" id="increase">+</button>
            </span>
            <span class="cart-item-price">
$${(itemTotal)}</span>`;
            cartlist.appendChild(li);
            const Decrease =  document.getElementById("decrease");
            Decrease.addEventListener("click", () => Quantitydecrease(id));
            const Increase = document.getElementById("increase");
            Increase.addEventListener("click", () => QuantityIncrease(id));
    });
    carttotal.textContent = "$"+total;
    btncheckout.disabled = false;
    btncheckout.style.cursor='pointer';
    btncheckout.style.opacity = '1';
}

function Quantitydecrease(productId){
    if(!cart[productId])
        return;
    cart[productId]--;
    if(cart[productId] <= 0){
        delete cart[productId];
    }
    displayCart(productId);
;}

function QuantityIncrease(productId){
    if(!cart[productId])
        return;
    cart[productId]++;
    displayCart(productId);
;}
btncheckout.addEventListener("click", () => {
    const productIds = Object.keys(cart);
    if(productIds.length == 0){
        alert("You have to add at least an item");
        return;
    }
    let message = 'Your order summary: \n\n';
    let grandtotal = 0;
    productIds.forEach(id =>{
        const product = products.find(p =>p.id ==id);
        if(!product)
            return;
        const quantity = cart[id];
        const itemTotal = product.price*quantity;
        grandtotal += itemTotal;
        message += `${product.nameitem} x ${quantity} = ${itemTotal}\n`;
    });
    message +=`\n Total ${grandtotal}\n\n Thx for buying here`;
    alert(message);
    for(const id of productIds){
        delete cart[id];
    }
    displayCart();
})
displayproduct();