/* Offline expert core, schema 1. No storage, network, DOM or tariff logic. */
(function(root){
'use strict';
const TYPES=Object.freeze(['criminal','civil','arbitr','admin','koap','other']);
const FIELDS=Object.freeze(['type','stage','role','article','volume','territory','format','scope']);
const QUESTIONS=Object.freeze({type:'Какой вид дела?',stage:'На какой стадии находится дело?',role:'В чьих интересах действует адвокат?',article:'Какая статья официально вменяется?',volume:'Каков объём материалов?',territory:'Где рассматривается дело?',format:'Каков формат участия?',scope:'Какой объём поручения?'});
function normalize(text){if(typeof text!=='string')throw new TypeError('Expected text');return text.normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/\s+/g,' ').trim();}
function create(text,rules=[]){const normalized=normalize(text);const evidence=[];for(const rule of rules){if(!rule||typeof rule.match!=='function'||typeof rule.id!=='string')throw new TypeError('Invalid rule');for(const hit of rule.match(normalized)||[]){if(!FIELDS.includes(hit.field)||typeof hit.value!=='string'||!hit.value.trim()||!['candidate','negated','uncertain'].includes(hit.status))throw new TypeError('Invalid evidence');if(hit.field==='type'&&!TYPES.includes(hit.value))throw new TypeError('Invalid type');evidence.push(Object.freeze({field:hit.field,value:hit.value,status:hit.status,rule:rule.id,excerpt:String(hit.excerpt||'')}));}}return Object.freeze({schema:1,evidence:Object.freeze(evidence),confirmed:Object.freeze({})});}
function confirm(session,field,value){if(!FIELDS.includes(field)||typeof value!=='string'||!value.trim()||(field==='type'&&!TYPES.includes(value)))throw new TypeError('Invalid confirmation');const confirmed={...session.confirmed};if(field==='type'&&confirmed.type!==value){for(const k of FIELDS)delete confirmed[k];}if(field==='stage'&&confirmed.stage!==value)delete confirmed.scope;confirmed[field]=value.trim();return Object.freeze({...session,confirmed:Object.freeze(confirmed)});}
function questions(session,required=['type','stage','role','scope']){return required.filter(k=>FIELDS.includes(k)&&!Object.prototype.hasOwnProperty.call(session.confirmed,k)).map(field=>({field,text:QUESTIONS[field]}));}
function handoff(session,adapter,required=['type','stage','role','scope']){if(questions(session,required).length)return {ready:false,reason:'confirmation-required'};if(typeof adapter!=='function')return {ready:false,reason:'adapter-required'};return adapter({...session.confirmed});}
// Conservative lexical preflight: no inferred legal qualification or tariff.
function inspect(text){const t=normalize(text);const articles=[...t.matchAll(/(?:ст\.|статья|статьи)\s*(\d+(?:\.\d+)?)/gu)].filter(m=>!/^\s*(?:упк|гпк|коап|кас|апк|гк)(?![а-я])/u.test(t.slice(m.index+m[0].length))).map(m=>m[1]);const uncertainty=/(?:не\s+(?:обвин|подозр)|возможно|предполож|неизвестно|либо|или\s+ст\.|не\s+вменя)/u.test(t);const multiple=/(?:несколько|эпизод|соучаст|совокупност)/u.test(t);return Object.freeze({articles:Object.freeze(articles),uncertainty,multiple,safeForSingleArticle:articles.length===1&&!uncertainty&&!multiple});}
// Lexical hints are hypotheses, never confirmed charges.
function hints(text){const t=normalize(text);const groups=[
 ['injury',/(?:удар[а-я]*\s+нож|нож[а-я]*\s+(?:удар|ран)|изби[а-я]*|побил[а-я]*|драк[а-я]*|телесн[а-я]* поврежден|ранил[а-я]*)/u,'Возможное причинение вреда здоровью','Последствия, заключение эксперта, направленность умысла и обстоятельства конфликта'],
 ['threat',/угрожа[а-я]*\s+(?:уби|убь|расправ)|угроз[а-я]* убийств/u,'Возможная угроза убийством','Содержание угрозы и основания опасаться её осуществления'],
 ['theft',/(?:^|[^а-я])(?:украл[а-я]*|украли|украсть|сворова[а-я]*|краж[а-я]*|стащил[а-я]*)/u,'Возможное хищение имущества','Стоимость имущества, способ хищения и обстоятельства'],
 ['fraud',/(?:^|[^а-я])(?:обман[а-я]*|мошеннич[а-я]*)/u,'Возможное мошенничество или гражданский спор','Обстоятельства передачи имущества и возникновения умысла'],
 ['driving',/пьян[а-я]*.{0,30}(?:рул|водител)|нетрезв[а-я]*.{0,30}рул/u,'Возможное административное или уголовное дело','Наличие предыдущего наказания, обстоятельства управления и освидетельствования']];
 const hits=groups.filter(g=>g[1].test(t)).map(g=>({id:g[0],label:g[2],question:g[3]}));
 const defense=/самооборон|необходим[а-я]* оборон|защищал[а-я]*|напал[а-я]* на меня/u.test(t);
 const negated=/(?:не|никогда не)\s+(?:удар|изби|укра|угрожа|обман|ранил)/u.test(t);
 const againstClient=/(?:меня|клиента|доверителя)\s+(?:ударил|избил|ранил|побил|ограбил)|(?:ударили|избили|ранили|напали)\s+(?:на\s+)?(?:меня|клиента|доверителя)/u.test(t);
 const denial=negated||/не\s+(?:совершал|совершил|причинял|наносил)|не\s+призна[а-я]*\s+вин/u.test(t);
 const allegation=/обвин[а-я]*|вменя[а-я]*|подозрева[а-я]*/u.test(t);
 return {hits,defense,negated:denial,againstClient,allegation};}
// Separate procedural context from the description of the incident.
function context(text){const t=normalize(text);const stages=[['check',/доследствен|проверка по заявлению|до возбуждения дела/u],['inv',/предварительн[а-я]* (?:следств|расследован)|дознани|дело у следователя|дело у дознавателя/u],['appeal',/апелляц|обжаловать приговор|обжаловать решение/u],['cass',/кассац/u],['super',/надзорн[а-я]* жалоб/u],['execution',/удо|условно.досрочн|замен[а-я]* наказани|сняти[ея] судимости|зачет времени|освобождени[ея] от наказания|исполнени[ея] приговора/u],['service',/отдельн[а-я]* поручен|допрос свидетел|посещени[ея] сизо|жалоб[ауы] по ст\.\s*12[45] упк/u],['court',/перв[а-я]* инстанц|дело передано в суд|дело рассматривается в суде/u]];const roles=[['witness',/свидетел[ьяюе](?![а-я])/u],['checked',/проверяем[а-я]* лиц/u],['applicant',/заявител/u],['defendant',/подсудим(?:ый|ого|ому)(?![а-я])/u],['convicted',/осужденн[а-я]*/u],['acquitted',/оправданн[а-я]*/u],['accused',/обвиняем[а-я]*|обвиняется|предъявлено обвинение/u],['suspect',/подозреваем[а-я]*|подозревают/u],['victim',/признан[а-я]* потерпевш|представлять интересы потерпевш/u]];const pick=rules=>rules.filter(([k,r])=>r.test(t)).map(x=>x[0]);const ss=pick(stages),rr=pick(roles);const uncertain=/(?:не|еще не|пока не)\s+(?:обвиняем|обвиняется|подозреваем|подозревают|признан|передано|возбуждено)|(?:возможно|планируется)\s+(?:апелляц|кассац)/u.test(t);return {stage:ss.length===1&&!uncertain?ss[0]:'',role:rr.length===1&&!uncertain?rr[0]:'',ambiguous:ss.length>1||rr.length>1||uncertain};}
// Extract explicit quantities; do not infer missing facts or count repeated references as episodes.
function details(text){const t=normalize(text);const articles=[];for(const m of t.matchAll(/(?:ч(?:асть|\.)?\s*(\d+)\s*ст(?:атья|атьи|\.)?\s*(\d+(?:\.\d+)?)|ст(?:атья|атьи|\.)?\s*(\d+(?:\.\d+)?)(?:\s*ук\s*рф)?\s*ч(?:асть|\.)?\s*(\d+))/gu)){const id=(m[2]||m[3])+'/'+(m[1]||m[4]);if(!articles.includes(id))articles.push(id);}
const nums={'один':1,'два':2,'две':2,'три':3,'четыре':4,'пять':5,'шесть':6,'семь':7,'восемь':8,'девять':9,'десять':10,'двое':2,'трое':3,'четверо':4,'пятеро':5,'шестеро':6};
function quantity(noun){const matches=[...t.matchAll(new RegExp('(?:^|[^а-я0-9])([0-9]+|'+Object.keys(nums).join('|')+')\\s+'+noun,'gu'))];const values=[...new Set(matches.map(m=>nums[m[1]]||Number(m[1])))];return values.length===1&&values[0]>0?values[0]:null;}
const volumes=quantity('том(?:ов|а)?(?![а-я])'),episodes=quantity('эпизод(?:ов|а)?(?![а-я])'),people=quantity('(?:обвиняемых|подозреваемых|подсудимых)(?![а-я])');
const places=[['Кинешма',/кинешм/u],['Иваново',/иванов[оеау](?![а-я])/u],['Москва',/москв[аеуы](?![а-я])/u],['Тейково',/тейков[оеау](?![а-я])/u],['Кострома',/костром[аеуы](?![а-я])/u]].filter(x=>x[1].test(t)).map(x=>x[0]);
return {articles,volumes,episodes,people,places,complex:/срочн|выезд|присяжн|особ[а-я]* сложност/u.test(t)};}
function special(text){const t=normalize(text);const pick=rules=>{const a=rules.filter(x=>x[1].test(t));return a.length===1?a[0][0]:'';};const issue=pick([['udo',/\bудо\b|(?:^|[^а-я])удо(?![а-я])|условно.досрочн/u],['softer',/замен[а-я]* наказани/u],['conviction-remove',/сняти[ея] судимости/u],['credit',/зачет времени/u],['illness',/освобождени[ея] от наказания.{0,30}болезн/u]]);const doc=/подготов[а-я]* (?:ходатайств|заявлен)|состав[а-я]* (?:ходатайств|заявлен)/u.test(t), hearing=/участи[ея] в суде|участвовать в суде|представительство в суде/u.test(t);const service=pick([['sizo',/посещени[ея] (?:лица в )?сизо/u],['prison',/посещени[ея] осужденного/u],['witness',/допрос свидетел/u],['motion',/состав[а-я]* ходатайств/u],['complaint124',/жалоб[ауы] по ст\.\s*124 упк/u],['complaint125',/жалоб[ауы] по ст\.\s*125 упк/u],['review',/ознакомлени[ея] с материалами уголовного дела/u]]);const remote=/вкс|видеоконференц/u.test(t);return {issue,scope:doc?(hearing?'both':'doc'):(hearing?'hearing':''),service,remote,urgent:/срочн|в течение 24 часов|нерабочее время/u.test(t)&&!/не\s*срочн|без срочности/u.test(t),blocked:/отмен[а-я]* удо|не\s+(?:нужно|требуется|будет)|либо|возможно|несколько|повторн/u.test(t)};}
// Separate court venue from the advocate's connection location; ambiguous wording blocks pricing.
function participation(text){const t=normalize(text);const remote=/вкс|видеоконференц/u.test(t);if(!remote)return {remote:false,mode:'',venue:'',blocked:false};const local=/(?:вкс|видеоконференц[а-я]*)\s+из\s+кинешм[ыи]/u.test(t);const away=/(?:вкс|видеоконференц[а-я]*)\s+из\s+(?:иванов[ао]|москвы|тейкова|костромы)/u.test(t);const venues=[['no',/суд[а-я]*\s+в\s+кинешм[еуы]/u],['ivanovo',/суд[а-я]*\s+в\s+иванов[ое]/u],['region',/суд[а-я]*\s+в\s+тейков[ое]/u],['outside',/суд[а-я]*\s+в\s+(?:москве|костроме)/u]].filter(x=>x[1].test(t));const blocked=local===away||venues.length!==1||/не\s+(?:по\s+)?вкс|либо|возможно|или|отказ|не разреш/u.test(t);return {remote:true,mode:blocked?'':local?'remoteLocal':'remoteAway',venue:blocked?'':venues[0][0],blocked};}
// A city mentioned in a narrative is not necessarily the place of proceedings.
function venue(text){const t=normalize(text);const cities=[['no','кинешм[еуыа]'],['ivanovo','иванов[оеау]'],['region','тейков[оеау]'],['outside','москв[аеуы]|костром[аеуы]']];const found=cities.filter(([k,r])=>new RegExp('(?:суд[а-я]*|дело|следств[а-я]*|расследован[а-я]*|дознани[а-я]*|оказани[ея] помощи|участие)\\s+(?:находится\\s+|проходит\\s+|рассматривается\\s+)?в\\s+(?:'+r+')(?![а-я])','u').test(t));return found.length===1?found[0][0]:'';}
function fullInvestigation(text){const t=normalize(text);return /(?:полное|комплексное)\s+ведени[ея]|(?:полная|комплексная)\s+защита|защита\s+на\s+(?:всей\s+стадии|предварительном расследовании|предварительном следствии)|ведение\s+(?:уголовного\s+)?дела/u.test(t)&&!/(?:не|без|только|лишь)\s+(?:полно[ея]|комплексн[а-я]*|ведени[ея]|защит[а-я]*|допрос[а-я]*|участи[ея])/u.test(t);}
function pricingAudit(text,stage){const t=normalize(text),issues=[];
if(['inv','court','check'].includes(stage)&&/экспертиз|присяжн|особ[а-я]* сложност|межрегиональн|организованн[а-я]* групп/u.test(t))issues.push('Уточните дополнительные основания сложности по ручному калькулятору');
if(['inv','court'].includes(stage)&&/(?:более|свыше|около|примерно|не менее|не более|до|от)\s+(?:\d+|двух|трех|четырех|пяти)\s+(?:эпизод|обвиняем|подсудим|подозреваем)|\d+\s*[-–—]\s*\d+\s+(?:эпизод|обвиняем|подсудим|подозреваем)/u.test(t))issues.push('Уточните количество эпизодов и лиц для определения сложности');
if(['inv','court','check'].includes(stage)&&/(?:ранее|раньше)\s+.{0,30}(?:томов|эпизодов|обвиняемых)/u.test(t))issues.push('Уточните актуальные параметры дела');
if(stage==='inv'&&/(?:только|лишь)\s+(?:допрос|защит|участи|состав|ознакомлен)/u.test(t))issues.push('Уточните, требуется ли полное ведение расследования или отдельное действие');
return issues;}
function audit(text){const t=normalize(text), d=details(t);const issues=[];
if(/(?:более|свыше|около|примерно|не менее|не более|до|от)\s+\d+\s+том|\d+\s*[-–—]\s*\d+\s+том/u.test(t))issues.push('Уточните точное количество томов');
if(/(?:^|[^а-я])(?:томов|тома|том)(?![а-я])/u.test(t.replace(/(?:в том числе|о том(?![а-я])|при том(?![а-я])|в том,)/gu,''))&&d.volumes===null)issues.push('Уточните объём материалов');
if(/эпизод/u.test(t)&&!/(?:один|1)\s+эпизод/u.test(t)&&d.episodes===null)issues.push('Уточните количество эпизодов');
if(/(?:обвиняемых|подозреваемых|подсудимых)(?![а-я])/u.test(t)&&d.people===null)issues.push('Уточните количество лиц');
if(/(?:живу|прожива[а-я]*|зарегистрирован[а-я]*|родом|адвокат из)\s+(?:в\s+|из\s+)?(?:кинешм|иванов|москв|тейков|костром)/u.test(t)&&!/(?:суд|дело|следств[а-я]*)\s+(?:находится\s+)?в\s+/u.test(t))issues.push('Уточните место производства по делу, а не место проживания');
if(/не\s+(?:нужно|требуется|будем|хочу)\s+(?:обжал|участв|защищ|подав)/u.test(t))issues.push('Уточните фактический объём поручения');
if(/(?:гк|гпк|кас|коап|апк)\s*рф/u.test(t)&&/ук\s*рф/u.test(t))issues.push('Разграничьте уголовные и иные статьи');
if(/(?:^|[^а-я])(?:не|без)\s+(?:защит[а-я]*|представительств[а-я]*|участи[яе]|выезд[а-я]*|посещени[яе]|ознакомлен[а-я]*)/u.test(t))issues.push('Уточните, какие действия действительно входят в поручение');
if(/(?:ст\.|статья|статьи)\s*\d+(?:\.\d+)?\s*(?:упк|коап|гк|гпк|кас|апк)(?![а-я])/u.test(t)&&/ук\s*рф/u.test(t))issues.push('Разграничьте уголовные и иные статьи');
if(/(?:^|[^а-я])(?:прошл[а-я]*|ранее|бывш[а-я]*)\s+(?:обвиняем[а-я]*|подозреваем[а-я]*|подсудим[а-я]*)/u.test(t))issues.push('Уточните текущий процессуальный статус');
return [...new Set(issues)];}
// Criminal context is an estimate based on supplied facts, not a legal qualification.
function criminalFacts(text){
 const t=normalize(text), issues=[], facts=details(t);
 const negatedIntent=/(?:не|без)\s+(?:(?:нужн[аоы]?|требуется|будем|хочу|планируется)\s+)?(?:полно[ея]|комплексн[а-я]*|защит[а-я]*|ведени[ея]|участи[ея]|участвоват|обжал|подав|вкс|видеоконференц|посещени|ознакомлен)/u.test(t);
 const historical=/ранее (?:был[аи]?|являлся|являлась)|бывш[а-я]* (?:обвиняем|подозреваем|подсудим)/u.test(t);
 const stages=[
 ['check',/доследствен|проверка по заявлению|до возбуждения дела/u],
 ['inv',/предварительн[а-я]* (?:следств|расследован)|дознани|дело у следователя|дело у дознавателя/u],
 ['appeal',/апелляц|обжаловать приговор/u],['cass',/кассац/u],['super',/надзорн[а-я]* (?:жалоб|производств)|в надзоре/u],
 ['execution',/(?:^|[^а-я])удо(?![а-я])|условно.досрочн|замен[а-я]* (?:наказани|лишени[ея] свободы)|сняти[ея] судимости|зачет времени|освобождени[ея] от наказания|исполнени[ея] приговора/u],
 ['court',/перв[а-я]* инстанц|дело передано в суд|дело рассматривается в суде/u]];
 const serviceText=/(?:отдельн[а-я]* поручен|только\s+(?:ознакомлен|посещени|составлен|подготов|допрос)|допрос[а-я]* свидетел|допрос[а-я]* в качестве свидетел|вызва[а-я]*.{0,30}свидетел|посещени[ея] (?:лица в )?сизо|жалоб[ауы] по ст\.\s*12[45]\s*упк|ознакомлени[ея] с материалами уголовного дела)/u;
 const stageText=t.replace(/(?:адвокат\s+)?(?:ранее\s+)?(?:не\s+)?участвовал[аи]?\s+(?:ранее,?\s+но\s+не\s+)?в первой инстанции/gu,'').replace(/стоимость (?:ведения дела )?первой инстанции/gu,'');
 let ss=stages.filter(([k,r])=>r.test(stageText)).map(x=>x[0]);
 if(serviceText.test(t)&&!ss.includes('execution')){if(!ss.length||/(?:только|отдельн[а-я]* поручен)/u.test(t))ss=['service'];else ss.push('service');}
 const roles=[['witness',/свидетел(?:ь|я|ю|ем|е)(?![а-я])/u],['checked',/проверяем[а-я]* лиц/u],['applicant',/заявител(?:ь|я|ю|ем)(?![а-я])/u],['defendant',/подсудим(?:ый|ого|ому|ым|ая|ой)(?![а-я])/u],['convicted',/осужденн(?:ый|ого|ому|ым|ая|ой)(?![а-я])/u],['acquitted',/оправданн(?:ый|ого|ому|ым|ая|ой)(?![а-я])/u],['accused',/обвиняем(?:ый|ого|ому|ым|ая|ой)(?![а-я])|обвиняется|предъявлено обвинение/u],['suspect',/подозреваем(?:ый|ого|ому|ым|ая|ой)(?![а-я])|подозревают/u],['victim',/признан[а-я]* потерпевш|(?:интерес[а-я]*|представительство)\s+потерпевш[а-я]*|в качестве потерпевш/u]];
 let rr=roles.filter(([k,r])=>r.test(t)).map(x=>x[0]);
 if(rr.length>1){let clientRoles=roles.filter(([k,r])=>{let m=t.match(/(?:защита|интересы|интересах|представительство|клиент\s*[—:-]?)\s+([а-я]+(?:\s+лица)?)/u);return m&&r.test(m[1]);}).map(x=>x[0]);if(clientRoles.length===1)rr=clientRoles;}
 if(ss.length!==1)issues.push('Уточните одну текущую стадию или отдельное поручение');
 if(rr.length!==1||historical||/(?:не|пока не|еще не)\s+(?:обвиняем|обвиняется|подозреваем|подозревают|признан)/u.test(t))issues.push('Уточните текущий процессуальный статус клиента');
 // Bind part to the actual article; distinguish procedural and non-criminal references.
 let refs=[], invalidRef=false;
 const refRe=/(?:ч(?:асть|асти|\.)?\s*(\d+(?:\.\d+)?)\s*)?ст(?:атья|атьи|атье|атью|\.)\s*(\d+(?:\.\d+)?)(?:\s*(ук|упк|коап|гк|гпк|кас|апк|уик)(?:\s*рф)?(?![а-я]))?(?:\s*[, ]?\s*ч(?:асть|асти|\.)?\s*(\d+(?:\.\d+)?))?(?:\s*(ук|упк|коап|гк|гпк|кас|апк|уик)(?:\s*рф)?(?![а-я]))?/gu;
 for(const m of t.matchAll(refRe)){let code=m[3]||m[5]||'', part=m[1]||m[4]||''; if(m[1]&&m[4]&&m[1]!==m[4]||m[3]&&m[5]&&m[3]!==m[5])invalidRef=true; refs.push({article:m[2],part,code});}
 const criminal=/(?:^|[^а-я])ук\s*рф|уголовн[а-я]* (?:дел|преступлен|наказан)|обвиняем|подозреваем|подсудим|осужденн|доследствен|дознани|предварительн[а-я]* (?:следств|расследован)/u.test(t)||ss.includes('execution')||ss.includes('service')&&(/свидетел|сизо|упк|уголовн/u.test(t));
 const noncriminal=refs.some(r=>['коап','гк','гпк','кас','апк'].includes(r.code));
 const service=special(t);
 if(/допрос[а-я]* (?:в качестве )?свидетел|вызва[а-я]*.{0,30}свидетел/u.test(t)&&(!service.service||service.service==='witness'))service.service='witness';
 if(/замен[а-я]* лишени[ея] свободы (?:более мягким|принудительн[а-я]* работ)/u.test(t))service.issue='softer';
 if(/отмен[а-я]* удо|замен[а-я]* принудительн[а-я]* работ|злостн[а-я]* уклонени|отказ[а-я]* в удо|обжал[а-я]*.{0,30}удо/u.test(t))service.issue='';
 if(/подготов[а-я]* ходатайств|состав[а-я]* ходатайств/u.test(t)&&!service.service&&ss[0]==='service')service.service='motion';
 const crimes=(()=>{let a=[...t.matchAll(/(?:^|[^а-я0-9])(\d+|один|два|три|четыре|пять)\s+(?:инкриминируемых\s+)?преступлен(?:ий|ия|ие)(?![а-я])/gu)].map(m=>Number(m[1])||({один:1,два:2,три:3,четыре:4,пять:5})[m[1]]);return a.length&&new Set(a).size===1?a[0]:null;})();
 let place=venue(t);if(!place&&/кинеш[а-я]* (?:городск[а-я]* |районн[а-я]* )?суд/u.test(t)&&!/(?:москв|иванов|тейков|костром)/u.test(t))place='no';
 if(!place&&ss[0]==='service'){let m=t.match(/(?:допрос[а-я]* (?:в качестве )?свидетел[а-я]*|посещени[ея] (?:лица в )?сизо|ознакомлени[ея] с материалами уголовного дела|ходатайств[а-я]*)\s+в\s+(кинешме|иванове|иваново|тейкове|тейково|москве|костроме)(?![а-я])/u);if(m)place=/кинешм/u.test(m[1])?'no':/иванов/u.test(m[1])?'ivanovo':/тейков/u.test(m[1])?'region':'outside';}
 if(negatedIntent||/(?:не|без)\s+(?:нуж[а-я]*|требуется|планируется)\s+(?:удо|ходатайств|жалоб|допрос|ознакомлен)/u.test(t))issues.push('Уточните объём поручения: в описании есть отрицание');
 if(noncriminal||invalidRef||/гражданск[а-я]* (?:дело|иск|спор)|арбитражн[а-я]* дело|административн[а-я]* иск/u.test(t))issues.push('Разграничьте статьи и виды производства');
 if(/(?:возможно|предположительно|либо|или\s+ст\.|не\s+вменя|переквалификац)/u.test(t))issues.push('Подтвердите текущую квалификацию и обстоятельства');
 if(/(?:не|еще не|пока не)\s+(?:возбуждено|передано)/u.test(t)&&ss[0]!=='check')issues.push('Уточните фактическую стадию производства');
 return {criminal,stage:ss.length===1?ss[0]:'',role:rr.length===1?rr[0]:'',refs,issues,facts,service,crimes,place,participation:participation(t),negatedIntent};
}

const api=Object.freeze({schema:1,types:TYPES,fields:FIELDS,normalize,criminalFacts,venue,fullInvestigation,pricingAudit,audit,inspect,hints,context,details,special,participation,create,confirm,questions,handoff});if(typeof module==='object'&&module.exports)module.exports=api;else root.SmartAgreementCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
