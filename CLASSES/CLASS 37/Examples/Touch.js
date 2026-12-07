if (navigator.hardwareConcurrency) {
  console.log(
    "Number of logical Processor Cores:",
    navigator.hardwareConcurrency,
  );
} else {
  console.log(
    "navigator.hardwareConcurrency is not supported in this browser.",
  );
}

if (navigator.maxTouchPoints !== undefined) {
  console.log(
    "Maximum nuber of touch points support:",
    navigator.maxTouchPoints
  );
} else {
  console.log(
    "navigator.maxTouchPoints is not supported in this browser or device.",
  );
}
