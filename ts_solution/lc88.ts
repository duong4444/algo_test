function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let i = m - 1; // cuối arr1
  let j = n - 1; // cuối arr2
  let k = m + n - 1; // cuối nums1

  while (i >= 0 && j >= 0) {
    if (nums1[i] > nums2[j]) {
      nums1[k] = nums1[i];
      i--;
    } else {
      nums1[k] = nums2[j];
      j--;
    }
    k--;
  }

  // Nếu nums2 còn phần tử chưa merge
  while (j >= 0) {
    nums1[k] = nums2[j];
    j--;
    k--;
  }
}
// 6-5-3-2
var nums1 = [1, 2, 3, 0, 0, 0],
  m = 3,
  nums2 = [2, 5, 6],
  n = 3;
merge(nums1,m,nums2,n)
console.log(nums1);



