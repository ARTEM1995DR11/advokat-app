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
function inspect(text){const t=normalize(text);const articles=[...t.matchAll(/(?:ст\.|статья|статьи)\s*(\d+(?:\.\d+)?)/gu)].map(m=>m[1]);const uncertainty=/(?:не\s+(?:обвин|подозр)|возможно|предполож|неизвестно|либо|или\s+ст\.|не\s+вменя)/u.test(t);const multiple=/(?:несколько|эпизод|соучаст|совокупност)/u.test(t);return Object.freeze({articles:Object.freeze(articles),uncertainty,multiple,safeForSingleArticle:articles.length===1&&!uncertainty&&!multiple});}
// Lexical hints are hypotheses, never confirmed charges.
function hints(text){const t=normalize(text);const groups=[
 ['injury',/(?:удар[а-я]*\s+нож|нож[а-я]*\s+(?:удар|ран)|изби[а-я]*|побил[а-я]*|драк[а-я]*|телесн[а-я]* поврежден|ранил[а-я]*)/u,'Возможное причинение вреда здоровью','Последствия, заключение эксперта, направленность умысла и обстоятельства конфликта'],
 ['threat',/угрожа[а-я]*\s+(?:уби|убь|расправ)|угроз[а-я]* убийств/u,'Возможная угроза убийством','Содержание угрозы и основания опасаться её осуществления'],
 ['theft',/укра[а-я]*|сворова[а-я]*|краж[а-я]*|стащил[а-я]*/u,'Возможное хищение имущества','Стоимость имущества, способ хищения и обстоятельства'],
 ['fraud',/обман[а-я]*|мошеннич[а-я]*/u,'Возможное мошенничество или гражданский спор','Обстоятельства передачи имущества и возникновения умысла'],
 ['driving',/пьян[а-я]*.{0,30}(?:рул|водител)|нетрезв[а-я]*.{0,30}рул/u,'Возможное административное или уголовное дело','Наличие предыдущего наказания, обстоятельства управления и освидетельствования']];
 const hits=groups.filter(g=>g[1].test(t)).map(g=>({id:g[0],label:g[2],question:g[3]}));
 const defense=/самооборон|необходим[а-я]* оборон|защищал[а-я]*|напал[а-я]* на меня/u.test(t);
 const negated=/(?:не|никогда не)\s+(?:удар|изби|укра|угрожа|обман|ранил)/u.test(t);
 return {hits,defense,negated};}
const api=Object.freeze({schema:1,types:TYPES,fields:FIELDS,normalize,inspect,hints,create,confirm,questions,handoff});if(typeof module==='object'&&module.exports)module.exports=api;else root.SmartAgreementCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
