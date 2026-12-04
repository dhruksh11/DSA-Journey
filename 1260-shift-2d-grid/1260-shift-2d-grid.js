/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
var shiftGrid = function (grid, k) {
    let row = grid.length;
    let col = grid[0].length;
    let n = row * col;
    k = k % n
    if (k == 0) return grid;
    let i = 0
    let j = n - 1;
    function reverse(i, j) {
        while (i < j) {
          let r1 = Math.floor(i/col);
          let c1 = i % col

          let r2 = Math.floor(j/col);
          let c2 = j % col;

           [grid[r1][c1],grid[r2][c2]] = [grid[r2][c2],grid[r1][c1]]
            i++
            j--

        }
    }
    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)
    return grid;
};