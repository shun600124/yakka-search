(function(){
 // 営業状況（日本時間）。開店時間は表と同じ値を使う
 var H={0:[],1:[[9,0,13,0],[14,0,18,30]],2:[[9,0,13,0],[14,0,18,30]],3:[[9,0,13,0],[14,0,18,30]],4:[[9,0,13,0]],5:[[9,0,13,0],[14,0,18,30]],6:[[9,0,13,0]]};
 var now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Tokyo'}));
 var d=now.getDay(),m=now.getHours()*60+now.getMinutes(),open=false,next='';
 (H[d]||[]).forEach(function(r){var a=r[0]*60+r[1],b=r[2]*60+r[3];if(m>=a&&m<b){open=true;next='受付は '+r[2]+':'+('0'+r[3]).slice(-2)+' まで'}});
 var st=document.getElementById('status');
 if(st){st.className='status '+(open?'open':'closed');st.querySelector('b').textContent=open?'ただいま営業中（'+next+'）':'ただいま営業時間外';}
 var cols=document.querySelectorAll('.sch [data-d]');cols.forEach(function(c){if(+c.dataset.d===d)c.classList.add('today')});
 // 処方箋事前送信（デモ：送信は行いません）
 var f=document.getElementById('rx');
 if(f){f.addEventListener('submit',function(e){e.preventDefault();var bad=false;
  f.querySelectorAll('[required]').forEach(function(i){var er=i.parentNode.querySelector('.err');var v=i.value.trim();var msg='';if(!v)msg='入力してください';else if(i.type==='tel'&&!/^[0-9０-９\-]{9,13}$/.test(v))msg='電話番号の形式をご確認ください';er.textContent=msg;if(msg)bad=true});
  if(bad)return;document.getElementById('rxok').style.display='block';document.getElementById('rxok').focus();f.reset();});}
})();
