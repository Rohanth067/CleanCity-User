const firebaseConfig = {
  apiKey: "AIzaSyAfE-T9zKsf3owyeZDG7UrCKEG5Wvp4Brk",
  authDomain: "cleancity-53dbb.firebaseapp.com",
  projectId: "cleancity-53dbb",
  storageBucket: "cleancity-53dbb.firebasestorage.app",
  messagingSenderId: "41749611508",
  appId: "1:41749611508:web:49624be61b2d8f501d6fa1"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();