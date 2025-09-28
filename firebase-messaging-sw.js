importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-messaging.js');

firebase.initializeApp({
    apiKey: "AIzaSyCPjASg6G_-brW4kAHKoclDO3mhaz6QIxI",
    authDomain: "morning-parcel.firebaseapp.com",
    projectId: "morning-parcel",
    storageBucket: "morning-parcel.firebasestorage.app",
    messagingSenderId: "1034537653789",
    appId: "1:1034537653789:web:7a752911c64140d877d8f4",
    measurementId: "G-E36726839T"
});

const messaging = firebase.messaging();
messaging.setBackgroundMessageHandler(function (payload) {
    return self.registration.showNotification(payload.data.title, {
        body: payload.data.body ? payload.data.body : '',
        icon: payload.data.icon ? payload.data.icon : ''
    });
});