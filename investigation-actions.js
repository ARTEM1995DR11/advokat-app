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
// Keep legacy investigation records and documented attendance separate from
// the automatic calendar status. All meeting types commit as one operation.
function meeting6117DraftRecord(draft,existing){
 var inv=meeting6114EditorInvestigation(draft),type=inv?(draft.investigationType||'Допрос'):'',cancelled=!!draft.meetingCancelled;
 if(inv&&!STAGE_INV_TYPES.includes(type))throw new Error('Проверьте вид действия');
 var title=inv?(type==='Иное следственное действие'?String(draft.investigationOther||'').trim():type):String(draft.title||'').trim();
 if(!title||title.length>180&&inv)throw new Error(inv?'Укажите название действия (до 180 символов)':'Введите тему встречи');
 var sameSchedule=!!(existing&&sameRecordId(existing.mid||'',draft.mid||'')&&existing.due===draft.due&&(existing.time||'')===(draft.time||'')&&existing.kind===(inv?'investigation':'meeting'));
 var oldConfirmed=!!(sameSchedule&&existing.done&&!meeting6117Cancelled(existing));
 var record=Object.assign({},existing||{}, {title:title,due:draft.due,time:draft.time||'',place:draft.place||'',note:draft.note||'',kind:inv?'investigation':'meeting',meetingType:inv?'investigation':draft.meetingType==='consultation'?'consultation':'other',mid:draft.mid||'',pri:'mid',steps:[],done:cancelled||oldConfirmed,meetingCancelled:cancelled});
 if(inv){record.investigationType=type;record.investigationStatus=cancelled?'cancelled':oldConfirmed&&existing.investigationStatus==='held'?'held':'planned';}
 else{delete record.investigationType;delete record.investigationStatus;delete record.investigationOther;}
 // Preserve historical confirmation if schedule did not change; never generate
 // an attendance confirmation from the clock. Explicit cancellation is not pay.
 if(cancelled||oldConfirmed){record.doneAt=existing&&existing.doneAt||new Date().toISOString();}else record.doneAt=null;
 return record;
}
function meeting6117Changed(a,b){
 if(!a)return true;
 var keys=['title','due','time','place','note','kind','meetingType','mid','investigationType'];
 return keys.some(function(k){var x=a[k]||'',y=b[k]||'';if(k==='meetingType'){x=meeting6114Subtype(a);y=meeting6114Subtype(b);}return String(x)!==String(y);})||meeting6117Cancelled(a)!==meeting6117Cancelled(b)||!!a.done!==!!b.done;
}
function meeting6117JournalLabel(record,previous){
 var name=meeting6114Label(record),prefix=!previous?'Назначено':meeting6117Cancelled(record)?'Отменено':meeting6117Cancelled(previous)?'Возобновлено':previous.due!==record.due||(previous.time||'')!==record.time?'Перенесено':'Изменено';
 if(prefix==='Перенесено')return event6772TransferLabel(previous,record)+(record.place?' · '+record.place:'');
 return prefix+': '+name+' — '+record.title+' · '+fmtD(record.due,true)+(record.time?' в '+record.time:'')+(record.place?' · '+record.place:'');
}
async function meeting6114SaveInvestigation(draft){
 if(STAGE_INV_SAVE_BUSY||VAULT_BUSY||!unlocked||!SESSION_KEY||SETTINGS60_LOCK_PENDING||VAULT_UNSAVED_LOCK)return false;
 var inv=meeting6114EditorInvestigation(draft),existing=draft.id&&S.tasks.find(function(t){return sameRecordId(t.id,draft.id);});
 function validCase(d){return inv?meeting6114CaseAllowed(matter(d.mid),d):!d.mid||!!(matter(d.mid)&&!matter(d.mid).archived);}
 if(!validCase(draft)){toast(inv?'Выберите действующее уголовное дело':'Выберите действующее дело');return false;}
 if(draft.id&&(!existing||existing.kind==='investigation'&&!inv||existing.kind==='hearing'&&hearingHasResult(existing))){toast('Запись недоступна для изменения');return false;}
 if(!stageISODateValid(draft.due)){toast('Укажите корректную дату');openPremiumDatePicker('e-due',draft.due||'');return false;}
 if(draft.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.time)){toast('Проверьте время');return false;}
 var captured=clone(draft),button=document.querySelector('#sheet [data-act="e-save"]'),before=null,activeKey=SESSION_KEY,begun=false;
 var original=existing?JSON.stringify(existing):null;
 try{
  // Validate before touching persistent storage.
  meeting6117DraftRecord(captured,existing);
  vaultBegin();begun=true;STAGE_INV_SAVE_BUSY=true;if(button)button.disabled=true;
  if(!(await flushSave()))throw new Error('Последние данные не сохранены');
  if(!unlocked||activeKey!==SESSION_KEY||ED!==draft||!$('#sheet').classList.contains('open'))return false;
  if(!validCase(captured))throw new Error('Дело изменилось');
  existing=captured.id&&S.tasks.find(function(t){return sameRecordId(t.id,captured.id);});
  if(captured.id&&(!existing||JSON.stringify(existing)!==original))throw new Error('Запись уже изменена');
  before=clone(S);
  var record=meeting6117DraftRecord(captured,existing),previous=existing?clone(existing):null,changed=meeting6117Changed(previous,record),now=new Date().toISOString();
  if(changed){
   record.updatedAt=now;
   if(existing){Object.assign(existing,record);if(!inv){delete existing.investigationType;delete existing.investigationStatus;delete existing.investigationOther;}}
   else{record.id=uid();record.created=now;S.tasks.unshift(record);}
   if(previous&&previous.mid&&!sameRecordId(previous.mid,record.mid))addJournal(previous.mid,'Встреча перенесена в другое дело: '+previous.title,today(),'task',true);
   if(record.mid)addJournal(record.mid,meeting6117JournalLabel(record,previous),today(),'task',true);
   if(!(await persistNow()))throw new Error('Не удалось сохранить встречу. Повторите попытку.');
  }
  before=null;
  if(!unlocked||activeKey!==SESSION_KEY||ED!==draft)return true;
  var parent=$('#page'),context=parent&&parent.classList.contains('open')&&parent._mid?{mid:parent._mid,tab:parent._matterTab||'events',scroll:parent.scrollTop}:null;
  if(!captured.id&&context&&sameRecordId(context.mid,captured.mid)&&context.tab==='events')DOSSIER_EVENT_FILTER_STATE[String(context.mid)]='all';
  var courtReturn=COURTS146_RETURN&&COURTS146_RETURN.editor===ED&&COURTS146_RETURN.state===S?COURTS146_RETURN:null;
  var searchBack=nav6138SearchMatches();
  closeSheet();renderPreservingCalendarPosition();
  if(context&&matter(context.mid)){openMatter(context.mid,context.tab);$('#page').scrollTop=context.scroll;}
  if(courtReturn)courts146Return(courtReturn);
  else if(searchBack)nav6138ReturnSearch(searchBack);
  toast(changed?'Встреча сохранена':'Изменений нет');schedule();return true;
 }catch(e){if(before&&unlocked&&activeKey===SESSION_KEY){S=before;mem=clone(S);}if(unlocked)toast(e.message||'Не удалось сохранить встречу');return false;}
 finally{STAGE_INV_SAVE_BUSY=false;if(button&&button.isConnected)button.disabled=false;if(begun)vaultEnd();}
}
// Legacy handler remains callable only through the unified editor.
function stageInvestigationSave(){if(meeting6114EditorInvestigation(ED)){pullEditor();return meeting6114SaveInvestigation(ED);}}
