function hasEquilibrium(arr: number[]): string {
  const totalSum = arr.reduce((sum, num) => sum + num, 0);
  console.log("totalSum: ", totalSum);

  let leftSum = 0;

  for (let i = 0; i < arr.length; i++) {
    console.log("loop_i: ",i);
    
    const rightSum = totalSum - leftSum - arr[i];
    console.log("rightSum: ",rightSum);
    console.log("left_prev: ",leftSum);
    
    if (leftSum === rightSum) {
      return "YES";
    }

    leftSum += arr[i];
    console.log("leftSum: ",leftSum);
    
  }

  return "NO";
}
// [1,2,3]
const number1 = [20, 15, 8, 2, 12];
console.log("Số bí ẩn_ false: ", hasEquilibrium(number1));
// 6,0,0,0
const number2 = [1,5,7,6];
console.log("Số bí ẩn_ true: ", hasEquilibrium(number2));

/**
 *PS C:\Users\ADMIN\Desktop\kaopiz_test> ts-node b2.ts
totalSum:  57
loop_i:  0
rightSum:  37
left_prev:  0
leftSum:  20
loop_i:  1
rightSum:  22
left_prev:  20
leftSum:  35
loop_i:  2
rightSum:  14
left_prev:  35
leftSum:  43
loop_i:  3
rightSum:  12
left_prev:  43
leftSum:  45
loop_i:  4
rightSum:  0
left_prev:  45
leftSum:  57
Số bí ẩn_ false:  NO
totalSum:  22
loop_i:  0
rightSum:  20
left_prev:  0
leftSum:  2
loop_i:  1
rightSum:  16
left_prev:  2
leftSum:  6
loop_i:  2
rightSum:  6
left_prev:  6
Số bí ẩn_ true:  YES
 */