self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(clients.matchAll({type:"window", includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){
      if(list[i].url.indexOf("shoghly")>-1){ if(list[i].navigate) list[i].navigate(url); return list[i].focus(); }
    }
    return clients.openWindow(url);
  }));
});
