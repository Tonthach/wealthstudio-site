/* Wealth Studio: ลดการคัดลอกข้อความและรูปภาพ (กันการกดคัดลอกทั่วไป ไม่ได้กันการแคปหน้าจอ) */
(function(){
  var FIELD='input,textarea,select,[contenteditable="true"],.ws-copy,a[href^="mailto:"]';
  var st=document.createElement('style');
  st.textContent='body{-webkit-user-select:none;user-select:none}'+
    'input,textarea,select,[contenteditable="true"],.ws-copy,.ws-copy *,a[href^="mailto:"]{-webkit-user-select:text;user-select:text}'+
    'img{-webkit-touch-callout:none;-webkit-user-drag:none}'+
    '#ws-cp{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:95;width:max-content;max-width:calc(100vw - 32px);background:#001539;color:#fff;border:1px solid #d4a55f;border-radius:12px;padding:12px 18px;font-size:15px;line-height:1.6;text-align:center;box-shadow:0 8px 30px rgba(0,21,57,.3);pointer-events:none}'+
    '@media print{#ws-cp{display:none}}';
  document.head.appendChild(st);
  function el(t){return t&&t.nodeType===3?t.parentElement:t}
  function field(t){t=el(t);return !!(t&&t.closest&&t.closest(FIELD))}
  function image(t){t=el(t);return !!(t&&t.closest&&t.closest('img,picture,svg,canvas'))}
  var timer;
  function toast(){
    var d=document.getElementById('ws-cp');
    if(!d){d=document.createElement('div');d.id='ws-cp';d.setAttribute('role','status');document.body.appendChild(d)}
    d.textContent='เนื้อหานี้สงวนลิขสิทธิ์ แชร์เป็นลิงก์หน้านี้ได้ครับ';
    clearTimeout(timer);timer=setTimeout(function(){d.remove()},2600);
  }
  function block(e){e.preventDefault();toast()}
  document.addEventListener('contextmenu',function(e){
    if(field(e.target))return;
    var t=el(e.target);
    if(!image(t)&&t&&t.closest&&t.closest('a[href]'))return; /* ลิงก์ข้อความยังเปิดแท็บใหม่ได้ */
    block(e)});
  document.addEventListener('dragstart',function(e){if(image(e.target))e.preventDefault()});
  ['copy','cut'].forEach(function(n){document.addEventListener(n,function(e){if(!field(e.target)&&!field(document.activeElement))block(e)})});
  document.addEventListener('keydown',function(e){
    if(!(e.ctrlKey||e.metaKey)||e.altKey||field(e.target))return;
    /* ใช้ e.code เพราะแป้นไทยให้ค่า e.key เป็นตัวอักษรไทย */
    if(e.code==='KeyS'||e.code==='KeyU'||e.code==='KeyC')block(e);
  });
})();
