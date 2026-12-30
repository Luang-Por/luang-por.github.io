(() => {
  "use strict";
  // Order follows the four filenames in the pinned collection manifest.
  const accounts = ["Gemini","Kimi","NotebookLM","Opus"];
  const direct = (th,en) => ({kind:"direct",th,en});
  const related = (th,en) => ({kind:"related",th,en});
  const absent = {kind:"none",th:"ยังไม่พบข้อความตรงประเด็น",en:"No matching passage found."};
  const themes = [
    {
      title:["มหาอำนาจ","Authority"],
      note:["ผู้เล่าบางคนให้ภาพความน่าเกรงขาม บางคนมองไปถึงบทบาทของผู้นำ","The accounts shift between the image of a formidable animal and the social role of a leader."],
      passages:[
        direct("เปรียบท่าทีเด็ดเดี่ยวของแรดในป่ากับอำนาจของผู้ปกครอง","Compares the solitary, fearless rhino to a ruler."),
        direct("แยกเรื่องภาวะผู้นำ อำนาจเหนือผู้อื่น และสถานะเจ้าคนนายคน","Discusses leadership, dominance and social standing separately."),
        direct("ใช้คำว่า Maha Amnaj ในตารางเรื่องอำนาจสั่งการ","Lists command under Maha Amnaj in the attribute table."),
        direct("ตารางผูกบารมีเข้ากับภาวะผู้นำ และเรื่องประเภทนอโยงกับนอนิล","The table pairs prestige with leadership. The account of black horn returns to this theme.")
      ]
    },
    {
      title:["เมตตามหานิยม","Goodwill"],
      note:["คำว่าเมตตากับความนิยมชมชอบอยู่ใกล้กันในหลายสำนวน แต่ Kimi ตั้งหัวข้อแยกให้เห็นความต่าง","Several texts pair kindness with popularity. Kimi gives each a heading of its own."],
      passages:[
        direct("เล่าถึงความเอ็นดูที่ทำให้คนซึ่งกำลังโกรธอ่อนลง","Tells of kindness softening anger."),
        direct("แยกความปรารถนาดีออกจากความนิยมในหมู่คนรอบข้าง","Distinguishes loving-kindness from social influence."),
        direct("แผนผังใช้คำว่า Metta คู่กับเสน่ห์ทางสังคม","Pairs Metta with social charm in the diagram."),
        direct("เล่าเรื่องเสน่ห์และความเมตตาเมื่อกล่าวถึงนอน้ำผึ้ง","Connects charm and kindness with the honey-coloured name.")
      ]
    },
    {
      title:["แก้อาถรรพ์","Lifting curses"],
      note:["สังเกตความต่างระหว่าง “แก้” สิ่งที่เชื่อว่าเกิดขึ้นแล้ว กับ “กัน” สิ่งที่เกรงว่าจะมาถึง","Notice the difference between undoing a supposed curse and keeping one away."],
      passages:[
        direct("ยกการแก้อาถรรพ์เป็นประเด็นสำคัญเมื่อเทียบเครื่องรางต่างชนิด","Makes the lifting of curses central to its comparison of talismans."),
        direct("วางการกันคุณไสยไว้ในหมวดการคุ้มครองทางจิตวิญญาณ","Places protection from sorcery under spiritual defence."),
        direct("ใช้คำว่า Gae Aathan ในตารางและแยกคุณไสยเป็นจุดหนึ่งในแผนผัง","Uses Gae Aathan in the table and gives black magic a separate node."),
        direct("รวมการป้องกันและการสะท้อนคุณไสยไว้ในแถวเดียวกัน","Groups defence against sorcery and the idea of reflecting it back in one row.")
      ]
    },
    {
      title:["โชคลาภ","Good fortune"],
      note:["ความหวังเรื่องโชคปรากฏทั้งในระดับบุคคลและในภาพความเจริญของบ้านเรือน","Fortune appears as a personal hope and as a blessing imagined for an entire household."],
      passages:[
        direct("ใช้คำว่าโภคทรัพย์เพื่อเล่าถึงความมั่งคั่งและโอกาส","Speaks of wealth and opportunity under the label Pokasap."),
        direct("ขยายความจากโชคส่วนบุคคลไปสู่ความรุ่งเรือง","Moves from individual luck to prosperity."),
        direct("แยกโชคลาภกับการรักษาทรัพย์ออกเป็นคนละรายการ","Lists attracting luck separately from retaining wealth."),
        direct("เล่าเรื่องสายฝนจากชายคาที่พาความเจริญมาสู่ผืนดินและคนในบ้าน","Tells of rain from the eaves carrying prosperity to the land and household.")
      ]
    },
    {
      title:["กันภูตผี","Warding off spirits"],
      note:["ในบางสำนวน ภูตผีเข้ามาอยู่ในฉากป่า ขณะที่อีกสำนวนวางเรื่องนี้ไว้ใกล้ตัวคนในบ้าน","Spirits appear in a forest setting in one account and close to home in another."],
      passages:[
        direct("สถานการณ์เดินป่าเอ่ยถึงเจ้าป่าเจ้าเขาและความกลัวของผู้เดินทาง","The forest scenario introduces guardian spirits and travellers’ fears."),
        direct("ตั้งหัวข้อกันภูตผีไว้ข้างการกันคุณไสย","Places warding off spirits alongside protection from sorcery."),
        direct("ปรากฏคำว่า Ghosts และ Kan Phi ในรายการจุดของแผนผัง","Labels a diagram node Ghosts and Kan Phi."),
        direct("กล่าวถึงการขับไล่วิญญาณร้ายในเรื่องพรที่แผ่ไปทั่วบ้าน","Mentions driving away harmful spirits in a story about household blessings.")
      ]
    },
    {
      title:["กันไฟ","Fire"],
      note:["ความกลัวภัยในบ้านเป็นประเด็นที่พบซ้ำ คำเล่าเหล่านี้ไม่ยืนยันความปลอดภัยจากไฟ","Fear of household hazards recurs here. The stories offer no evidence of protection from fire."],
      passages:[
        absent,
        direct("แยกไฟออกเป็นหัวข้อย่อยของการคุ้มครอง","Gives fire its own subsection under protection."),
        direct("คำว่า Kan Fai ปรากฏทั้งในตารางและแผนผัง","Uses Kan Fai in both the table and the diagram."),
        direct("เชื่อมไฟกับฟ้าผ่าในตารางและเรื่องเล่าเกี่ยวกับบ้าน","Pairs fire with lightning in the table and in the account of a household.")
      ]
    },
    {
      title:["แคล้วคลาด","Escaping danger"],
      note:["การหลบพ้นอันตรายและการทนต่ออันตรายเป็นภาพคนละแบบ ฉบับนี้แยกถ้อยคำของแต่ละสำนวนไว้","Avoiding harm and withstanding it are different images. The wording varies across the accounts."],
      passages:[
        related("ใช้คำว่าคงกระพันชาตรีเมื่อกล่าวถึงอุบัติเหตุและอันตรายทางกาย","Uses the image of invulnerability when discussing accidents and physical danger."),
        direct("ใช้คำว่าแคล้วคลาดเป็นชื่อหมวดการคุ้มครองทางจิตวิญญาณ","Uses the Thai term klaeo khlat as a heading for spiritual protection."),
        related("แผนผังมีหมวดการป้องกันกว้าง ๆ แต่ไม่ระบุการหลบพ้นอุบัติเหตุ","Has a general protection node without a specific accident-avoidance label."),
        direct("คำอธิบายในตารางยกอุบัติเหตุเป็นตัวอย่างของภัยที่ผู้คนอยากหลบพ้น","Names accidents as an example of danger people wish to escape.")
      ]
    },
    {
      title:["มหาอุด","Keeping wealth"],
      note:["Opus ให้ความหมายคำนี้มากกว่าหนึ่งด้าน จึงไม่อาจใช้คำแปลอังกฤษคำเดียวแทนทุกนัยได้","Opus gives this term more than one meaning. Its English label captures only part of the Thai."],
      passages:[
        related("กล่าวถึงการกันอาวุธภายใต้คำว่าคงกระพัน ไม่พบคำว่าอุดทรัพย์ในหัวข้อนี้","Mentions weapons under invulnerability. The passage does not describe retaining wealth."),
        absent,
        direct("ใช้คำว่า Ud Sap ในความหมายว่ารักษาทรัพย์","Uses Ud Sap for keeping wealth."),
        direct("แถวมหาอุดมีทั้งคำว่าอุดทรัพย์และกันอาวุธ ส่วนป้ายอังกฤษเน้นทรัพย์","The Thai entry covers wealth and weapons. Its English label emphasises wealth.")
      ]
    },
    {
      title:["ค้ำคูณ","Multiplying luck"],
      note:["ค้ำคูณเป็นภาพของการเพิ่มพูน ฉบับอ่านนี้จึงแยกออกจากเรื่องการมีโชคโดยทั่วไป","The metaphor of multiplication gives this motif a narrower meaning than fortune in general."],
      passages:[
        related("กล่าวถึงโอกาสและความมั่งคั่ง แต่ไม่ได้ตั้งหัวข้อเรื่องการทวีคูณ","Speaks of opportunity and prosperity without a separate multiplication motif."),
        direct("อธิบายคำว่าค้ำคูณด้วยความหมายของการเพิ่มพูน","Explains kham khun through the idea of increase."),
        direct("ใช้ภาพตัวคูณโชคในคำอธิบายเรื่องทนสิทธิ์","Uses the figure of a multiplier in its account of thonnasit."),
        direct("จับคู่ค้ำคูณกับโชคลาภในตาราง แต่แยกสองคำนี้ในแผนผัง","Pairs the terms in its table but separates the two nodes in its diagram.")
      ]
    },
    {
      title:["เทพสถิต","A resident deity"],
      note:["คำว่า “สถิต” ตอบคำถามเรื่องสถานที่ในจินตนาการของผู้เล่า เทพที่อยู่ในวัตถุมีบทบาทต่างจากเจ้าป่า","The idea of residence asks where the storyteller imagines a deity to be. A forest spirit has a different role."],
      passages:[
        absent,
        direct("ใช้ภาพของที่พำนักเมื่ออธิบายความสัมพันธ์ระหว่างเทพกับวัตถุ","Uses the metaphor of a dwelling to connect a deity with the object."),
        direct("นิยามทนสิทธิ์พร้อมแนวคิดเรื่องเทพที่สถิตอยู่ภายใน","Introduces an indwelling deity in its definition of thonnasit."),
        direct("เกริ่นเรื่องเทพสถิตในบทนำและทำเป็นจุดหนึ่งในแผนผัง","Introduces the idea at the outset and returns to it in a diagram node.")
      ]
    },
    {
      title:["การสื่อสารกับเทพ","Divine communication"],
      note:["Kimi แยกการมีเทพสถิตออกจากการสื่อสารกับเทพ จึงอ่านเห็นความต่างระหว่างที่พำนักกับสื่อกลาง","Kimi distinguishes an indwelling presence from communication. An object can be imagined as a dwelling or as a medium."],
      passages:[
        absent,
        direct("หัวข้อการสื่อสารกับเทพกล่าวถึงสมาธิและการเป็นสื่อกลางในพิธี","The section on communication discusses meditation and the role of a ritual medium."),
        related("เอ่ยถึงเทพสถิต แต่ไม่ได้แยกเรื่องการสื่อสารเป็นหัวข้อ","Describes an indwelling deity without a separate communication theme."),
        related("กล่าวถึงเทพสถิตในฐานะที่มาของความศักดิ์สิทธิ์","Describes an indwelling deity as a source of sacredness.")
      ]
    }
  ];
  const main=document.querySelector(".rh"), $=id=>document.getElementById(id);
  const el=(type,text,cls)=>{
    const node=document.createElement(type);
    if(text!=null) node.textContent=text;
    if(cls) node.className=cls;
    return node;
  };
  const pair=(parent,words)=>{
    for (let i=0;i<2;i++) {
      const s=el("span",words[i]);
      s.lang=i?"en":"th";
      parent.append(s);
    }
    return parent;
  };
  const symbols={direct:"●",related:"○",none:"–"};
  const descriptions={direct:["กล่าวโดยตรง","direct mention"],related:["เรื่องใกล้กัน","related"],none:["ไม่พบ","not found"]};
  const mark=kind=>{
    const s=el("span",symbols[kind],"mark "+kind);
    s.setAttribute("aria-hidden","true");
    return s;
  };
  let selected=0, filter=-1, mode="th";
  const text=pair=>mode==="both"?pair.join(" / "):pair[mode==="en"?1:0];
  const number=i=>String(i+1).padStart(2,"0");
  const shown=()=>themes.map((_,i)=>i).filter(i=>filter===-1||themes[i].passages[filter].kind!=="none");

  function showTheme(id,jump=false) {
    selected=id;
    const item=themes[id];
    document.querySelectorAll(".matrix button").forEach(btn=>btn.setAttribute("aria-pressed",String(+btn.dataset.id===id)));
    $("counter").textContent=number(id)+" / "+themes.length;
    const list=el("dl");
    item.passages.forEach((passage,i)=>{
      const line=el("div",null,i===filter?"emphasis":"");
      const term=el("dt");
      term.append(mark(passage.kind),accounts[i]);
      term.setAttribute("aria-label",accounts[i]+" · "+text(descriptions[passage.kind]));
      const description=pair(el("dd",null,passage===absent?"meaning empty":"meaning"),[passage.th,passage.en]);
      line.append(term,description);
      list.append(line);
    });
    $("excerpt").replaceChildren(pair(el("h3"),item.title),pair(el("p"),item.note),list);
    if(jump){
      const r=$("view").getBoundingClientRect();
      if(innerWidth<=760 || r.top<0 || r.top>innerHeight*.66){
        $("view").focus({preventScroll:true});
        $("view").scrollIntoView({block:"start"});
      }
    }
  }
  const filters=document.querySelector(".filters");
  ["",...accounts].forEach((name,i)=>{
    const b=el("button",name);
    if(!i)pair(b,["ทุกสำนวน","All accounts"]);
    b.addEventListener("click",()=>{filter=i-1;render()});
    filters.append(b);
  });
  function render(){
    main.dataset.mode=mode;
    main.lang=mode==="en"?"en":"th";
    main.querySelector(".mount img").alt=mode==="en"?
      "Archive photograph of a brown, tapered, curved object on a pale background.":
      "ภาพจากคลังเอกสาร วัตถุสีน้ำตาลทรงโค้งปลายเรียวบนพื้นสีอ่อน";
    main.querySelectorAll("[data-language]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===mode)));
    [...filters.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i-1===filter)));
    const ids=shown();
    const heading=el("div",null,"matrix-row heading");
    heading.append(el("span",text(["หัวข้อ","Themes"])+" · "+ids.length));
    for(const account of accounts) {
      const s=el("span",account[0]);s.title=account;heading.append(s);
    }
    $("matrix").replaceChildren(heading);
    ids.forEach(i=>{
      const item=themes[i],btn=el("button",null,"matrix-row");
      btn.dataset.id=i;
      btn.setAttribute("aria-controls","view");
      const label=el("span");
      label.append(el("span",number(i),"num"),text(item.title));
      btn.append(label);
      item.passages.forEach((passage,j)=>{
        const m=mark(passage.kind);
        m.title=accounts[j]+" · "+text(descriptions[passage.kind]);
        btn.append(m);
      });
      btn.setAttribute("aria-label",text(item.title)+". "+item.passages.map((p,j)=>accounts[j]+" "+text(descriptions[p.kind])).join(", "));
      btn.addEventListener("click",()=>showTheme(i,true));
      $("matrix").append(btn);
    });
    showTheme(ids.includes(selected)?selected:ids[0]);
  }
  function move(step){
    const ids=shown();
    showTheme(ids[(ids.indexOf(selected)+step+ids.length)%ids.length]);
  }
  $("prev").addEventListener("click",()=>move(-1));
  $("next").addEventListener("click",()=>move(1));
  main.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.language;render()}));
  main.querySelector(".language").hidden=false;
  $("comparison").hidden=false;
  render();
})();
