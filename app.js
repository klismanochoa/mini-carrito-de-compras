
        let cart = [];
        const cartIcon = document.getElementById('cartIcon');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.getElementById('closeCart');
        const overlay = document.getElementById('overlay');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const cartCount = document.getElementById('cartCount');
        const emptyCartMessage = document.getElementById('emptyCartMessage');
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        cartIcon.addEventListener('click', openCart);
        closeCart.addEventListener('click', closeCartModal);
        overlay.addEventListener('click', closeCartModal);
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', addToCart);
        });
        
        
        function openCart() {
            cartModal.style.display = 'block';
            overlay.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
        
        function closeCartModal() {
            cartModal.style.display = 'none';
            overlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        function addToCart(event) {
            const button = event.target;
            const id = button.getAttribute('data-id');
            const name = button.getAttribute('data-name');
            const price = parseFloat(button.getAttribute('data-price'));
            const image = button.getAttribute('data-image');
            
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    image,
                    quantity: 1
                });
            }
            
            updateCart();
            openCart();
        }
        
        function updateCart() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            if (cart.length === 0) {
                emptyCartMessage.style.display = 'block';
                cartItems.innerHTML = '<p id="emptyCartMessage">Tu carrito está vacío</p>';
            } else {
                emptyCartMessage.style.display = 'none';
                
                let itemsHTML = '';
                cart.forEach(item => {
                    itemsHTML += `
                        <div class="cart-item" data-id="${item.id}">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                            <div class="cart-item-details">
                                <h4 class="cart-item-title">${item.name}</h4>
                                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                                <div class="cart-item-quantity">
                                    <button class="quantity-btn minus">-</button>
                                    <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                                    <button class="quantity-btn plus">+</button>
                                </div>
                                <button class="remove-item">Eliminar</button>
                            </div>
                        </div>
                    `;
                });
                
                cartItems.innerHTML = itemsHTML;
                
                document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                    button.addEventListener('click', decreaseQuantity);
                });
                
                document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                    button.addEventListener('click', increaseQuantity);
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', removeItem);
                });
            }
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = total.toFixed(2);
        }
        
        function decreaseQuantity(event) {
            const button = event.target;
            const itemElement = button.closest('.cart-item');
            const itemId = itemElement.getAttribute('data-id');
            const item = cart.find(item => item.id === itemId);
            
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                cart = cart.filter(item => item.id !== itemId);
            }
            
            updateCart();
        }
        
        function increaseQuantity(event) {
            const button = event.target;
            const itemElement = button.closest('.cart-item');
            const itemId = itemElement.getAttribute('data-id');
            const item = cart.find(item => item.id === itemId);
            
            item.quantity += 1;
            updateCart();
        }
        
        function removeItem(event) {
            const button = event.target;
            const itemElement = button.closest('.cart-item');
            const itemId = itemElement.getAttribute('data-id');
            
            cart = cart.filter(item => item.id !== itemId);
            updateCart();
        }