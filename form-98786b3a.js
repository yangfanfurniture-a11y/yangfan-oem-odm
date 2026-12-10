
const {models,colors,groups,catalogue}={"models":[{"series":"PC1884","name":["外拉手目字压型柜","Panelled cabinet with external handles"],"colors":["White","Black","Blue"]},{"series":"NC1754","name":["双门中镂空窄柜","Narrow cabinet with open centre"],"colors":["White","Black","Blue"]},{"series":"MC1884","name":["小号扣手高文件柜","Tall filing cabinet with recessed handles"],"colors":["Black"]}],"colors":{"White":["白色","White"],"Black":["黑色","Black"],"Blue":["蓝色","Blue"]},"groups":[{"key":"size","label":["尺寸","Dimensions"],"fields":[["width","目标宽度","New width","如 900","e.g. 900","number"],["depth","目标深度","New depth","如 450","e.g. 450","number"],["height","目标高度","New height","如 1800","e.g. 1800","number"],["unit","尺寸单位","Unit","","",[["毫米","mm"],["英寸","in"]]]]},{"key":"finish","label":["颜色与表面工艺","Colour & finish"],"fields":[["colour","目标颜色或 RAL 色号","New colour or RAL code","如：柜体 RAL 7035，柜门 RAL 5015","e.g. body RAL 7035, doors RAL 5015"],["texture","目标表面质感","New finish","","",[["哑光","Matte"],["细纹","Fine texture"],["亮光","Gloss"],["其它","Other"]]],["textureOther","其它表面质感","Other finish","填写质感或工艺","Describe the texture or finish","text","texture"]]},{"key":"hardware","label":["配件与内部布局","Hardware & interior"],"fields":[["fittings","锁具、拉手或脚轮","Locks, handles or casters","如：将钥匙锁改为密码锁","e.g. replace keyed locks with combination locks"],["layout","层板、抽屉或挂杆","Shelves, drawers or rails","如：增设一块可调层板","e.g. add one adjustable shelf"]]},{"key":"material","label":["材质与性能","Material & performance"],"fields":[["steel","目标基材","New material","","",[["冷轧钢","Cold-rolled steel"],["不锈钢","Stainless steel"],["镀锌板","Galvanized steel"],["其它","Other"]]],["steelOther","其它基材","Other material","填写材质或牌号","Enter material or grade","text","steel"],["performance","承重或防锈要求","Load or corrosion requirements","如：每层承重 50 kg","e.g. 50 kg per shelf"]]},{"key":"brand","label":["Logo 与包装","Logo & packaging"],"fields":[["position","Logo 位置","Logo placement","","",[["无需 Logo","No logo"],["柜门正面","Front door"],["柜体侧面","Side panel"],["其它","Other"]]],["positionOther","其它位置","Other placement","注明具体位置","Specify the placement","text","position"],["branding","标识工艺","Branding method","","",[["无需标识","No branding"],["丝网印刷","Screen printing"],["激光雕刻","Laser engraving"],["金属铭牌","Metal nameplate"],["滴塑贴标","Dome sticker"],["其它","Other"]]],["brandingOther","其它标识工艺","Other branding method","说明工艺要求","Specify the method","text","branding"],["packing","包装方式","Packing method","","",[["拆装平板包装","Flat pack"],["整装包装","Fully assembled"],["其它","Other"]]],["packingOther","其它包装方式","Other packing method","说明包装要求","Specify the packing","text","packing"]]}],"catalogue":[{"key":"display-rack","name":["商用展示架（货架式）","Commercial Display Rack (Shelving Type)"],"sizes":["1000 × 300 × 2000"]},{"key":"workshop-rack","name":["车间储物架","Workshop Storage Rack"],"sizes":["1200 × 600 × 1800"]},{"key":"bolt-shelf","name":["螺栓组装货架","Bolt-Assembled Shelf"],"sizes":["1200 × 400 × 1800"]},{"key":"hardware-shelf","name":["五金配套货架","Hardware Accessory Shelving"],"sizes":["900 × 450 × 1800"]},{"key":"shutter-cabinet","name":["卷帘门密集柜","Roller Shutter Door Compact Cabinet"],"sizes":["800 × 400 × 1800"]},{"key":"vertical-file","name":["4 抽屉立式文件柜","4-Drawer Vertical Filing Cabinet"],"sizes":["460 × 620 × 1320","470 × 620 × 1320"]},{"key":"mobile-cabinet","name":["3 抽屉移动式矮柜","3-Drawer Mobile Low Cabinet"],"sizes":["390 × 500 × 600","400 × 500 × 600"]},{"key":"office-wardrobe","name":["钢制衣柜（办公室用）","Steel Wardrobe (For Office Use)"],"sizes":["800 × 400 × 1800"]}]};
const photos={"display-rack": "display-rack.webp", "workshop-rack": "workshop-rack.webp", "bolt-shelf": "bolt-shelf.webp", "hardware-shelf": "hardware-shelf.webp", "shutter-cabinet": "shutter-cabinet.webp", "vertical-file": "vertical-file.webp", "mobile-cabinet": "mobile-cabinet.webp", "office-wardrobe": "office-wardrobe.webp"};
const f=document.querySelector('#quote'),e=f.elements,lang=document.querySelector('#lang'),statusEl=document.querySelector('#status'),send=f.querySelector('.send');
const detailMode=document.documentElement.dataset.detail;
let kind='standard',en=Boolean(detailMode),previous='',requestId=crypto.randomUUID();
const tr=(z,a)=>en?a:z;
const get=(id)=>document.getElementById(id);
function make(tag,cls=''){const el=document.createElement(tag);if(cls)el.className=cls;return el}
function translate(el,z,a){el.dataset.zh=z;el.dataset.en=a;el.textContent=tr(z,a)}
function opt(parent,value,z,a){const el=new Option(z,value);translate(el,z,a);parent.add(el)}
for(const el of document.querySelectorAll('[data-en]')){el.dataset.zh=el.textContent;if(en)el.textContent=el.dataset.en}
if(en)for(const field of f.querySelectorAll('[data-ep]'))field.placeholder=field.dataset.ep;
opt(e.sku,'','请选择标准产品','Select a standard product');
for(const item of catalogue){
 opt(e.sku,item.key,...item.name);
 addCard(item,get('allGallery'));
 if(catalogue.indexOf(item)<3)addCard(item,get('gallery'));
}
function addCard(item,container){
 const card=make('button','product-card');card.type='button';card.dataset.key=item.key;card.setAttribute('aria-pressed','false');
 const img=make('img');img.src=photos[item.key];img.alt='';img.width=320;img.height=268;
 const name=make('strong');translate(name,...item.name);
 const dimensions=make('small');dimensions.textContent=item.sizes.map(s=>s+' mm').join(' / ');
 card.append(img,name,dimensions);container.append(card);
 card.onclick=()=>{if(e.sku.value!==item.key){e.sku.value=item.key;e.sku.dispatchEvent(new Event('change',{bubbles:true}))}if(get('catalogueDialog').open && e.sku.value===item.key)get('catalogueDialog').close()};
}
const more=make('button','more-card');more.type='button';more.setAttribute('aria-haspopup','dialog');translate(more,'更多产品','More products');more.onclick=()=>get('catalogueDialog').showModal();get('gallery').append(more);
get('closeGallery').onclick=()=>get('catalogueDialog').close();
function syncPhoto(){
 const item=catalogue.find(p=>p.key===e.sku.value);
 const needsSize=Boolean(item&&item.sizes.length>1);
 if(e.baseSize.dataset.model!==e.sku.value){
  e.baseSize.replaceChildren();opt(e.baseSize,'','请选择原款尺寸','Select the original size');
  for(const s of item?.sizes||[])opt(e.baseSize,s,s+' mm',s+' mm');
  e.baseSize.dataset.model=e.sku.value;
 }
 get('sizeRow').hidden=!needsSize;e.baseSize.disabled=!needsSize;e.baseSize.required=needsSize;
 for(const card of document.querySelectorAll('.product-card'))card.setAttribute('aria-pressed',String(card.dataset.key===e.sku.value));
 return item;
}
for(const model of models)for(const color of model.colors){const sku=model.series+'-'+color;opt(e.sku,sku,sku+' · '+model.name[0]+' · '+colors[color][0],sku+' · '+model.name[1]+' · '+color)}
opt(e.sku,'other','其它目录标准品','Other catalogue product');
for(const group of groups){
 const label=make('label','chip'),tick=make('input'),title=make('span');
 tick.type='checkbox';tick.name='change';tick.value=group.key;tick.setAttribute('aria-controls','p-'+group.key);translate(title,...group.label);label.append(tick,title);const row=make('div','change-row');row.append(label);get('toggles').append(row);
 const section=make('div','panel');section.id='p-'+group.key;const grid=make('div','grid');section.append(grid);
 for(const [key,z,a,p,ep,type='text',depends] of group.fields){
  const field=make('label','field'),labelText=make('span');translate(labelText,z,a);field.append(labelText);
  let control;if(Array.isArray(type)){control=make('select');if(group.key==='brand')opt(control,'','请选择','Please select');else if(key!=='unit')opt(control,'','沿用原款','Keep original');for(const [zh,eng] of type)opt(control,eng,zh,eng);const box=make('span','selectbox');box.append(control);field.append(box)}else{control=make('input');control.type=type;control.maxLength=1500;if(type==='number'){control.min='0.001';control.step='any'}control.dataset.ph=p;control.dataset.ep=ep;control.placeholder=tr(p,ep);field.append(control)}
  control.name=key;if(depends){field.dataset.depends=depends;control.required=true}grid.append(field)
 }
 row.append(section)
}
function ready(){return e.sku.value!==''&&(e.sku.value!=='other'||e.reference.value.trim()!=='')}
function refresh(){
 const customMode=kind==='custom';
 const summaryPanel=document.querySelector('aside.summary');
 const heading=document.querySelector('h1');
 if(!detailMode)heading.textContent=kind==='project'?'Full Project Customization':tr(heading.dataset.zh,heading.dataset.en);
 document.title=heading.textContent+' · Yangfan';
 if(summaryPanel.parentNode!==f)f.insertBefore(summaryPanel,send);
 summaryPanel.hidden=kind==='quick'||kind==='project';
 for(const [mode,id] of [['standard','stockBranch'],['custom','customBranch'],['quick','quickBranch'],['project','projectBranch']]){
  const branch=get(id);branch.hidden=mode!==kind;branch.disabled=branch.hidden;
 }
 if(kind==='quick'||kind==='project')return;
 get('summaryProduct').textContent=customMode?tr('产品类别','Product category'):tr('基础产品','Base product');
 get('summaryChanges').textContent=customMode?tr('定制需求','Project requirements'):tr('本款改动','Changes to this product');
 if(customMode){
  for(const wrap of get('customBranch').querySelectorAll('[data-control]')){
   const show=Array.from(f.querySelectorAll('[name="new_'+wrap.dataset.control+'"]')).some(el=>el.value===wrap.dataset.match&&(el.type!=='checkbox'||el.checked));
   wrap.hidden=!show;wrap.querySelector('input').disabled=!show;
  }
  get('baseSummary').textContent=e.new_product.value==='Other'?(e.new_productOther.value||tr('其它','Other')):e.new_product.value?e.new_product.selectedOptions[0].textContent:tr('待选择','Select a category');
  get('quantitySummary').textContent=e.new_quantity.value||'—';
  const summary=get('changeSummary');summary.replaceChildren();const list=make('ul');
  for(const el of get('customBranch').querySelectorAll('input,select,textarea')){
   if(!el.value||el.disabled||el.type==='file'||el.type==='checkbox'&&!el.checked||['new_unit','new_product','new_productOther','new_quantity'].includes(el.name))continue;
   const caption=el.closest('label')?.querySelector('.lab')?.textContent||'';
   const val=el.type==='checkbox'?el.parentElement.textContent:el.tagName==='SELECT'?el.selectedOptions[0].textContent:el.value;
   const li=make('li');li.textContent=(caption?caption+' · ':'')+val+(['new_width','new_depth','new_height'].includes(el.name)?' '+e.new_unit.value:'');list.append(li);
  }
  if(list.children.length)summary.append(list);else summary.textContent=tr('待填写','Awaiting details');
  return;
 }
 const photo=syncPhoto();const valid=ready()&&(!photo||photo.sizes.length===1||Boolean(e.baseSize.value)),custom=e.sku.value==='other';get('manualRow').hidden=!custom;e.reference.disabled=!custom;e.reference.required=custom;
 const selected=valid?(custom?e.reference.value.trim():e.sku.selectedOptions[0].textContent):tr('待选择','Select a product');
 get('baseSummary').textContent=photo?photo.name[+en]+' · '+(photo.sizes.length===1?photo.sizes[0]+' mm':e.baseSize.value?e.baseSize.value+' mm':tr('待选原款尺寸','Choose original size')):selected;get('quantitySummary').textContent=e.quantity.value||'—';
 get('baseHint').textContent=valid?tr('仅勾选需要修改的项目，其余沿用所选标准品。','Select only what needs changing. All other specifications follow the base model.'):photo?tr('请先选择这款产品的原始尺寸。','Choose an original size for this product first.'):tr('请先选择上方的基础产品，再填写改动。','Choose a base product above to add changes.');
 const list=make('ul');for(const group of groups){
  const check=f.querySelector('[name=change][value='+group.key+']');check.disabled=!valid;const active=valid&&check.checked;const panel=get('p-'+group.key);panel.hidden=!active;check.setAttribute('aria-expanded',String(active));const values=[];
  for(const [key,z,a,,,type] of group.fields){const el=e[key],field=el.closest('.field'),dep=field.dataset.depends;const show=!dep||e[dep].value==='Other';field.hidden=!show;el.disabled=!active||!show;
   if(!el.disabled&&key!=='unit'&&el.value.trim()&&el.value!=='Other'){const value=el.tagName==='SELECT'?el.selectedOptions[0].textContent:el.value.trim();values.push(tr(z,a)+' · '+value+(type==='number'?' '+e.unit.value:''))}
  }
  if(active){const item=make('li');item.textContent=values.length?values.join(tr('；',', ')):group.label[+en];list.append(item)}
 }
 if(valid&&e.note.value.trim()){const li=make('li');li.textContent=e.note.value.trim();list.append(li)}
 const summary=get('changeSummary');summary.replaceChildren();if(list.children.length)summary.append(list);else summary.textContent=valid?tr('沿用标准配置','Standard configuration'):'—';
}
function resetChanges(){for(const cb of f.querySelectorAll('[name=change]'))cb.checked=false;for(const el of get('toggles').querySelectorAll('.panel input,.panel select')){if(el.tagName==='SELECT')el.selectedIndex=0;else el.value=''}e.note.value='';e.files.value='';e.reference.value=''}
e.sku.addEventListener('change',()=>{const edited=Array.from(f.querySelectorAll('[name=change]')).some(c=>c.checked)||e.note.value.trim()||e.files.files.length||e.reference.value.trim();
 if(previous&&previous!==e.sku.value&&edited){if(!confirm(tr('更换基础产品会清空本款改动、说明和附件。继续更换？','Changing the base product clears its changes, notes and files. Continue?'))){e.sku.value=previous;refresh();return}resetChanges()}previous=e.sku.value;refresh()});
