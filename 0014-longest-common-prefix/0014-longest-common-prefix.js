/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
    let result = "";
    let min = Math.min(...strs.map(str => str.length));
    for (let i = 0; i < min; i++) {
        let currentchar = strs[0][i]
        for (let j = 1; j < strs.length; j++) {
            if (strs[j][i] !== currentchar) {
                return result;
            }
        }
        result += currentchar
    }
    return result;
};