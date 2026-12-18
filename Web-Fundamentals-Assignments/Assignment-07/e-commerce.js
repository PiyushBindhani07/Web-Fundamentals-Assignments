var products = [];
var cart = JSON.parse(localStorage.getItem("cart")) || [];
var count = 8;
function getProducts() {
    document.getElementById("message").innerHTML = "Loading...";
    fetch("https://fakestoreapi.com/products")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        products = data;
        document.getElementById("message").innerHTML = "";
        var cat = [];
        for(var i = 0; i < products.length; i++) {
            if(cat.indexOf(products[i].category) == -1) {
                cat.push(products[i].category);
            }
        }
        for(var i = 0; i < cat.length; i++) {
            document.getElementById("category").innerHTML +=
            "<option value='" + cat[i] + "'>" + cat[i] + "</option>";
        }
        displayProducts();
        updateCart();
    })
    .catch(function(error) {
        document.getElementById("message").innerHTML = "Error loading products";
        console.log(error);
    });
}
function displayProducts() {
    var output = "";
    var searchValue = document.getElementById("search").value.toLowerCase();
    var categoryValue = document.getElementById("category").value;
    var sortValue = document.getElementById("sort").value;
    var temp = [];
    for(var i = 0; i < products.length; i++) {
        var name = products[i].title.toLowerCase();
        if(name.indexOf(searchValue) != -1) {
            if(categoryValue == "all" || products[i].category == categoryValue) {
                temp.push(products[i]);
            }
        }
    }
    if(sortValue == "low") {
        temp.sort(function(a,b) {
            return a.price - b.price;
        });
    }
    else if(sortValue == "high") {
        temp.sort(function(a,b) {
            return b.price - a.price;
        });
    }
    else if(sortValue == "name") {
        temp.sort(function(a,b) {
            if(a.title < b.title) return -1;
            if(a.title > b.title) return 1;
            return 0;
        });
    }
    for(var i = 0; i < temp.length && i < count; i++) {
        output += "<div class='product'>";
        output += "<img src='" + temp[i].image + "' loading='lazy'>";
        output += "<h3>" + temp[i].title + "</h3>";
        output += "<p>" + temp[i].category + "</p>";
        output += "<h3>$" + temp[i].price + "</h3>";
        output += "<button onclick='addCart(" + temp[i].id + ")'>Add to Cart</button>";
        output += "</div>";
    }
    document.getElementById("products").innerHTML = output;
    if(temp.length == 0) {
        document.getElementById("message").innerHTML = "No products found";
    }
    else {
        document.getElementById("message").innerHTML = "";
    }
    if(count >= temp.length) {
        document.getElementById("loadMore").style.display = "none";
    }
    else {
        document.getElementById("loadMore").style.display = "block";
    }
}
function addCart(id) {
    var found = false;
    for(var i = 0; i < cart.length; i++) {
        if(cart[i].id == id) {
            cart[i].quantity++;
            found = true;
        }
    }
    if(found == false) {
        cart.push({
            id: id,
            quantity: 1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}
function updateCart() {
    var total = 0;
    var items = 0;
    for(var i = 0; i < cart.length; i++) {
        items = items + cart[i].quantity;
        for(var j = 0; j < products.length; j++) {
            if(cart[i].id == products[j].id) {
                total = total + (products[j].price * cart[i].quantity);
            }
        }
    }
    document.getElementById("cartCount").innerHTML = items;
    document.getElementById("totalPrice").innerHTML = total.toFixed(2);
}
document.getElementById("search").addEventListener("input", function() {
    count = 8;
    displayProducts();
});
document.getElementById("category").addEventListener("change", function() {
    count = 8;
    displayProducts();
});
document.getElementById("sort").addEventListener("change", function() {
    count = 8;
    displayProducts();
});
document.getElementById("loadMore").addEventListener("click", function() {
    count = count + 8;
    displayProducts();
});
getProducts();
function showCart() {
    var output = "";
    var total = 0;
    if(cart.length == 0) {
        output = "<h2>Your Cart is Empty!</h2>";
    }
    else {
        output += "<h2>My Cart</h2>";
        for(var i = 0; i < cart.length; i++) {
            for(var j = 0; j < products.length; j++) {
                if(cart[i].id == products[j].id) {
                    output += "<div class='product'>";
                    output += "<img src='" + products[j].image + "'>";
                    output += "<h3>" + products[j].title + "</h3>";
                    output += "<p>Price: $" + products[j].price + "</p>";
                    output += "<p>Quantity: " + cart[i].quantity + "</p>";
                    output += "<p>Total: $" + (products[j].price * cart[i].quantity).toFixed(2) + "</p>";
                    output += "<button onclick='removeCart(" + products[j].id + ")'>Remove</button>";
                    output += "</div>";
                    total = total + (products[j].price * cart[i].quantity);
                }
            }
        }
        output += "<h2>Grand Total: $" + total.toFixed(2) + "</h2>";
    }
    document.getElementById("products").innerHTML = "";
    document.getElementById("cartProducts").innerHTML = output;
    document.getElementById("loadMore").style.display = "none";
}
function removeCart(id) {
    for(var i = 0; i < cart.length; i++) {
        if(cart[i].id == id) {
            cart.splice(i, 1);
            break;
        }
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
    showCart();
}