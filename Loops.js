// ========================================================
// 1. FLATTEN A DEEPLY NESTED ARRAY WITHOUT .FLAT()
// ========================================================
const nested = [1, [2, [3, [4, [5]]]]];

function flattenDeep(arr) {
  const stack = [...arr];
  const res = [];

  while (stack.length > 0) {
    const next = stack.pop();
    if (Array.isArray(next)) {
      stack.push(...next);
    } else {
      res.unshift(next);
    }
  }
  return res;
}

console.log("--- 1. Flatten Deep Output ---");
console.log(flattenDeep(nested)); 


// ========================================================
// 2. PRINT A SPIRAL MATRIX
// ========================================================
function spiralMatrix(n) {
  const matrix = Array.from({ length: n }, () => Array(n).fill(0));
  let counter = 1;
  let top = 0;
  let bottom = n - 1;
  let left = 0;
  let right = n - 1;

  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++) matrix[top][i] = counter++;
    top++;

    for (let i = top; i <= bottom; i++) matrix[i][right] = counter++;
    right--;

    if (top <= bottom) {
      for (let i = right; i >= left; i--) matrix[bottom][i] = counter++;
      bottom--;
    }

    if (left <= right) {
      for (let i = bottom; i >= top; i--) matrix[i][left] = counter++;
      left++;
    }
  }
  return matrix;
}

console.log("\n--- 2. Spiral Matrix Output (N=3) ---");
spiralMatrix(3).forEach(row => console.log(row.join(' ')));

// ========================================================
// 3. Sequential async loop
// ========================================================

const ids = [1, 2, 3, 4, 5];

async function fetchUsersSequentially() {
  for (const id of ids) {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  }
}

fetchUsersSequentially();
