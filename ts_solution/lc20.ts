function isValid(s: string): boolean {
  const stack: string[] = [];

  const map = new Map<string, string>([
    [')', '('],
    ['}', '{'],
    [']', '['],
  ]);
// {[()]}
  for (const ch of s) {
    if (map.has(ch)) {
      const top = stack.pop();
      if (top !== map.get(ch)) {
        return false;
      }
    } else {
      stack.push(ch); // {,[,(, -> {[
    }
  }

  return stack.length === 0;
}

console.log(isValid("{[()]}"));
