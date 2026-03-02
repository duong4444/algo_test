package main

import "fmt"

func isValid(s string) bool {
	stack := []rune{}

	mapping := map[rune]rune{
		')': '(',
		'}': '{',
		']': '[',
	}

	for _, ch := range s {

		// nếu là ngoặc đóng
		if open, ok := mapping[ch]; ok {
			if len(stack) == 0 || stack[len(stack)-1] != open {
				return false
			}
			// pop
			stack = stack[:len(stack)-1]
		} else {
			// ngoặc mở → push
			stack = append(stack, ch)
		}
	}

	return len(stack) == 0
}

func main() {
	str := "{[()}]}"
	fmt.Print(isValid(str))
}
