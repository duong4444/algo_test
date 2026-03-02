package main

import "fmt"

// [1,2,7,5,4,9], target = 6 => [1,4]

func twoSumBruteForce(nums []int, target int) []int {
	for i := 0; i < len(nums)-1; i++ {
		for j := 0; j < len(nums); j++ {
			if nums[i]+nums[j] == target {
				return []int{i, j}
			}
		}
	}
	return []int{}
}

func twoSum(nums []int, target int) []int {
	m := make(map[int]int) // key: value, value: index
	for i, num := range nums {
		complement := target - num
		// value <=> giá trị của key, ok <=> true nếu exist
		if index, ok := m[complement]; ok {
			return []int{index, i}
		}
		m[num] = i
	}
	return []int{}
}

func main() {
	res := twoSum([]int{1, 2, 7, 5, 4, 9}, 12)
	fmt.Print(res)
}
