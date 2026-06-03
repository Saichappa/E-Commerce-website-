function scrollToCart() {
    const cartElement = document.getElementById("cart-section");
    if (cartElement) {
        cartElement.scrollIntoView({ behavior: "smooth" });
    }
}
let Items=0;
let Price=0.00;
let itemName="";
function addToCart(name, price) {
    Items++;
    Price+=price;
    document.getElementById("item-count").textContent = Items;
    document.getElementById("total-price").textContent = `Rs ${Price.toFixed(2)}`;
    const li=document.createElement("li");
    li.textContent=`${name} - Rs ${price.toFixed(2)}`;
    document.getElementById("cart-items-list").appendChild(li);

}
function RemovefromCart(name, price) {
    if(Items>0 && Price>=price){
        Items--;
        Price-=price;
        const cartItemsList = document.getElementById("cart-items-list");
        const items = cartItemsList.getElementsByTagName("li");
        for (let i = 0; i < items.length; i++) {
            if (items[i].textContent.includes(name)) {
                cartItemsList.removeChild(items[i]);
                break;
            }
        }
        document.getElementById("item-count").textContent = Items;
        document.getElementById("total-price").textContent = `Rs ${Price.toFixed(2)}`;
    }
}
function clearCart() {
    Items=0;
    Price=0.00;
    document.getElementById("item-count").textContent = Items;
    document.getElementById("total-price").textContent = `Rs ${Price.toFixed(2)}`;
    const cartItemsList = document.getElementById("cart-items-list");
    cartItemsList.innerHTML = "";
}