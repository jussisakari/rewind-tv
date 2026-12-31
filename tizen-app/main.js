/* Kept in its own file: the TV's default Content Security Policy blocks inline scripts and styles. */
/* Address of the hosted page. YouTube needs a real web address, so the app opens it from there. */
var URL_ = 'https://rewind-tv-jussi.netlify.app/';
['MediaPlayPause','MediaPlay','MediaPause','MediaFastForward','MediaRewind','ChannelUp','ChannelDown'].forEach(function(k){
  try{ tizen.tvinputdevice.registerKey(k); }catch(e){}
});
location.replace(URL_);
