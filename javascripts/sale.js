// const priceElement = document.getElementById("product");
// const numberElement = document.getElementById("number");

// function calc() {
//   let sum = 0;
//   for (let index = 0; index < purchases.length; index++) {
//     sum += purchases[index].price * purchases[index].number;
//   }
//   window.alert(`Total${sum}Yen.`);
//   purchases = [];
//   priceElement.value = "";
//   numberElement.value = "";
// }

// let purchases = [];

function add() {
  const price = parseInt(priceElement.value);
  const number = parseInt(numberElement.value);
  let purchase = {
    price: price,
    number: number,
  };
  // Change the following
  for (let i = 0; i <= purchases.length; i++) { // --1
    if (purchases.length < 1 || purchases[i].price !== purchase.price) { //--2
      purchases.push(purchase);
    } else {
      purchases[i].number += purchase.number; // --3
    }
  }
  window.alert(`${display()}\nsubtotal${subtotal()}yen`);
}

function display() {
  return purchases.map(purchase => {
    return `${purchase.price}yenBut${purchase.number}point`
  }).join("\n");
};

function subtotal() {
  return purchases.reduce((prev, purchase) => {
    return prev + purchase.price * purchase.number
  }, 0);
}