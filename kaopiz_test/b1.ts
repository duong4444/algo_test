function minLoss(prices: number[]): number {
  const n = prices.length;
//prices = [20, 15, 8, 2, 12];
  const arr = prices.map((price, index) => ({ price, index }));
  console.log("arr ban dau: ",arr);
  
  arr.sort((a, b) => a.price - b.price);
  console.log("arr sau khi sort: ",arr);
  

  let minLoss = Infinity;

  for (let i = 1; i < n; i++) {
    const lower = arr[i - 1];
    
    const higher = arr[i];
    // check arr_sort_value check dk năm 

    if (higher.index < lower.index) {
      console.log("loop_",i);
      
      const loss = higher.price - lower.price;
      // 6, 3, 5
      minLoss = Math.min(minLoss, loss);
    }
  }

  return minLoss;
}

const prices = [20, 15, 8, 2, 12];
console.log("Min loss:", minLoss(prices));

/**
 * PS C:\Users\ADMIN\Desktop\kaopiz_test> ts-node b1.ts
arr ban dau:  [
  { price: 20, index: 0 },
  { price: 15, index: 1 },
  { price: 8, index: 2 },
  { price: 2, index: 3 },
  { price: 12, index: 4 }
]
arr sau khi sort:  [
  { price: 2, index: 3 },
  { price: 8, index: 2 },
  { price: 12, index: 4 },
  { price: 15, index: 1 },
  { price: 20, index: 0 }
]
loop_ 1
loop_ 3
loop_ 4
Min loss: 3
 */

