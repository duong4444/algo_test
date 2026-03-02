package main

import (
	"fmt"
	"go_version_kaopiz_test/b1"
	"go_version_kaopiz_test/b2"
	lc121 "go_version_kaopiz_test/leetcode_121"
)

func main() {
	fmt.Println("Hello Go !")
	fmt.Println("B1:", b1.MinLoss([]int{22, 16, 8, 2, 14}))
	fmt.Println("B2:", b2.SoCanBang([]int{1, 2, 4, 2, 1}))
	fmt.Println("B2:", lc121.MaxProfit([]int{7, 16, 4, 3, 10}))

}
