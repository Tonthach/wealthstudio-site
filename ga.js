/* Wealth Studio: สถิติเว็บ (GA4) โหลดเฉพาะเมื่อผู้เข้าชมยอมรับ */
(function(){
  var ID='G-DCSPKPES4Z',KEY='ws-stat-consent',on=false;
  var host=location.hostname.replace(/^www\./,'');
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function gtag(){window.dataLayer.push(arguments)}
  function start(){
    if(on||host!=='wealthstudio.in.th')return;on=true;
    window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:31536000});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  function stop(){
    window['ga-disable-'+ID]=true;on=false;
    document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();
      if(n.indexOf('_ga')===0)['',';domain=.'+host,';domain='+host].forEach(function(d){document.cookie=n+'=;path=/;max-age=0'+d})});
  }
  /* ส่งเฉพาะชื่อเหตุการณ์ ไม่ส่งข้อมูลที่กรอก */
  window.wsTrack=function(name){if(on)gtag('event',name)};
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="line.me"]');if(a)window.wsTrack('line_click');
    var b=e.target.closest&&e.target.closest('a[href="/booking.html"]');if(b)window.wsTrack('booking_click')},true);
  function banner(){
    if(document.getElementById('ws-ck'))return;
    var d=document.createElement('div');d.id='ws-ck';d.setAttribute('role','region');d.setAttribute('aria-label','การใช้คุกกี้สถิติ');
    d.innerHTML='<style>#ws-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:90;max-width:560px;margin:0 auto;background:#fff;color:#001539;border:1px solid #c9d5e6;border-radius:14px;box-shadow:0 8px 30px rgba(0,21,57,.22);padding:16px 18px;font-family:inherit;font-size:15px;line-height:1.6}#ws-ck p{margin:0 0 12px;color:#001539}#ws-ck a{color:#1f5593;text-decoration:underline}#ws-ck div{display:flex;gap:10px}#ws-ck button{flex:1;min-height:44px;border-radius:10px;font:inherit;font-weight:600;cursor:pointer;background:#fff;color:#001539;border:1.5px solid #001539}#ws-ck button:focus-visible{outline:3px solid #2863aa;outline-offset:2px}@media print{#ws-ck{display:none}}</style><p>ขอใช้คุกกี้เก็บสถิติการเข้าชม เพื่อดูว่าหน้าไหนมีประโยชน์และปรับเว็บให้ดีขึ้น ไม่ใช้เพื่อยิงโฆษณา <a href="/privacy.html#cookies">อ่านรายละเอียด</a></p><div><button type="button" data-v="no">ไม่ยอมรับ</button><button type="button" data-v="yes">ยอมรับ</button></div>';
    d.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;set(v);d.remove();if(v==='yes')start();else stop()});
    document.body.appendChild(d);
  }
  window.wsCookie=banner;
  function init(){var v=get();if(v==='yes')start();else if(v!=='no')banner();
    var b=document.getElementById('ck-change');if(b)b.addEventListener('click',banner)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
