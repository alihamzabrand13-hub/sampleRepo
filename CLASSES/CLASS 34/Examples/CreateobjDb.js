let databaseName = "SKILLS";
let databaseVersion = 2;

let skillsDB = indexedDB.open(databaseName, databaseVersion);

skillsDB.onupgradeneeded = function (event) {
  console.log("onupgradeneeded");
  let database = event.target.result;

  let objStoreName = "user";
  let objSetting = {
    keyPath: "primarykey",
    autoIncrement: true,
  };
  if (database.objectStoreNames.contains(objStoreName)) {
    database.deleteObjectStore(objStoreName);
  } else {
    let userSto = database.createObjectStore(objStoreName, objSetting);

    userSto.createIndex("nameIndex", "name");
  }
};
