(() => {
'use strict';
const $ = (s) => document.querySelector(s);
const app = $('#app');
const questions = [
{q:'כמה נרות מדליקים בסך הכול במשך שמונת ימי החנוכה, בלי השמשים?',a:['36','40','44','32'],c:2,why:'בכל יום מוסיפים נר: 1+2+…+8 = 36, ובתוספת שמונת השמשים 44.'},
{q:'מי הנהיג את מרד החשמונאים?',a:['יהודה המכבי','שמעון הצדיק','בר כוכבא','עזרא הסופר'],c:0,why:'יהודה המכבי הנהיג את המרד בראשיתו.'},
{q:'מה פירוש המילה חנוכה לפי אחד ההסברים המקובלים?',a:['חונים בכ"ה','חנו בכ"ה','חינוך וכבוד','חג הנרות'],c:1,why:'לפי הדרשה הידועה: חנו בכ"ה בכסלו.'},
{q:'כמה ימים נמשך חג החנוכה?',a:['7','8','9','10'],c:1,why:'חנוכה נמשך שמונה ימים.'},
{q:'איזה מאכל מזוהה במיוחד עם מסורת יהודי אשכנז בחנוכה?',a:['סופגנייה','אוזן המן','מצה','חרוסת'],c:0,why:'סופגניות מטוגנות בשמן הן ממאכלי החג המוכרים.'},
{q:'מה מסובבים במשחק החנוכה המסורתי?',a:['מטבע','סביבון','פעמון','כדור'],c:1,why:'משחקים בסביבון שעליו האותיות נ, ג, ה, פ או ש.'},
{q:'איזה שמן שימש במנורת המקדש?',a:['שמן זית זך','שמן אגוזים','שמן שומשום','שמן דגים'],c:0,why:'במנורה השתמשו בשמן זית זך.'},
{q:'מה מוסיפים בתפילה ובברכת המזון בחנוכה?',a:['יעלה ויבוא','על הנסים','עננו','הלל הגדול בלבד'],c:1,why:'מוסיפים את תפילת על הנסים.'},
{q:'איזו מצווה מיוחדת מקיימים בהדלקת נרות חנוכה?',a:['פרסום הנס','תקיעת שופר','ישיבה בסוכה','נטילת לולב'],c:0,why:'מטרת ההדלקה היא פרסום הנס.'},
{q:'באיזה חודש עברי חל חנוכה?',a:['תשרי','כסלו וטבת','ניסן','אדר'],c:1,why:'החג מתחיל בכ"ה בכסלו ונמשך עד תחילת טבת.'},
{q:'מהו השמש בחנוכייה?',a:['הנר שממנו מדליקים','הנר הראשון','הנר האחרון','קישוט בלבד'],c:0,why:'השמש משמש להדלקת שאר הנרות ואינו נמנה עמם.'},
{q:'איזה ספר מספר על גזרות אנטיוכוס ומרד החשמונאים?',a:['מגילת אסתר','ספר מקבים','ספר רות','ספר יונה'],c:1,why:'ספרי מקבים מתארים את התקופה, אף שאינם חלק מספרי התנ"ך.'},
{q:'מה אומרים לפני הדלקת נרות חנוכה?',a:['ברכות ההדלקה','קידוש של שבת','ברכת הלבנה בלבד','ברכת המזון'],c:0,why:'מברכים את ברכות הדלקת הנרות.'},
{q:'איזה מאכל נפוץ בקהילות רבות של יהודי ספרד בחנוכה?',a:['לביבות תפוחי אדמה בלבד','ספינג׳','קרעפלך','קניידלעך'],c:1,why:'ספינג׳ ומאפים מטוגנים נפוצים בקהילות צפון אפריקה.'},
{q:'מה מסמלת המילה נ בגימטרייה על סביבון?',a:['נס','נר','ניצחון','נשמה'],c:0,why:'נ היא האות הראשונה של המילה נס.'},
{q:'מהו הסדר הנפוץ של הוספת נרות לפי בית הלל?',a:['מוסיף והולך','פוחת והולך','מדליקים שמונה בכל יום','מדליקים רק נר אחד'],c:0,why:'מוסיפים נר בכל ערב.'},
{q:'מי היה המלך היווני בתקופת גזרות חנוכה לפי המסורת?',a:['אנטיוכוס','כורש','דריווש','נבוכדנצר'],c:0,why:'הגזרות מיוחסות לאנטיוכוס הרביעי.'},
{q:'איזו ברכה נוספת אומרים בלילה הראשון?',a:['שהחיינו','בורא פרי הגפן','לישב בסוכה','על נטילת ידיים'],c:0,why:'בלילה הראשון מוסיפים ברכת שהחיינו.'},
{q:'כמה קנים יש בחנוכייה המסורתית כולל השמש?',a:['7','8','9','10'],c:2,why:'שמונה קנים לנרות החג ועוד קנה לשמש.'},
{q:'מה נהוג לתת לילדים בחנוכה בקהילות רבות?',a:['דמי חנוכה','משלוח מנות','מתנות לאביונים','מחצית השקל'],c:0,why:'מנהג מוכר הוא לתת דמי חנוכה.'},
{q:'מה פירוש האותיות ג׳ ש׳ על סביבון בחוץ לארץ?',a:['גדול שמח','גיבור שומר','נס גדול היה שם','גאולה שלמה'],c:2,why:'נס גדול היה שם.'},
{q:'מה עושים אם נר חנוכה כבה לאחר שהודלק כראוי?',a:['בדרך כלל אין חובה להדליקו שוב','מפסיקים את החג','מדליקים את כל הנרות מחדש','מברכים שוב תמיד'],c:0,why:'אם הודלק כראוי ובזמן, אין חובה מעיקר הדין להדליק שוב.'},
{q:'איזה צד של החנוכייה מדליקים תחילה לפי המנהג הרווח?',a:['הנר החדש','השמש','הנר האמצעי','הנר הישן ביותר'],c:0,why:'מוסיפים את הנר החדש בצד שמאל ומתחילים להדליק בו.'},
{q:'איזה מאכל מטוגן בשמן מזוהה עם חנוכה?',a:['לביבה','גפילטע פיש','קוגל אטריות','חלה'],c:0,why:'לביבות מטוגנות הן מאכל חנוכה מוכר.'},
{q:'מהו נס פך השמן לפי המסורת?',a:['שמן ליום אחד הספיק לשמונה ימים','השמן הפך למים','המנורה לא כבתה שנה','נמצאו שמונה פכים'],c:0,why:'פך שמן קטן הספיק להדלקת המנורה שמונה ימים.'},
{q:'מתי מדליקים נרות חנוכה בערב שבת?',a:['לפני נרות שבת','אחרי צאת השבת','בחצות','בבוקר'],c:0,why:'בערב שבת מדליקים נרות חנוכה לפני נרות שבת.'},
{q:'מה אומרים לאחר הדלקת הנרות?',a:['הנרות הללו','קבלת שבת','קדיש יתום','ברכת כהנים'],c:0,why:'נוהגים לומר הנרות הללו.'},
{q:'מהו שם המשפחה של מתתיהו?',a:['החשמונאי','הכהן הגדול','בן גוריון','המכבי'],c:0,why:'מתתיהו היה אבי משפחת החשמונאים.'},
{q:'איזה צבע אינו קשור בהכרח לחג החנוכה?',a:['כחול','זהב','כסף','אין צבע מחייב'],c:3,why:'אין לחג צבעים הלכתיים מחייבים.'},
{q:'מה נהוג לעשות בזמן הדלקת הנרות?',a:['להביט בנרות ולשיר','לכבות את האור מיד','לסובב סביבון ליד הלהבה','להזיז את החנוכייה'],c:0,why:'רבים נוהגים לשבת ליד הנרות, להתבונן בהם ולשיר.'}
];
const challenges = [
'כולם יחד: מצאו בבית חפץ שמתחיל באות ח׳ בתוך 20 שניות!',
'שירו שורה משיר חנוכה בלי לומר את המילה אור.',
'עשו הצגה של סביבון מסתובב במשך חמש שניות.',
'אמרו שלושה מאכלים שמטגנים בשמן בתוך עשר שניות.',
'כל הקבוצה: צרו בידיים צורה של חנוכייה.',
'ספרו בדיחה משפחתית קצרה. אם הצחקתם מישהו – קיבלתם נקודת בונוס!',
'אמרו לפי הסדר את האותיות שעל סביבון ישראלי.',
'עשו סבב מהיר: כל אחד אומר מילה שקשורה לחנוכה, בלי לחזור על מילה קודמת.',
'פנטומימה: הציגו הדלקת נרות בלי לדבר.',
'אמרו כמה שיותר מילים שמתחרזות עם סופגנייה בתוך 15 שניות.'
];
const phrasesGood=['כל הכבוד!','אלופים!','איזה יופי!','תשובה מצוינת!'];
const phrasesTry=['לא נורא, נסו שוב בפעם הבאה!','כמעט! ממשיכים בכיף!','לא נורא, העיקר ששיחקנו יחד!'];
let state={players:[],mode:'solo',round:0,total:8,turn:0,scores:[],used:[],answered:false,muted:false,volume:.45,timer:null,remaining:0};
let audio=null;
function sound(type){
 if(state.muted)return;
 try{
  audio=audio||new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume();
  const t=audio.currentTime, master=audio.createGain();master.gain.value=state.volume;master.connect(audio.destination);
  const tone=(freq,start,dur,wave='sine',gain=.16)=>{const o=audio.createOscillator(),g=audio.createGain();o.type=wave;o.frequency.setValueAtTime(freq,t+start);g.gain.setValueAtTime(.001,t+start);g.gain.exponentialRampToValueAtTime(gain,t+start+.02);g.gain.exponentialRampToValueAtTime(.001,t+start+dur);o.connect(g);g.connect(master);o.start(t+start);o.stop(t+start+dur+.03)};
  if(type==='good'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.22,'triangle',.18));}
  if(type==='bad'){tone(300,0,.18,'sawtooth',.12);tone(220,.16,.25,'sine',.1);}
  if(type==='spin'){for(let i=0;i<9;i++)tone(260+i*35,i*.055,.07,'triangle',.1);}
  if(type==='win'){[523,659,784,1047,784,1047,1318].forEach((f,i)=>tone(f,i*.12,.32,'triangle',.17));}
  if(type==='tick')tone(880,0,.05,'square',.06);
  if(type==='clap'){for(let i=0;i<16;i++){const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=900+Math.random()*900;g.gain.setValueAtTime(.001,t+i*.045);g.gain.exponentialRampToValueAtTime(.10,t+i*.045+.004);g.gain.exponentialRampToValueAtTime(.001,t+i*.045+.035);o.connect(g);g.connect(master);o.start(t+i*.045);o.stop(t+i*.045+.04);}}
 }catch(e){}
}
function speak(text){if(state.muted||!('speechSynthesis'in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='he-IL';u.rate=1.02;u.volume=state.volume;const voices=speechSynthesis.getVoices();const he=voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith('he'));if(he)u.voice=he;speechSynthesis.speak(u)}catch(e){}}
function sayGood(){const p=phrasesGood[Math.floor(Math.random()*phrasesGood.length)];sound('good');sound('clap');speak(p)}
function sayTry(){const p=phrasesTry[Math.floor(Math.random()*phrasesTry.length)];sound('bad');speak(p)}
function current(){return state.players[state.turn%state.players.length]}
function shuffle(a){return a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])}
function header(){return '<div class="topbar"><div class="brand">🕎 חנוכה <span>ביחד</span></div><div class="sound"><button class="ghost" id="soundBtn" type="button">'+(state.muted?'🔇 קול כבוי':'🔊 קול פעיל')+'</button><button class="ghost" id="volumeBtn" type="button">עוצמת קול</button></div></div>'}
function bindSound(){const b=$('#soundBtn');if(b)b.onclick=()=>{state.muted=!state.muted;b.textContent=state.muted?'🔇 קול כבוי':'🔊 קול פעיל';if(!state.muted)sound('good')};const v=$('#volumeBtn');if(v)v.onclick=()=>{state.volume=state.volume>=.8?.25:state.volume+.2;v.textContent='עוצמה '+Math.round(state.volume*100)+'%';sound('good')}}
function setup(){
 app.innerHTML=header()+'<section class="panel hero"><div class="hanukkiah">🕎 ✨</div><h1>חנוכה ביחד!</h1><p>משחק משפחתי של ידע, מזל, אתגרים וצחוק.<br>מתאים לילדים, לנוער ולמבוגרים.</p><div class="formgrid"><div class="field full"><label>איך משחקים?</label><div class="choice"><button class="active" data-mode="solo">👤 כל אחד בתורו</button><button class="secondary" data-mode="teams">👨‍👩‍👧‍👦 קבוצות</button></div></div><div class="field full"><label for="names">שמות המשתתפים או הקבוצות (מופרדים בפסיקים)</label><input id="names" value="משתתף 1, משתתף 2, משתתף 3" placeholder="לדוגמה: אמא, אבא, איתם"></div><div class="field"><label for="rounds">מספר סבבים</label><select id="rounds"><option value="6">6 סבבים · כ־20 דקות</option><option value="8" selected>8 סבבים · כ־25 דקות</option><option value="10">10 סבבים · כ־30 דקות</option></select></div><div class="field"><label for="difficulty">רמת שאלות</label><select id="difficulty"><option value="mix" selected>מעורב – לכל המשפחה</option><option value="easy">קליל</option><option value="hard">מאתגר</option></select></div></div><div class="actions"><button id="start">מתחילים לשחק! 🎉</button></div><p class="small">אפשר לשחק יחד ממכשיר אחד. הניקוד נשמר במהלך המשחק.</p></section>';
 bindSound();
 let mode='solo';document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>{x.classList.toggle('active',x===b);x.classList.toggle('secondary',x!==b)})});
 $('#start').onclick=()=>{const names=$('#names').value.split(',').map(x=>x.trim()).filter(Boolean);if(names.length<1){alert('נא להזין לפחות משתתף אחד');return}state.mode=mode;state.players=names;state.scores=names.map(()=>0);state.round=0;state.turn=0;state.total=Number($('#rounds').value);state.used=[];state.difficulty=$('#difficulty').value;state.pool=shuffle([...questions]);sound('good');speak('מתחילים לשחק! בהצלחה לכולם!');nextRound()};
}
function scoreboard(){return '<div class="scoreboard">'+state.players.map((p,i)=>'<div class="score"><div>'+esc(p)+'</div><strong>'+state.scores[i]+'</strong><small>נקודות</small></div>').join('')+'</div>'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function shell(content){app.innerHTML=header()+'<section class="panel"><div class="statusrow"><span class="roundtag">סבב '+(state.round+1)+' מתוך '+state.total+'</span><span>התור של: <b>'+esc(current())+'</b></span></div><div class="progress"><span style="width:'+((state.round/state.total)*100)+'%"></span></div>'+content+scoreboard()+'</section>';bindSound()}
function nextRound(){clearInterval(state.timer);if(state.round>=state.total){finish();return}state.answered=false;const types=['quiz','quiz','dreidel','challenge','quiz','mystery'];const type=types[Math.floor(Math.random()*types.length)];if(type==='quiz')showQuiz();else if(type==='dreidel')showDreidel();else if(type==='challenge')showChallenge();else showMystery()}
function advance(){clearInterval(state.timer);state.turn=(state.turn+1)%state.players.length;state.round++;nextRound()}
function showQuiz(){
 let q=state.pool.pop();if(!q){state.pool=shuffle([...questions]);q=state.pool.pop()}
 if(state.difficulty==='easy'&&Math.random()<.45){q={...q,a:q.a.slice(),c:q.c}}
 shell('<div class="roundtag">🧠 שאלת ידע</div><div class="question">'+q.q+'</div><div class="answers">'+q.a.map((a,i)=>'<button data-answer="'+i+'">'+a+'</button>').join('')+'</div><div class="feedback" id="feedback"></div><div class="actions"><button class="secondary" id="skip">דלג על השאלה</button><button id="continue" class="hidden">ממשיכים</button></div>');
 document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(state.answered)return;state.answered=true;const ok=Number(b.dataset.answer)===q.c;document.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true;if(Number(x.dataset.answer)===q.c)x.classList.add('correct')});if(ok){state.scores[state.turn]+=10;$('#feedback').innerHTML='🎉 נכון! '+q.why;sayGood()}else{b.classList.add('wrong');$('#feedback').innerHTML='💛 '+q.why;sayTry()}$('#continue').classList.remove('hidden');$('#skip').classList.add('hidden');$('#continue').onclick=advance;document.querySelector('.scoreboard').outerHTML=scoreboard()});
 $('#skip').onclick=()=>{if(!state.answered){sayTry();advance()}};
}
function showDreidel(){
 shell('<div class="roundtag">🎲 סיבוב סביבון – מזל!</div><div class="bigdreidel" id="dreidel">🌀</div><div class="question" id="dreidelText">סובבו את הסביבון וגלו כמה נקודות זכיתם</div><div class="actions"><button id="spin">מסובבים!</button></div>');
 $('#spin').onclick=()=>{const b=$('#spin');b.disabled=true;sound('spin');$('#dreidel').textContent='🌀';$('#dreidel').style.animation='float .18s linear infinite';setTimeout(()=>{const outcomes=[['נ','לא זכיתם הפעם',0],['ג','נס גדול! 15 נקודות',15],['ה','חצי מהדרך – 5 נקודות',5],['פ','הוסיפו 10 נקודות',10]];const o=outcomes[Math.floor(Math.random()*4)];$('#dreidel').textContent='🎯';$('#dreidelText').innerHTML='האות '+o[0]+' – '+o[1];state.scores[state.turn]+=o[2];if(o[2])sayGood();else sayTry();document.querySelector('.scoreboard').outerHTML=scoreboard();b.textContent='ממשיכים';b.disabled=false;b.onclick=advance},1300)};
}
function showChallenge(){
 const ch=challenges[Math.floor(Math.random()*challenges.length)];
 shell('<div class="roundtag">🎭 אתגר משפחתי</div><div class="challengebox">'+ch+'</div><div class="timer" id="timer">20</div><p class="small">השלימו את האתגר יחד. המשתתף שבתורו מקבל את הניקוד.</p><div class="actions"><button id="done">הצלחנו! +10 נקודות</button><button class="secondary" id="skipChallenge">מדלגים</button></div>');
 state.remaining=20;$('#done').onclick=()=>{if(state.remaining<=0)return;state.scores[state.turn]+=10;sayGood();document.querySelector('.scoreboard').outerHTML=scoreboard();$('#done').disabled=true;$('#skipChallenge').textContent='המשך';$('#skipChallenge').onclick=advance;clearInterval(state.timer)};
 $('#skipChallenge').onclick=()=>{clearInterval(state.timer);sayTry();advance()};
 state.timer=setInterval(()=>{state.remaining--;$('#timer').textContent=state.remaining;if(state.remaining<=5)sound('tick');if(state.remaining<=0){clearInterval(state.timer);$('#done').disabled=true;$('#skipChallenge').textContent='ממשיכים';$('#skipChallenge').onclick=advance;sayTry()}},1000);
}
function showMystery(){
 const prize=[0,5,10,15,20,-5][Math.floor(Math.random()*6)];
 shell('<div class="roundtag">🎁 תיבת ההפתעות</div><div class="bigdreidel">🎁</div><div class="question">מה מסתתר בתיבה?</div><div class="actions"><button id="openBox">פותחים את התיבה!</button></div><div class="feedback" id="boxResult"></div>');
 $('#openBox').onclick=()=>{const b=$('#openBox');b.disabled=true;state.scores[state.turn]+=prize;$('#boxResult').innerHTML=prize>0?'✨ זכיתם ב־'+prize+' נקודות!':prize<0?'🙃 הפתעה קטנה: '+Math.abs(prize)+' נקודות ירדו.':'🎊 הפתעה ניטרלית – לא נוספו נקודות.';if(prize>0)sayGood();else sayTry();document.querySelector('.scoreboard').outerHTML=scoreboard();b.textContent='ממשיכים';b.disabled=false;b.onclick=advance};
}
function finish(){
 clearInterval(state.timer);const ranking=state.players.map((name,i)=>({name,score:state.scores[i]})).sort((a,b)=>b.score-a.score);const top=ranking[0];sound('win');speak('כל הכבוד! סיימתם את המשחק!');app.innerHTML=header()+'<section class="panel hero"><div class="hanukkiah">🏆✨🕎</div><h1>סיימתם את המשחק!</h1><p>חג של אור, שמחה ומשפחה!</p><h2 style="color:var(--gold)">כל הכבוד לכולם!</h2><div class="scoreboard">'+ranking.map((p,i)=>'<div class="score"><div>'+(i===0?'🥇 ':i===1?'🥈 ':i===2?'🥉 ':'')+esc(p.name)+'</div><strong>'+p.score+'</strong><small>נקודות</small></div>').join('')+'</div><p class="question">המנצחים: '+esc(top.name)+' 🎉</p><div class="actions"><button id="again">משחק חדש</button><button class="secondary" id="print">הדפסת תוצאות</button></div></section>';bindSound();$('#again').onclick=setup;$('#print').onclick=()=>window.print();
}
setup();
})();