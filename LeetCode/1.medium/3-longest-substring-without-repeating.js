// https://leetcode.com/problems/longest-substring-without-repeating-characters/

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  if (s.length <= 1) {
    return s.length;
  }

  let left = -1;
  let longestLength = 0;
  const memory = new Map();

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    const lastPos = memory.get(char);

    if (lastPos > left) {
      left = lastPos;
    }

    memory.set(char, right);
    longestLength = Math.max(longestLength, right - left);
  }

  return longestLength;
};
