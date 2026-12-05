/* Chaturanga — Firebase Cloud Messaging background service worker.
   v28.57. NOT part of the app bundle: this file is registered by
   Firebase Messaging itself (firebase-messaging-sw.js is the default
   name it looks for at the site root) and only handles notifications
   that arrive while the app is closed/backgrounded.
   Same project as the app: chaturanga-e90de (messagingSenderId
   819876383529). No VAPID key and no server key live here — the VAPID
   key is only ever used by the client when it calls getToken().
   Push files at push time: index.html, sw.js, README.md, manifest.json
   AND this file (firebase-messaging-sw.js). */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyB2A585KIUqbBT8T3bNXsgVNKLxPin4_jQ",
  authDomain: "chaturanga-e90de.firebaseapp.com",
  projectId: "chaturanga-e90de",
  messagingSenderId: "819876383529",
  appId: "1:819876383529:web:811ee9bc954d96decc8538"
});

var messaging = firebase.messaging();

// Background message → system notification. Payload (from functions/):
//   notification: { title, body }, data: { type, url, from }
messaging.onBackgroundMessage(function(payload) {
  var n = (payload && payload.notification) || {};
  var d = (payload && payload.data) || {};
  var type = d.type || "puzzle";
  var title = n.title || "Chaturanga";
  var body = n.body || "";
  var url = d.url || "./index.html";
  var options = {
    body: body,
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: type,
    data: { url: url, type: type },
    renotify: true
  };
  if (d.image) options.image = d.image;
  if (type === "challenge") {
    options.actions = [
      { action: "accept", title: "Accept" },
      { action: "decline", title: "Decline" }
    ];
  }
  return self.registration.showNotification(title, options);
});

// Tap the notification (or Accept) → open the app at the right screen.
self.addEventListener("notificationclick", function(event) {
  event.notification.close();
  var data = (event.notification && event.notification.data) || {};
  var url = data.url || "./index.html";
  if (event.action === "decline") return; // challenge declined — nothing to open
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf("chaturanga") !== -1 && "focus" in list[i]) {
          return list[i].focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});
