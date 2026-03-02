package main

import "fmt"

func lc121(prices []int) int {
	// 7,1,5,3,6
	// 3,4,2,9
	minPrice := prices[0]
	maxProfit := 0
	for i := 1; i < len(prices); i++ {
		if prices[i] < minPrice {
			minPrice = prices[i]
		} else {
			profit := prices[i] - minPrice
			if profit > maxProfit {
				maxProfit = profit
			}
		}
	}
	return maxProfit
}

func main() {
	input := []int{7, 1, 10, 3, 6}
	result := lc121(input)
	fmt.Print(result)
}
