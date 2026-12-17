// https://leetcode.com/problems/valid-palindrome/description/

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
  const isAlphanumeric = (char) => /^[a-z0-9]$/.test(char);

  s = s.toLowerCase();
  s = s
    .split("")
    .filter((c) => isAlphanumeric(c))
    .join("");

  console.log(s);

  const middle = Math.floor(s.length / 2);

  for (let left = 0; left < middle; left++) {
    const right = s.length - 1 - left;
    if (s[left] != s[right]) {
      return false;
    }
  }

  return true;
};

// const input = "race a car";
const input = "A man, a plan, a canal: Panama";

console.log(isPalindrome(input));
