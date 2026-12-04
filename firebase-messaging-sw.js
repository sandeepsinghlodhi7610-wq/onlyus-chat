importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyD0xNq8t84iDIj1mF7fQVGWyd2UJt15DUI",
  authDomain: "onlyus-31f2c.firebaseapp.com",
  projectId: "onlyus-31f2c",
  messagingSenderId: "519898387837",
  appId: "1:519898387837:web:7992e35a09694cfa836814"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(
    payload.notification?.title || "OnlyUs ❤️",
    {
      body: payload.notification?.body || "You have a new message",
      icon: "/favicon.ico"
    }
  );
});
