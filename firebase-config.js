/**
 * Firebase 專案設定 (pop-music-on-air-tw)
 * 供學生學習單 (index.html) 與教師管理後台 (dashboard.html) 共用
 */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAAWNfra741NiUqQl9tRO2hGdBahaH8C70",
  authDomain: "pop-music-on-air-tw.firebaseapp.com",
  projectId: "pop-music-on-air-tw",
  storageBucket: "pop-music-on-air-tw.firebasestorage.app",
  messagingSenderId: "120119669968",
  appId: "1:120119669968:web:d49c709a7a9973087a1ad5"
};

if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(FIREBASE_CONFIG);
  }
  window.firestoreDb = firebase.firestore();
  if (typeof firebase.auth === 'function') {
    window.firebaseAuth = firebase.auth();
  }
}
