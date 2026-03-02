package lc121

// [7,1,5,3,6,4]
// 1,3,4,5,6,7

func MaxProfitBF(prices []int) int {
	n := len(prices)
	maxProfit := 0

	for i := 0; i < n-1; i++ {
		for j := i + 1; j < n; j++ {

			if prices[i] < prices[j] {
				profit := prices[j] - prices[i]

				if profit > maxProfit {
					maxProfit = profit
				}
			}
		}
	}

	return maxProfit
}

func MaxProfit(prices []int) int {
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
