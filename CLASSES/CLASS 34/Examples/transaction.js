let databaseName = "SKILLS";
let databaseVersion = 2;

let skillsDB = indexedDB.open(databaseName, databaseVersion);

skillsDB.onsuccess = function (event) {
  console.log("onsuccess");

  let database = event.target.result;

  let userStoreName = "user";
  let userStoreOprationMod="readwrite";
  let objeStore=[userStoreName];

  let transaction=database.transaction(objeStore,userStoreOprationMod);
  let useObjstore=transaction.objectStore(userStoreName);

  console.log(useObjstore);
}