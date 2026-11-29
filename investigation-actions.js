/* Stage 5: pretrial investigative events linked to a case, included in
   calendar and dossier. Only documented, occurred events are fee CANDIDATES;
   no automatic paid days are created. */
'use strict';
var STAGE_INV_TYPES=['Допрос','Очная ставка','Ознакомление с материалами','Предъявление обвинения','Следственный эксперимент','Проверка показаний на месте','Обыск','Выемка','Освидетельствование','Иное следственное действие'];
var STAGE_INV_SAVE_BUSY=false;
function stageInvestigationApplicable(m){return !!(m&&m.type==='criminal'&&['Материал проверки','Дознание','Следствие МВД','Следствие СК'].includes(m.stage));}
function stageInvestigationSheet(mid,taskId){
 var m=matter(mid),t=taskId?S.tasks.find(function(x){return sameRecordId(x.id,taskId)&&sameRecordId(x.mid,mid)&&x.kind==='investigation';}):null;
 if(taskId&&!t){toast('Запись не найдена');return;}
 if(!meeting6114CaseAllowed(m,t)){toast('Выберите действующее уголовное дело на досудебной стадии');return;}
 editTask(t||null,{mid:String(mid),kind:'meeting',meetingType:'investigation',investigationType:'Допрос',investigationStatus:'planned',due:today(),place:m.court||''});
}
async function meeting6114SaveInvestigation(draft){
 if(STAGE_INV_SAVE_BUSY||VAULT_BUSY||!unlocked)return;
 var m=matter(draft.mid),existing=draft.id&&S.tasks.find(function(t){return sameRecordId(t.id,draft.id);});
 if(!meeting6114CaseAllowed(m,draft)){toast('Выберите действующее уголовное дело');return;}
 if(draft.id&&(!existing||!['investigation','meeting'].includes(existing.kind)||(existing.kind==='meeting'&&existing.done))){toast('Запись недоступна для изменения');return;}
 if(!stageISODateValid(draft.due)){toast('Укажите корректную дату');openPremiumDatePicker('e-due',draft.due||'');return;}
 if(draft.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.time)){toast('Проверьте время');return;}
 var type= draft.investigationType||'Допрос',status=draft.investigationStatus||'planned';
 if(!STAGE_INV_TYPES.includes(type)||!['planned','held','cancelled'].includes(status)){toast('Проверьте вид и результат');return;}
 var title=type==='Иное следственное действие'?String(draft.investigationOther||'').trim():type;
 if(!title||title.length>180){toast('Укажите название действия (до 180 символов)');return;}
 var captured=clone(draft),button=document.querySelector('#sheet [data-act="e-save"]'),before=null,activeKey=SESSION_KEY;
 var original=existing?JSON.stringify(existing):null;
 STAGE_INV_SAVE_BUSY=true;if(button)button.disabled=true;
 try{
  if(!(await flushSave()))throw new Error('Последние данные не сохранены');
  if(!unlocked||activeKey!==SESSION_KEY||ED!==draft||!$('#sheet').classList.contains('open'))return;
  m=matter(captured.mid);if(!meeting6114CaseAllowed(m,captured))throw new Error('Дело изменилось');
  existing=captured.id&&S.tasks.find(function(t){return sameRecordId(t.id,captured.id);});
  if(captured.id&&(!existing||JSON.stringify(existing)!==original))throw new Error('Запись уже изменена');
  before=clone(S);
  var now=new Date().toISOString(),record={title:title,due:captured.due,time:captured.time||'',place:captured.place||'',note:captured.note||'',
    kind:'investigation',meetingType:'investigation',investigationType:type,mid:captured.mid,pri:'mid',steps:[],done:status!=='planned',investigationStatus:status,updatedAt:now};
  if(status==='planned')record.doneAt=null;else record.doneAt=existing&&existing.doneAt||now;
  if(existing)Object.assign(existing,record);else{record.id=uid();record.created=now;S.tasks.unshift(record);}
  addJournal(captured.mid,(status==='held'?'Состоялось':status==='cancelled'?'Отменено':'Запланировано')+' следственное действие: '+title+' · '+fmtD(captured.due,true),captured.due,'task',true);
  if(!(await persistNow()))throw new Error('Не удалось сохранить запись');
  before=null;
  if(!unlocked||activeKey!==SESSION_KEY||ED!==draft)return;
  var parent=$('#page'),context=parent&&parent.classList.contains('open')&&parent._mid?{mid:parent._mid,tab:parent._matterTab||'events',scroll:parent.scrollTop}:null;
  if(!captured.id&&context&&sameRecordId(context.mid,captured.mid)&&context.tab==='events')DOSSIER_EVENT_FILTER_STATE[String(context.mid)]='all';
  closeSheet();renderPreservingCalendarPosition();
  if(context&&matter(context.mid)){openMatter(context.mid,context.tab);$('#page').scrollTop=context.scroll;}
  toast('Следственное действие сохранено');schedule();
 }catch(e){if(before&&unlocked&&activeKey===SESSION_KEY){S=before;mem=clone(S);}if(unlocked)toast(e.message||'Не удалось сохранить действие');}
 finally{STAGE_INV_SAVE_BUSY=false;if(button&&button.isConnected)button.disabled=false;}
}
// Legacy handler remains callable only through the unified editor.
function stageInvestigationSave(){if(meeting6114EditorInvestigation(ED)){pullEditor();return meeting6114SaveInvestigation(ED);}}
