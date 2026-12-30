
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAnalytics } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyB1RdPmO2HoRtcbH70-ofsLAT-hon4KUCY",
  authDomain: "pingco-236ff.firebaseapp.com",
  projectId: "pingco-236ff",
  storageBucket: "pingco-236ff.firebasestorage.app",
  messagingSenderId: "141311675359",
  appId: "1:141311675359:web:1029a983019ec5807e126a",
  measurementId: "G-EEXEX685WL"
};

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);

// Initialize Analytics only when supported
export const analytics =
  typeof window !== "undefined"
    ? getAnalytics(firebaseApp)
    : null;
