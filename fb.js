// Firebase for the Adios pages. Uses the site's Firebase project reembir-5 (public web keys, safe to publish).
// The security rules for ad_users / ad_codes / ad_invites live in the one rules file of that project:
// firestore.rules in the repo rb077858/5.
const V = '12.3.0';
const CDN = `https://www.gstatic.com/firebasejs/${V}`;
export const ADMIN_EMAIL = 'rb077858@gmail.com';
const CONFIG = {
  apiKey: "AIzaSyCaqiOMadsIdkNQ4tLuYrqaOquB7kLuE1E",
  authDomain: "reembir-5.firebaseapp.com",
  projectId: "reembir-5",
  storageBucket: "reembir-5.firebasestorage.app",
  messagingSenderId: "179608649554",
  appId: "1:179608649554:web:e4a337033b005c4d6d448b"
};
export async function configured() { return true; }

// `name` keeps a separate sign-in per page (the app's sign-in never mixes with the admin's).
const apps = {};
export async function firebase(name = '') {
  return apps[name] ||= (async () => {
    const [appM, authM, fsM] = await Promise.all([
      import(`${CDN}/firebase-app.js`), import(`${CDN}/firebase-auth.js`), import(`${CDN}/firebase-firestore.js`),
    ]);
    const existing = appM.getApps().find(a => a.name === (name || '[DEFAULT]'));
    const app = existing || (name ? appM.initializeApp(CONFIG, name) : appM.initializeApp(CONFIG));
    return { app, auth: authM.getAuth(app), db: fsM.getFirestore(app), A: authM, F: fsM };
  })();
}
