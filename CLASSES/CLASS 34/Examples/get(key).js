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

  let getData = useObjstore.get(4);

  getData.onsuccess = function (event) {
    console.log(event.target.result);
  };

  let getAll = useObjstore.getAll();

  getAll.onsuccess = function (event) {
    console.log(event.target.result);
  };

  let range = IDBKeyRange.upperBound(10);

  let getAllRange = useObjstore.getAll(range, 2);

  getAllRange.onsuccess = function (event) {
    console.log(event.target.result);
  };
};
