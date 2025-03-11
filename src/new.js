import Pusher from "pusher-js";
const pusher = new Pusher("'7678393602fcc00cef7b", {
    cluster: "ap2",
    encrypted: true
});

var channel = pusher.subscribe('thread-chat-1');
channel.bind('my-event', function(data) {
  alert(JSON.stringify(data));
});