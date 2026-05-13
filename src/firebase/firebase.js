import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

export const firebaseConfig = {
  projectId: "ruzgarinblogu-5851d",
  databaseURL: "https://ruzgarinblogu-5851d-default-rtdb.firebaseio.com/",
  storageBucket: "ruzgarinblogu-5851d.firebasestorage.app",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const database = getDatabase(firebaseApp);
export const storage = getStorage(firebaseApp);
