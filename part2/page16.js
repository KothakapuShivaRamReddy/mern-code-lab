function greet(name, callback) {
  callback();
  console.log(`Welcome ${name}`)
}
greet("shiva", () => {
  console.log("Hello");
});