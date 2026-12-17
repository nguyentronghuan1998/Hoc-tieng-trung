/* Phần "vui nhộn" dùng chung: lời chào + linh vật, biểu tượng cho từng bài, thanh điều hướng
   dưới cùng trên điện thoại, pháo giấy khi làm đúng, rung nhẹ khi sai.
   Chỉ đọc và trang trí trang đã vẽ, không đụng vào dữ liệu học hay tiến độ. */
(function(){
  var app=document.getElementById('app');if(!app)return;
  var EN=document.body.classList.contains('app-en');
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Biểu tượng theo tên bài (khớp từ khóa trong tiêu đề) */
  var ICONS=[['việc nhà','🧹'],['hoa quả','🍉'],['cơ thể','🖐️'],['động vật','🐯'],['phương tiện','🚲'],['thể thao','⚽'],['nghề','👷'],['sở thích','🎸'],['trong nhà','🛋️'],
    ['lớp học','✏️'],['trường','🏫'],['sức khỏe','💊'],['khám bệnh','🩺'],['quần áo','👗'],['mùa','🍂'],['điện thoại','📱'],['thành phố','🏙️'],['nấu','🍳'],['lễ','🎉'],
    ['ngoại hình','🧑'],['ngân hàng','🏦'],['đi chơi','🎬'],['sự cố','🚨'],['siêu thị','🛒'],['ý kiến','💬'],['chào','👋'],['làm quen','🤝'],['số','🔢'],['gia đình','👨‍👩‍👧'],['thời gian','⏰'],['ăn uống','🍜'],['đồ ăn','🍔'],['mua sắm','🛍️'],
    ['nơi chốn','🗺️'],['hỏi đường','🧭'],['học tập','📚'],['thời tiết','🌤️'],['màu','🎨'],['nhà hàng','🍽️'],['nhà','🏠'],['hoạt động','🏃'],
    ['du lịch','✈️'],['công việc','💼'],['cảm xúc','😊']];
  var FALL=['🌟','🎯','🍀','🎈','🧩','🚀'];
  function icon(t,i){t=(t||'').toLowerCase();for(var k=0;k<ICONS.length;k++)if(t.indexOf(ICONS[k][0])>=0)return ICONS[k][1];return FALL[i%FALL.length]}

  var TIPS=EN?['Mỗi ngày 5 phút là đủ để tiến bộ đấy!','Nói to lên nhé, sai cũng không sao.','Nghe nhiều lần giúp tai quen giọng Mỹ.','Ôn thẻ đúng hẹn để nhớ lâu hơn.']
    :['Mỗi ngày 5 phút là đủ để tiến bộ đấy!','Viết theo đúng thứ tự nét giúp nhớ chữ lâu hơn.','Đọc to theo thanh điệu nhé, sai cũng không sao.','Ôn thẻ đúng hẹn để nhớ lâu hơn.'];
  function greet(){var h=new Date().getHours();return h<11?'Chào buổi sáng! ☀️':h<14?'Chào buổi trưa! 🌞':h<18?'Chào buổi chiều! 🌈':'Chào buổi tối! 🌙'}

  function decorate(){
    var hero=app.querySelector('.hero');
    if(hero&&!app.querySelector('.hi')){
      var d=document.createElement('div');d.className='hi';
      d.innerHTML='<span class="m" aria-hidden="true">'+(EN?'🦉':'🐼')+'</span><div class="bb"><b>'+greet()+'</b>'+TIPS[new Date().getDate()%TIPS.length]+'</div>';
      hero.parentNode.insertBefore(d,hero);
    }
    var ls=app.querySelectorAll('.les[data-go]');
    for(var i=0;i<ls.length;i++){var b=ls[i];if(b.querySelector('.ico'))continue;var tt=b.querySelector('.tt');
      var s=document.createElement('span');s.className='ico';s.setAttribute('aria-hidden','true');s.textContent=icon(tt&&tt.textContent,i);b.appendChild(s)}
  }

  /* Pháo giấy */
  var last=0,COLORS=['#ff5a4e','#ffb020','#12b886','#3b82f6','#8b5cf6','#f0568c'];
  function confetti(){
    var now=Date.now();if(calm||now-last<900)return;last=now;
    var W=innerWidth,H=innerHeight;
    for(var i=0;i<36;i++){var p=document.createElement('i');p.className='cf';p.style.background=COLORS[i%COLORS.length];
      document.body.appendChild(p);
      var x0=W/2+(Math.random()-.5)*60,y0=H*.55,x1=x0+(Math.random()-.5)*W*.9,y1=y0-H*(.3+Math.random()*.4),r=Math.random()*720-360;
      var a=p.animate([{transform:'translate('+x0+'px,'+y0+'px) rotate(0)',opacity:1},{transform:'translate('+x1+'px,'+y1+'px) rotate('+r/2+'deg)',opacity:1,offset:.5},{transform:'translate('+(x1+(Math.random()-.5)*80)+'px,'+(H+40)+'px) rotate('+r+'deg)',opacity:.8}],{duration:1300+Math.random()*700,easing:'cubic-bezier(.2,.6,.4,1)'});
      a.onfinish=(function(el){return function(){el.remove()}})(p)}
    try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
  }
  window.funConfetti=confetti;
  function shake(el){if(calm||!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}

  new MutationObserver(function(ms){
    var deco=false;
    for(var i=0;i<ms.length;i++){var m=ms[i],t=m.target;
      if(m.type==='childList'){
        if(t.id==='fb'){ if(t.querySelector('.ok-t'))confetti(); else if(t.querySelector('.bad-t'))shake(t) }
        for(var k=0;k<m.addedNodes.length;k++){var n=m.addedNodes[k];if(n.nodeType!==1)continue;
          if(n.matches('.verdict.good')||n.querySelector('.verdict.good'))confetti();
          deco=true}
      }
    }
    if(deco)decorate();
  }).observe(app,{childList:true,subtree:true});
  decorate();

  /* Thanh điều hướng dưới cùng */
  var items=[['','🏠','Trang chính'],['on-tap','🔁','Ôn tập']];
  if(!EN)items.push(['tao-bai','📷','Tạo bài']);
  var nav=document.createElement('nav');nav.className='bnav';nav.setAttribute('aria-label','Điều hướng');
  nav.innerHTML=items.map(function(x){return '<a href="#'+x[0]+'" data-h="'+x[0]+'"><span aria-hidden="true">'+x[1]+'</span>'+x[2]+'</a>'}).join('')+
    (EN?'<a href="./"><span aria-hidden="true">🀄</span>Tiếng Trung</a>':'<a href="en.html"><span aria-hidden="true">🔤</span>Tiếng Anh</a>');
  document.body.appendChild(nav);document.body.classList.add('has-bnav');
  function mark(){var h=location.hash.slice(1);document.body.classList.toggle('in-lesson',h.indexOf('bai-')===0);var as=nav.querySelectorAll('[data-h]');
    for(var i=0;i<as.length;i++){var on=as[i].dataset.h===h;as[i].classList.toggle('on',on);if(on)as[i].setAttribute('aria-current','page');else as[i].removeAttribute('aria-current')}}
  function badge(){var st=document.querySelectorAll('#stats span b'),rv=nav.querySelector('[data-h="on-tap"]');if(!rv)return;
    var n=st[2]?parseInt(st[2].textContent,10)||0:0,i=rv.querySelector('i');
    if(n>0){if(!i){i=document.createElement('i');rv.appendChild(i)}i.textContent=n>99?'99+':n}else if(i)i.remove()}
  addEventListener('hashchange',mark);mark();
  var stats=document.getElementById('stats');if(stats)new MutationObserver(badge).observe(stats,{childList:true,subtree:true});badge();
})();
