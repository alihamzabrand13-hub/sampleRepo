let databaseName = "SKILLS";
let databaseVersion = 2;

let skillsDB = indexedDB.open(databaseName, databaseVersion);

skillsDB.onsuccess = function (event) {
  console.log("onsuccess");
  let database = event.target.result;

  let userStoreName = "user";
  let userStoreOprationMod = "readwrite";
  let objeStore = [userStoreName];

  let transaction = database.transaction(objeStore, userStoreOprationMod);
  let useObjstore = transaction.objectStore(userStoreName);

  let dataEntry = { name: "Dark", age: 17 };

  let addData = useObjstore.add(dataEntry);

  addData.onsuccess = function (event) {
    console.log("Record Added Successfully");
  };

  addData.onerror = function (event) {
    console.log("error");
  };
};
