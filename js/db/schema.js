let db;

const req = indexedDB.open("mitraberka_db", 1);

req.onupgradeneeded = e => {
  db = e.target.result;
  db.createObjectStore("users", { keyPath: "user_id" });
};

req.onsuccess = e => db = e.target.result;
