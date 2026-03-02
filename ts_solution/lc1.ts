function twoSum(nums: number[], target: number): any {
  var res;
  for (let i = 0; i < nums.length - 1; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] == target) {
        console.log(i, j);
        res = [i, j];
      }
    }
  }
  return res;
}

function twoSum_BF(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length - 1; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j]; // return ngay
      }
    }
  }

  throw new Error("No solution found");
}

function twoSumBruteForce(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}

function twoSumOptimized(nums: number[], target: number): number[] {
  const map = new Map<number, number>(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i); //1,0 2,1
  }
  return [];
}
var kq = twoSumOptimized([3, 3, 3, 4, 4, 9], 7);
console.log(kq);