function selectMode(mode){
 kind=['custom','quick','project'].includes(mode)?mode:'standard';
 for(const btn of document.querySelectorAll('[data-kind]'))btn.setAttribute('aria-pressed',String(btn.dataset.kind===kind));
 statusEl.textContent='';requestId=crypto.randomUUID();refresh();
}
for(const btn of document.querySelectorAll('[data-kind]'))btn.onclick=()=>{
 if(btn.dataset.kind===kind)return;
 const url=new URL(location.href);url.searchParams.set('mode',btn.dataset.kind);history.pushState(null,'',url);
 selectMode(btn.dataset.kind);
};
window.addEventListener('popstate',()=>selectMode(new URL(location.href).searchParams.get('mode')));
f.addEventListener('invalid',event=>{const section=event.target.closest('details');if(section)section.open=true},true);
for(const event of ['input','change'])f.addEventListener(event,()=>{requestId=crypto.randomUUID();statusEl.textContent='';refresh()});
if(lang)lang.onclick=()=>{en=!en;document.documentElement.lang=en?'en':'zh-CN';document.querySelectorAll('[data-en]').forEach(el=>el.textContent=en?el.dataset.en:el.dataset.zh);f.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=en?el.dataset.ep:el.dataset.ph);lang.textContent=en?'中文':'English';document.title=document.querySelector('h1').textContent+' · Yangfan';refresh()};
f.onsubmit=async ev=>{ev.preventDefault();refresh();const activeData=new FormData(f);let fd=activeData;
 if(kind!=='standard'){
  fd=new FormData();fd.set('name',e.contact.value);for(const k of ['email','company','country'])fd.set(k,e[k].value);fd.set('mode',kind==='custom'?'full':kind);
  if(kind==='quick'||kind==='project'){fd.set('message',e[kind+'_message'].value.trim());for(const file of e[kind+'_files'].files)fd.append('files',file)}
  for(const [key,val] of activeData)if(key.startsWith('new_'))fd.append(key.slice(4),val);
 }
 statusEl.className='bad';
 for(const g of groups.filter(g=>fd.getAll('change').includes(g.key)))if(!g.fields.some(([k])=>k!=='unit'&&String(fd.get(k)||'').trim())){statusEl.textContent=tr('请填写或取消勾选：','Add a change or deselect: ')+g.label[+en];get('p-'+g.key).querySelector('input,select').focus();return}
 const files=fd.getAll('files').filter(file=>file.name);
 if((kind==='quick'||kind==='project')&&!fd.get('message')){statusEl.textContent=tr('请填写需求说明。','Please describe your requirements.');e[kind+'_message'].focus();return}
 if(files.length>5||files.reduce((n,v)=>n+v.size,0)>15000000){statusEl.textContent=tr('附件最多 5 份，共 15 MB。','Up to 5 files, 15 MB total.');return}
 fd.set('id',requestId);
 if(ev.submitter?.id==='download-option'){

   const lines=[];
   for(const [key,value] of fd){
     if(key==='id'||value==='')continue;
     if(value instanceof File){if(value.name)lines.push('Attachment: '+value.name);continue}
     lines.push(key.replaceAll('_',' ')+': '+value);
   }
   const subject=document.querySelector('h1').textContent+' inquiry';
   const body=lines.join('\n');
   const objectURL=URL.createObjectURL(new Blob([subject+'\n\n'+body],{type:'text/plain;charset=utf-8'}));
   const link=document.createElement('a');link.href=objectURL;link.download='Yangfan-inquiry.txt';link.click();setTimeout(()=>URL.revokeObjectURL(objectURL),30000);
   statusEl.textContent='Your inquiry details are ready to save. Share the file and any drawings with your Yangfan contact.';return;
 }
 const submission=document.createElement('form');
 submission.method='post';submission.target='_blank';submission.rel='noopener';submission.enctype='multipart/form-data';
 submission.action='https://yangfan-standard-model-quote.artfulhake35.chatgpt.site'+(kind==='standard'?'/inquiries':'/custom-inquiries');
 submission.addEventListener('formdata',event=>{for(const [key,value] of fd)event.formData.append(key,value)});
 f.after(submission);submission.submit();submission.remove();
 statusEl.textContent='Check the submission window for your inquiry reference. If access is blocked, download the inquiry details and share them with your Yangfan contact.';
};

selectMode(detailMode||new URL(location.href).searchParams.get('mode'));
document.documentElement.classList.add('ready');
