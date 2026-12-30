(()=>{
 const base=new URL('./',document.currentScript.src);
 const home='https://www.luangpor.com/';
 const anchor=(text,href)=>{const a=document.createElement('a');a.textContent=text;a.href=href;return a};
 const items={'':'สารบัญ','mantra/':'อิติปิโส','maiyarap/':'ไมยราพณ์','crescent/':'จันทร์เสี้ยว','rhino-horn/':'ทนสิทธิ์'};
 const item=(cls)=>{const el=document.createElement('div');el.className=cls;return el};
 for(const container of document.querySelectorAll('[data-library]')){
 const row=item('lw-inner'),nav=item('lw-nav');nav.setAttribute('role','navigation');nav.setAttribute('aria-label','LunarWisdom');
 if(container.tagName==='HEADER'){
 const brand=anchor('LunarWisdom',base);brand.className='lw-brand';
 const img=document.createElement('img');img.alt='';img.src=new URL('assets/lotus.svg',base);brand.prepend(img);row.append(brand);
 for(const [path,label] of Object.entries(items)){
 const a=anchor(label,new URL(path,base));if(a.pathname===location.pathname.replace(/index\.html$/,''))a.setAttribute('aria-current','page');nav.append(a);
 }
 nav.append(anchor('กลับสู่ LuangPor.com ↗',home));row.append(nav);
 }else{
 row.append(anchor('← สารบัญ LunarWisdom',base));
 nav.append(anchor('ฟังเสียงธรรม',home+'#audio'),anchor('อ่านหนังสือ',home+'#ebooks'),anchor('แหล่งศึกษา',home+'#network'),anchor('ai@computer.org','mailto:ai@computer.org'));row.append(nav);
 }
 container.append(row);
 }
 const LUNAR_FILES=[{"collection": "maiyarap", "repository": "000/000.github.io", "commit": "82f006a738469475ab4b137e806b09ddb200e871", "path": "Mayarap.html", "identicalTo": null}, {"collection": "rhino-horn", "repository": "000/000.github.io", "commit": "82f006a738469475ab4b137e806b09ddb200e871", "path": "RhinoHorn/RhinoHOrn_by_Gemini.html", "identicalTo": null}, {"collection": "rhino-horn", "repository": "000/000.github.io", "commit": "82f006a738469475ab4b137e806b09ddb200e871", "path": "RhinoHorn/RhinoHorn_by_Kimi.html", "identicalTo": null}, {"collection": "rhino-horn", "repository": "000/000.github.io", "commit": "82f006a738469475ab4b137e806b09ddb200e871", "path": "RhinoHorn/RhinoHorn_by_NotebookLM.html", "identicalTo": null}, {"collection": "rhino-horn", "repository": "000/000.github.io", "commit": "82f006a738469475ab4b137e806b09ddb200e871", "path": "RhinoHorn/RhinoHorn_by_Opus.html", "identicalTo": null}, {"collection": "mantra", "repository": "000/000.github.io", "commit": "82f006a738469475ab4b137e806b09ddb200e871", "path": "mantra.html", "identicalTo": null}, {"collection": "crescent", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "crescent/crescent_by_gemini.html", "identicalTo": null}, {"collection": "crescent", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "crescent/crescent_by_kimi.html", "identicalTo": null}, {"collection": "crescent", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "crescent/crescent_by_notebooklm.html", "identicalTo": null}, {"collection": "crescent", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "crescent/crescent_by_opus.html", "identicalTo": null}, {"collection": "crescent", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "index.html", "identicalTo": null}, {"collection": "maiyarap", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "maiyarap/maiyarap_by_deepthink.html", "identicalTo": null}, {"collection": "maiyarap", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "maiyarap/maiyarap_copper_by_kimi.html", "identicalTo": "000/Mayarap.html"}, {"collection": "maiyarap", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "maiyarap/maiyarap_incantation_by_kimi.html", "identicalTo": null}, {"collection": "maiyarap", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "maiyarap/maiyarap_mantra_by_kimi.html", "identicalTo": "data-society/maiyarap/maiyarap_incantation_by_kimi.html"}, {"collection": "maiyarap", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "maiyarap/maiyarap_silver_by_gemini.html", "identicalTo": null}, {"collection": "maiyarap", "repository": "data-society/data-society.github.io", "commit": "9f80bceac3e47c268002b8ee7ef0278a77caa8c5", "path": "maiyarap/maiyarap_silver_by_kimi.html", "identicalTo": null}];
 const archive='https://github.com/Luang-Por/luang-por.github.io/blob/6a8da4e3a806a30363c2a839c6da4fd671b5bdb1/';
 for(const box of document.querySelectorAll('[data-editions]')){
 const details=document.createElement('details');details.className='lw-versions';
 const summary=document.createElement('summary');summary.textContent='ที่มาและฉบับก่อนหน้า · Editions';details.append(summary);
 const p=document.createElement('p');p.textContent='เปรียบเทียบรหัสต้นฉบับและสำเนาได้จากบัญชีไฟล์ เนื้อหาแสดงความเชื่อของแต่ละฉบับ';details.append(p,anchor('บัญชีไฟล์และที่มา ↗',new URL('provenance.json',base)));box.append(details);
 const files=LUNAR_FILES.filter(r=>r.collection===box.dataset.editions&&r.path.endsWith('.html'));
 for(const f of files){
 const row=item('lw-source'),links=item('lw-links'),source=f.repository.split('/')[0]+'/'+f.path;
 row.append(source+(f.identicalTo?' · เนื้อหาซ้ำกับ '+f.identicalTo:''));
 links.append(anchor('สำเนาในคลัง ↗',archive+source),anchor('ต้นฉบับ ↗','https://github.com/'+f.repository+'/blob/'+f.commit+'/'+f.path));row.append(links);details.append(row);
 }
 if(files.some(r=>r.repository.startsWith('000/'))){const cc=document.createElement('p');cc.append('ดัดแปลงจาก 000/000.github.io โดยจัดรูปแบบและคำอธิบายใหม่ • ',anchor('CC BY 2.0','https://creativecommons.org/licenses/by/2.0/'));details.append(cc)}
 }
})();
