// cú pháp cơ bản nhất của tạo hàm
function handleSum(a = 2, b = 5) {
  let sum = a + b;
  return sum;
}

// dùng hàm
let sum = handleSum(10, 5);
console.log(sum);

function displayMenu() {
  console.log(` List đồ ăn`);
}

let a, b;
let sum_v1 = handleSum(10, 5);
let sum_v2 = handleSum();

console.log(sum_v1);
console.log(sum_v2);

const handleSum2 = (a, b) => handleSum (10,5);