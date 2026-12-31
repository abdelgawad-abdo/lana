/* ورقة نهار/ليل حسب ساعة الجهاز */
(function(){
  var D='day',N='night';
  function want(){
    try{var f=localStorage.getItem('mb-paper');if(f==='day'||f==='night')return f;}catch(e){}
    var h=new Date().getHours();
    return (h>=7&&h<19)?D:N;
  }
  function apply(){
    var w=want();
    var d0=document.getElementById('dayss'); if(d0) d0.disabled=(w!==D);
    if(document.documentElement.getAttribute('data-paper')!==w){
      document.documentElement.setAttribute('data-paper',w);
      document.documentElement.style.colorScheme=(w===N?'dark':'light');
      var d=document.getElementById('dayss'); if(d) d.disabled=(w!==D);
    }
  }
  apply();
  setInterval(apply,60000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)apply();});
  window.mbPaper={set:function(v){try{localStorage.setItem('mb-paper',v);}catch(e){}apply();},clear:function(){try{localStorage.removeItem('mb-paper');}catch(e){}apply();},now:want};
})();
