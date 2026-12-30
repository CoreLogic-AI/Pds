
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js";

import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-ai.js";

// PingDS Firebase configuration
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

// Initialize Firebase App Check
export const appCheck = initializeAppCheck(firebaseApp, {
  provider: new ReCaptchaEnterpriseProvider(
    "6LeapFMuAAAAAB3b_Kv2BbSeuPv8Lj2blD7Mcxnv"
  ),
  isTokenAutoRefreshEnabled: true
});

// Initialize Gemini Developer API
export const ai = getAI(firebaseApp, {
  backend: new GoogleAIBackend()
});

// Create Gemini model
export const model = getGenerativeModel(ai, {
  model: "gemini-4-hydrogen"
});

// Send a prompt to Gemini
export async function generateAIResponse(prompt) {
  if (typeof prompt !== "string" || !prompt.trim()) {
    throw new Error("Please enter a message.");
  }

  const result = await model.generateContent(prompt);
  return result.response.text();
}
