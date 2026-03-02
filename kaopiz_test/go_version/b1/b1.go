package b1

import (
	"math"
	"sort"
)

type Price struct {
	Value int // Uppercase = exported (public),
	Index int //  lowercase = unexported (private)
}

func MinLoss(prices []int) int {
	n := len(prices)

	arr := make([]Price, n)
	for i, v := range prices {
		arr[i] = Price{Value: v, Index: i}
	}

	sort.Slice(arr, func(i, j int) bool {
		return arr[i].Value < arr[j].Value
	})

	minLoss := math.MaxInt

	for i := 1; i < n; i++ {
		lower := arr[i-1]
		higher := arr[i]

		if higher.Index < lower.Index {
			loss := higher.Value - lower.Value
			if loss < minLoss {
				minLoss = loss
			}
		}
	}
	return minLoss
}
