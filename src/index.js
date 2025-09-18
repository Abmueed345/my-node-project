export function add(a, b) {
  return a + b;
}

// Agar direct run ho raha hai to yeh chalega
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("Hello from my-node-project!");
  console.log("2 + 3 =", add(2, 3));
}
