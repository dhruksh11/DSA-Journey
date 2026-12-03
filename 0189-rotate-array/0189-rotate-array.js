/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function (nums, k) {
    let n = nums.length;
    k = k % n;

    if (k === 0) return;
    let i = 0;
    let j = nums.length - 1;
    function reverse(nums, i, j) {
        while (i < j) {
           [nums[i],nums[j]] = [nums[j],nums[i]]
            i++;
            j--
        }
    }
    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
};