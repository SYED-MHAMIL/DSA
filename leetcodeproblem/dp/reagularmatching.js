// Example 1:

// Input: s = "aa", p = "a"
// Output: false
// Explanation: "a" does not match the entire string "aa".


// Example 2:

// Input: s = "aa", p = "a*"
// Output: true
// Explanation: '*' means zero or more of the preceding element, 'a'. Therefore, by repeating 'a' once, it becomes "aa".


// Example 3:
// Input: s = "ab", p = ".*"
// Output: true
// Explanation: ".*" means "zero or more (*) of any character (.)".


var isMatch = function(s, p) {

    function match(i, j) {

        if (j === p.length) {
            return i === s.length;
        }

        const firstMatch =
            i < s.length &&
            (s[i] === p[j] || p[j] === '.');

        if (j + 1 < p.length && p[j + 1] === '*') {

            return (
                match(i, j + 2) ||
                (firstMatch && match(i + 1, j))
            );

        }

        return firstMatch && match(i + 1, j + 1);
    }

    return match(0, 0);
};