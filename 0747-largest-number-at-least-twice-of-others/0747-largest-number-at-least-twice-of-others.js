/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function (nums) {
    let max = -Infinity;
    let secondmax = -Infinity;
    let idx = -1;
    for (let i = 0; i < nums.length; i++) {
        if (max < nums[i]) {
            secondmax = max;
            max = nums[i];
            idx = i;
        } else if (nums[i] > secondmax) {
            secondmax = nums[i];
        }
    }
    return max >= secondmax * 2 ? idx : -1
};