/*
  Copy this file to firebase-config.js after creating your Firebase project
  and registering a Web app in Firebase Console.

  Replace every placeholder with the exact values from Firebase Console.
  Firebase web config is not a server credential; never put service-account
  private keys or Admin SDK credentials in browser code.
*/
export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_WEB_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_WEB_APP_ID"
};
