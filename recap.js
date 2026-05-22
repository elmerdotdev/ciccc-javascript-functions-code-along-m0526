let index = 5; // index is outside the loop
while (index >= 0) {
  console.log(index);
  index--;
}

for (let i = 5; index >= 0; i--) {
  // index is inside the loop/scope
  console.log(i);
}
