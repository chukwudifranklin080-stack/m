(function(){var t=Date.now(),p=document.getElementById("pre");
function done(){setTimeout(function(){p.classList.add("done")},Math.max(0,900-(Date.now()-t)))}
if(document.readyState==="complete")done();else addEventListener("load",done);
setTimeout(done,4000);
var hide;window.showPreloader=function(){clearTimeout(hide);p.style.animation="none";p.classList.remove("done");hide=setTimeout(function(){p.classList.add("done")},600)}})();
