let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

menu.onclick = () =>{

  menu.classList.toggle('fa-times');
  navbar.classList.toggle('active');

}

window.onscroll = () =>{

  menu.classList.remove('fa-times');
  navbar.classList.remove('active');

  if(window.scrollY > 60){
    document.querySelector('#scroll-top').classList.add('active');
  }else{
    document.querySelector('#scroll-top').classList.remove('active');
  }

}

function loader(){
  document.querySelector('.loader-container').classList.add('fade-out');
}

function fadeOut(){
  setInterval(loader, 2000);
}

const cart = [];

// Function to add a product to the cart
function addToCart(id, productImage, productName, price) {
    let product = {
        id,
        image: productImage,
        name: productName,
        price: price
    };

    cart.push(product);
    
    // Optional: You can update the cart summary or perform other actions here
    console.log('Product added to cart:', product);
    console.log('Cart:', cart);
    localStorage.setItem('productArr',JSON.stringify(cart))
    const pArr = JSON.parse(localStorage.getItem('productArr')) || [];
    document.getElementById('cart-length').innerText = pArr.length;
}

document.addEventListener('DOMContentLoaded', function() {
  // Retrieve the cart data from localStorage
  const pArr = JSON.parse(localStorage.getItem('productArr')) || [];

  // Output the cart length to the console
  console.log('Cart Length on Index Page:', pArr.length);

  // Update the cart count element
  const cartLengthElement = document.getElementById('cart-length');
  if (cartLengthElement) {
      cartLengthElement.innerText = pArr.length.toString();
  }
});


window.onload = fadeOut();