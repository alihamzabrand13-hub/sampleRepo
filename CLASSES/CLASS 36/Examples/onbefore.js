window.onbeforeunload = function () {
  return "You have unsaved changes. Are you sure you want to leave?";
};
function saveChanges() {
  alert("Changes saved!");
}
