console.log('Welcome to SAAZ!');

let cart=JSON.parse(localStorage.getItem('saazCart'))|| [];
const orderSummary = document.querySelector('#order-summary');
const checkoutTotal = document.querySelector('#checkout-total');
const placeOrder = document.querySelector('#place-order');
const orderMessage = document.querySelector('#order-message');

if(orderSummary && checkoutTotal){
    cart.forEach(function(product){
        orderSummary.innerHTML += `<p>${product.name} - ₹${product.price} × ${product.quantity || 1}</p>`;
    });

    let total = cart.reduce(function(sum, product){
        return sum + (product.price * (product.quantity || 1));
    }, 0);

    checkoutTotal.textContent = total;
}
if(placeOrder){
    placeOrder.addEventListener('click', function(){
       let customerName = document.querySelector('#cust-name').value;
let mobile = document.querySelector('#mobile').value;
let address = document.querySelector('#address').value;

if(customerName === "" || mobile === "" || address === ""){
    orderMessage.textContent = "Please fill in all the details!";
}
else{
    orderMessage.textContent = "Your order has been placed successfully!";
    localStorage.removeItem('saazCart');
    cart=[];
}
    });
}
const cartBtn=document.querySelector('#cartbtn');
if (cartBtn){
    cartBtn.textContent=`Cart(${cart.length})`;
}
const cartButtons = document.querySelectorAll(".addtocart");
console.log(cartButtons);

cartButtons.forEach(function(button){
    button.addEventListener('click',function(){
        const productName= button.parentElement.querySelector('h3').textContent;
        const productImage = button.parentElement.querySelector('img').getAttribute('src');
        const productPrice=button.parentElement.querySelector('p').textContent;
        let existingProduct = cart.find(function(product){
    return product.name === productName;
    });

    if(existingProduct){
    existingProduct.quantity++;
    }
    else{
    cart.push({
        name: productName,
        price: Number(productPrice.replace('₹','')),
        quantity: 1,
        image: productImage
        });
    }
        localStorage.setItem('saazCart',JSON.stringify(cart));
        console.log(cart);
        document.querySelector('#cartbtn').textContent=`Cart(${cart.length})`;
        console.log(productName);
        console.log(productPrice);
        alert(productName + ' added to cart!');
    });
});
const cartItems = document.querySelector('#cart-items');

if(cartItems){

    if(cart.length === 0){
        cartItems.innerHTML = "<h3>Your cart is empty!</h3><p>Start Shopping with SAAZ.</p>";
    }

    else{

        cart.forEach(function(product,index){

            cartItems.innerHTML += `
            <div class="cart-product">

                <img src="${product.image}" alt="${product.name}">

                <p>${product.name} - ₹${product.price}</p>

                <button class="quantity-btn" data-index="${index}" data-action="decrease">−</button>

                ${product.quantity || 1}

                <button class="quantity-btn" data-index="${index}" data-action="increase">+</button>

                <button class="remove-btn" data-index="${index}">Remove</button>

            </div>
            `;

        });

        let total = cart.reduce(function(sum,product){
            return sum + (product.price * (product.quantity || 1));
        },0);

        cartItems.innerHTML += `<h3>Total: ₹${total}</h3>`;

        const quantityButtons = document.querySelectorAll('.quantity-btn');

        quantityButtons.forEach(function(button){

            button.addEventListener('click',function(){

                let index = button.getAttribute('data-index');
                let action = button.getAttribute('data-action');

                if(action === 'increase'){
                    cart[index].quantity++;
                }
                else if(action === 'decrease' && cart[index].quantity > 1){
                    cart[index].quantity--;
                }

                localStorage.setItem('saazCart',JSON.stringify(cart));
                location.reload();

            });

        });

        const removeButtons = document.querySelectorAll('.remove-btn');

        removeButtons.forEach(function(button){

            button.addEventListener('click',function(){

                let index = button.getAttribute('data-index');

                cart.splice(index,1);

                localStorage.setItem('saazCart',JSON.stringify(cart));

                location.reload();

            });

        });

    }
}