function createCart() {
  let itemCount = 2;  // private variable, not accessible outside

  return {
    addItem: function () {
      itemCount++;
      console.log("Current count:", itemCount);
    },
    removeItem: function () {
      if (itemCount > 0) {
        itemCount--;
        console.log("Current count:", itemCount);
      } else {
        console.log("Cart is already empty!");
      }
    },
    getCount: function () {
      console.log("Current number of items in cart:", itemCount);
      return itemCount;
    }
  };
}
// Usage
const cart = createCart();
cart.addItem();   
cart.addItem();   
cart.getCount();  
cart.removeItem();
cart.removeItem();