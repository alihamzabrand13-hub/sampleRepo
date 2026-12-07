let databaseName = "SKILLS";
let dtatabaseVersion = 1;

let skillsDB = indexedDB.open(databaseName, dtatabaseVersion);

skillsDB.onupgradeneeded = function (event) {
  console.log("onupgradeneeded");
};

skillsDB.onerror = function (event) {
  console.log("onerror");
};

skillsDB.onsuccess = function (event) {
  console.log("onsuccess");
};

indexedDB.databases().then((data) => {
  console.log(data);
});



let delSta = indexedDB.deleteDatabase(databaseName);
delSta.onsuccess = function (event) {
  console.log("Database deleted successfull");

  delSta.onerror = function (event) {
    console.log("Database deletion error");
  };
};

