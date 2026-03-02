package b2

func SoCanBang(numbers []int) string {
	totalSum := 0

	for _, v := range numbers {
		totalSum += v
	}

	leftSum := 0
	for i := range numbers {
		rightSum := totalSum - leftSum - numbers[i]
		if rightSum == leftSum {
			return "YES"
		}
		leftSum += numbers[i]
	}
	// 1,2,4,2,1
	return "NO"
}
