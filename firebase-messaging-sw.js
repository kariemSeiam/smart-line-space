importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.3.2/firebase-messaging.js');

firebase.initializeApp({
    apiKey: "AIzaSyB1UBbVjUm38iamQPvsjjBybkSu_mkdSZM",
    authDomain: "chat-app-a22fe.firebaseapp.com",
    projectId: "chat-app-a22fe",
    storageBucket: "chat-app-a22fe.firebasestorage.app",
    messagingSenderId: "284581952677",
    appId: "1:284581952677:web:5c64b2062ae51ebcb6a14c",
    measurementId: "G-5QLTZQTT2Z"
});

const messaging = firebase.messaging();
messaging.setBackgroundMessageHandler(function (payload) {
    return self.registration.showNotification(payload.data.title, {
        body: payload.data.body ? payload.data.body : '',
        icon: payload.data.icon ? payload.data.icon : ''
    });
});