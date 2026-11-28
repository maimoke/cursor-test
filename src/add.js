export function add(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new TypeError("Both arguments must be integers");
  }

  return a + b;
}
