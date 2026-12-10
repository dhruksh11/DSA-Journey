/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
    if (s.length !== t.length) {
        return false;
    }
    const MAP = {}
    for (const char of s) {
        MAP[char] = MAP[char] ? MAP[char] + 1 : 1;
    }
    for (const char of t) {
        if (MAP[char]) {
            MAP[char] -= 1;
        } else {
            return false;
        }
    }
    return true;
};