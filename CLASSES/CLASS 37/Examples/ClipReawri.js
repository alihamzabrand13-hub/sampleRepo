navigator.permissions.query({ name: "clipboard-read" }).then((permiStatu) => {
  console.log("Clipboard read permission state:", permiStatu.state);
});

navigator.permissions.query({ name: "clipboard-write" }).then((permiStatu) => {
  console.log("Clipboard write permission state:", permiStatu.state);
});
