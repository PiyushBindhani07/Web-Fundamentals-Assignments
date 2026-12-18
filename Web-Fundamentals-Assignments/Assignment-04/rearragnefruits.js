// // REARRANGE FRUITS USING SPLICE METHOh
 function rearrangeFruits(fruits) {
   const removedFruits = fruits.splice(-4);

 fruits.unshift(...removedFruits);


  return fruits;
 }
const fruits = [
  "Apple", "Banana", "Orange", "Mango", "Pineapple",
  "Grapes", "Strawberry", "Watermelon", "Peach", "Kiwi"
];

console.log(rearrangeFruits(fruits));
