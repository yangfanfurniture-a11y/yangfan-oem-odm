'use strict';
const {items,cats,colors}=catalog;
const $=id=>document.getElementById(id),esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const icon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
const touch=()=>matchMedia('(max-width:975px)').matches;
const wechat=/MicroMessenger/i.test(navigator.userAgent);
const root=location.origin+location.pathname.replace(/index[.]html$/i,'');
const photo=(m,k)=>'images/'+m.code+'-'+colors[k][0]+(m.code==='YF-FC-001'?'.jpg':'.svg');
const sourcePhoto=m=>'originals/'+m.code+(['YF-FC-001','YF-SC-017'].includes(m.code)?'.jpg':'.svg');
// The SVG containers hold the unmodified JPEG bytes. Unwrap for saving and long presses.
async function jpeg(src){
 if(!src.endsWith('.svg'))return src;
 const response=await fetch(src);
 if(!response.ok)throw Error('Image unavailable');
 const match=(await response.text()).match(/"(data:image\/jpeg;base64,[A-Za-z0-9+\/=]+)"/);
 if(!match)throw Error('Invalid image');
 return match[1];
}
const currentSku=()=>current.code+'-'+colors[idx][0];
const link=()=>root+'?sku='+encodeURIComponent(currentSku());
const results=$('results');
const formatTitle=()=>current.cn+' · '+currentSku()+' | 扬钒钢制家具';
let current=items[0],idx=0,found=items,timer,lastFocus;
cats.forEach(c=>$('cat').add(new Option(c[2],c[0])));
colors.forEach((c,i)=>$('color').add(new Option(c[2]+' · '+c[1],i)));
function fitColorLabels(){
 const slim=matchMedia('(max-width:720px)').matches;
 colors.forEach((c,i)=>{$('color').options[i].text=slim?'颜色 · '+c[2]:c[2]+' · '+c[1]});
}
fitColorLabels();window.addEventListener('resize',fitColorLabels);
// Normalize previously shared links before selecting the current catalog entry.
const legacyOrder={"FC":["15A","15B","15C","16B","16D","17A","17B","17C","18C","18D","19A","19B","19C","20A","20B"],"SC":["16A","17D","18A","18B","23A","23B","23C","23D","24A","24B","25A","26A","26B","29C","30A","35B","36B"],"LK":["15D","16C","29A","29D","30B","30C","30D","31D","33A","33B","33C","33D","34A","34B","34C","34D","35A","36A"],"TC":["11A","11B","12A","12B","12C","12D"],"SR":["07A","07B","07C","07D","08A","08B","08C","08D","09A","09B","09C","09D"],"BC":["29B","31A","31B","31C"]};
function currentCode(value){
 const raw=String(value||'').trim().toUpperCase();
 return raw.replace(/^YF-([A-Z]{2})-P([0-9]{2}[A-D])(?=-|$)/,(full,cat,suffix)=>{
  const offset=(legacyOrder[cat]||[]).indexOf(suffix);
  return offset<0?full:'YF-'+cat+'-'+String(7+offset).padStart(3,'0');
 });
}
function selectCode(raw){
 const code=currentCode(raw),index=colors.findIndex(c=>code.endsWith('-'+c[0]));
 const hit=items.find(m=>m.code===(index<0?code:code.slice(0,-3)));
 if(hit){current=hit;if(index>=0)idx=index;$('color').value=idx}
 return hit;
}
function toast(t){
 clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;
 timer=setTimeout(()=>$('toast').hidden=true,2100)
}
function openView(textOnly,title,help){
 lastFocus=document.activeElement;$('caption').textContent=title;$('help').textContent=help;
 $('large').hidden=textOnly;$('save').hidden=textOnly||wechat;$('manual').hidden=!textOnly;
 $('pop').hidden=false;document.body.classList.add('locked');$('exit').focus({preventScroll:true})
}
function closeView(){
 ++previewId;
 $('pop').hidden=true;document.body.classList.remove('locked');
 if(lastFocus&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});
}
let previewId=0;
function big(src,file,title){
 const id=++previewId;
 $('large').src=src;$('large').alt=title;$('save').href=src;$('save').download=file;
 openView(false,title,touch()||wechat?'长按图片，选择保存到手机。':'可右键图片另存，或点击下载 JPG。');
 if(src.endsWith('.svg')){
  $('save').hidden=true;
  $('help').textContent='正在载入原尺寸图片…';
  jpeg(src).then(data=>{
   if(id!==previewId)return;
   $('large').src=data;$('save').href=data;$('save').hidden=wechat;
   $('help').textContent=touch()||wechat?'长按图片，选择保存到手机。':'可右键图片另存，或点击下载 JPG。';
  }).catch(()=>{
   if(id!==previewId)return;
   $('help').textContent='图片加载失败，请关闭后重试。';
  });
 }
}
async function copy(value,notice='已复制到剪贴板'){
 try {
  if(!navigator.clipboard)throw Error('clipboard');
  await navigator.clipboard.writeText(value);toast(notice);return;
 }catch(_){}
 const area=document.createElement('textarea');
 area.value=value;area.style.cssText='position:fixed;top:12px;left:0;width:1px;height:1px;opacity:0;font-size:16px';area.readOnly=true;
 document.body.appendChild(area);area.focus({preventScroll:true});area.select();area.setSelectionRange(0,value.length);
 let ok=false;try{ok=document.execCommand('copy')}catch(_){}
 area.remove();if(ok){toast(notice);return}
 $('text').value=value;openView(true,'复制内容','长按并选择“复制”，即可粘贴到微信。');
 $('text').focus();$('text').select()
}
function expand(flag){
 results.classList.toggle('expanded',flag);
 $('all').textContent=flag?'收起目录':'展开目录';
 $('all').setAttribute('aria-expanded',String(flag))
}
function selectActive(){
 const selected=results.querySelector('[data-key="'+current.code+'"]');
 if(!selected)return;
 results.querySelectorAll('.active').forEach(btn=>{btn.classList.remove('active');btn.setAttribute('aria-pressed','false')});
 selected.classList.add('active');selected.setAttribute('aria-pressed','true');
 const b=selected.getBoundingClientRect(),a=results.getBoundingClientRect();
 if(touch()&&!results.classList.contains('expanded')){
  if(b.left<a.left-1||b.right>a.right+1)results.scrollLeft+=b.left-a.left;
 }else if(b.top<a.top||b.bottom>a.bottom)results.scrollTop+=b.top-a.top;
}
function detail(){
 const x=current,v=colors[idx],sku=currentSku(),url=photo(x,idx),src=sourcePhoto(x),text=x.head+'\n'+x.desc;
 const section=cats.find(c=>c[0]===x.cat)[2];
 const fields=[['Dimensions · W × D × H',x.dim],['Steel Thickness (Customizable)',x.gauge],['Color (Customizable)',v[1]],['Door Type',x.door],['Lock Type (Customizable)',x.lock]];
 const spec=fields.map(([label,val],i)=>(i===0?'Dimensions (W × D × H)':label)+'  '+val.replace(/\n/g,' / ')).join('\n');
 const full=x.en+'\n'+sku+'\n\n'+text+'\n\nProduct Specifications\n'+spec;
 const chip=x=>colors.map((c,i)=>'<button class="chip '+(idx===i?'on':'')+'" data-color="'+i+'" aria-pressed="'+(idx===i)+'" aria-label="'+c[2]+' '+c[1]+'"><img alt="" src="'+photo(x,i)+'" decoding="async"><i style="background:'+c[3]+'"></i>'+c[2]+'</button>').join('');
 $('product').innerHTML=
 '<div class="pair"><div class="hero"><button class="figure" id="zoomIn" aria-label="查看配色大图"><img src="'+url+'" alt="'+esc(x.cn+v[2])+'" fetchpriority="high"><span>'+icon('zoom')+'</span></button>'+
 '<div class="chips" aria-label="选择颜色">'+chip(x)+'</div><div class="act">'+
 (wechat?'<button class="btn mainBtn" id="getPic">'+icon('download')+'保存'+v[2]+'图片</button>':'<a id="getPic" class="btn mainBtn" href="'+url+'" download="'+sku+'.jpg">'+icon('download')+'下载'+v[2]+' JPG</a>')+
 '<button class="btn" id="source">'+icon('photo')+(x.excerpt?'查看尺寸原文':'查看原图')+'</button></div></div>'+
 '<div class="intro"><div class="summary"><div class="tag"><span>'+section+'</span><span>'+sku+'</span></div><h2>'+esc(x.en)+'</h2><h3>'+esc(x.cn)+'</h3></div>'+
 '<div class="description"><p class="desc"><strong>'+esc(x.head)+'</strong>'+esc(x.desc)+'</p>'+
 '<div class="bar"><button class="btn" id="copyName">复制品名</button><button class="btn" id="copyDesc">复制说明</button><button class="btn" id="copyAll">'+icon('copy')+'复制整款</button></div></div></div></div>'+
 '<div class="spec"><div class="sectHead"><h3>Product Specifications</h3><button class="btn" id="copySpec">'+icon('copy')+'复制五项参数</button></div><dl>'+
 fields.map(([k,val])=>'<div><dt>'+k+'</dt><dd>'+esc(val)+'</dd></div>').join('')+
 '<div class="shareSlot"><dd><button class="btn share" id="shareLink">'+icon('link')+'复制本款链接</button></dd></div></dl></div>'+
 '<p class="foot">图片含调色及 AI 生成的配色预览。尺寸、结构、锁具和颜色以确认样品为准。customizable 表示可定制，Not applicable 表示不适用。</p>';
 const preview=()=>big(url,sku+'.jpg',x.cn+' · '+v[2]);
 $('zoomIn').onclick=preview;
 const download=$('getPic');
 if(wechat)download.onclick=preview;
 else if(url.endsWith('.svg')){
  download.onclick=e=>{e.preventDefault();preview()};
  jpeg(url).then(data=>{
   if(!download.isConnected)return;
   download.href=data;download.onclick=null
  }).catch(()=>{});
 }
 $('source').onclick=()=>big(src,x.code+'-Source.jpg',x.cn+(x.excerpt?' · 尺寸原文':' · 原图'));
 $('copyName').onclick=()=>copy(x.en);$('copyDesc').onclick=()=>copy(text);$('copyAll').onclick=()=>copy(full);$('copySpec').onclick=()=>copy(spec);
 $('shareLink').onclick=()=>copy(link(),'已复制本款链接，可粘贴到微信');
 document.querySelectorAll('[data-color]').forEach(btn=>btn.onclick=()=>changeColor(+btn.dataset.color));
 document.title=formatTitle();
 try{history.replaceState(null,'',link())}catch(_){}
}
function render(){
 const q=currentCode($('q').value.trim().replace(/^https?:.*[?&]sku=/i,'').split('&')[0]).toLowerCase(),cat=$('cat').value;
 found=items.filter(m=>(!cat||m.cat===cat)&&[m.en,m.cn,m.code,...colors.map(c=>m.code+'-'+c[0])].join(' ').toLowerCase().includes(q));
 $('count').textContent=found.length+' 款';$('all').hidden=found.length<=1;
 if(!found.length){
  results.innerHTML='';$('product').innerHTML='<div class="empty">没有匹配的产品，请更换关键词或类目。<button class="btn" id="again">清除筛选</button></div>';
  $('again').onclick=reset;return
 }
 if(!found.includes(current))current=found[0];
 detail();
 results.innerHTML=found.map(m=>'<button class="row" aria-pressed="false" data-key="'+m.code+'"><img loading="lazy" decoding="async" src="'+photo(m,idx)+'" alt=""><span><b>'+esc(m.cn)+'</b><small>'+m.code+'</small></span></button>').join('');
 selectActive()
}
function changeColor(value){
 idx=value;$('color').value=String(idx);render()
}
function reset(){
 $('cat').value=$('q').value='';current=items[0];idx=0;$('color').value='0';expand(false);render();results.scrollTop=results.scrollLeft=0;
}
results.addEventListener('click',ev=>{
 const button=ev.target.closest('button[data-key]');if(!button)return;
 const wasOpen=results.classList.contains('expanded');
 current=items.find(m=>m.code===button.dataset.key);expand(false);selectActive();detail();
 if(wasOpen)window.scrollTo(0,0)
});
$('q').oninput=()=>{selectCode($('q').value.replace(/^https?:.*[?&]sku=/i,'').split('&')[0]);render()};
$('cat').onchange=()=>{expand(false);render()};
$('color').onchange=()=>changeColor(+$('color').value);
$('all').onclick=()=>{expand(!results.classList.contains('expanded'));selectActive()};
$('clear').onclick=reset;
$('exit').onclick=closeView;$('pop').onclick=e=>{if(e.target===$('pop'))closeView()};
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('pop').hidden)closeView()});
if(wechat)$('excel').onclick=e=>{e.preventDefault();$('text').value=$('excel').href;openView(true,'下载 Excel 产品目录','请复制上面的链接，在手机浏览器打开即可下载。');$('text').select()};
selectCode(new URLSearchParams(location.search).get('sku'));render();
