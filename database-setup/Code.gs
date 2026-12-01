/* Easy Mapping shared sales & quotes database (Google Apps Script).
   Paste this into Extensions > Apps Script in a Google Sheet, then Deploy > New deployment > Web app
   (Execute as: Me, Who has access: Anyone). Optional: Project Settings > Script properties > add PASSCODE. */
const SHEET = 'Records';
const COLS = ['id','savedAt','savedBy','type','name','price','saleDate','areaHa','pricePerHa','lots','state','locality','lat','lon','notes','data'];

function sheet_(){
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if(!sh){ sh = ss.insertSheet(SHEET); sh.getRange(1,1,1,COLS.length).setValues([COLS]).setFontWeight('bold'); sh.setFrozenRows(1); sh.getRange('A:P').setNumberFormat('@'); }
  return sh;
}
function ok_(key){ const p = PropertiesService.getScriptProperties().getProperty('PASSCODE'); return !p || String(key||'') === p; }
function out_(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e){
  if(!ok_(e.parameter.key)) return out_({error:'Wrong passcode'});
  const v = sheet_().getDataRange().getDisplayValues(); const h = v.shift();
  return out_({records: v.filter(r=>r[0]).map(r=>{ const o={}; h.forEach((k,i)=>o[k]=r[i]); return o; })});
}

function doPost(e){
  const b = JSON.parse(e.postData.contents || '{}');
  if(!ok_(b.key)) return out_({error:'Wrong passcode'});
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try{
    const sh = sheet_();
    const ids = sh.getRange(1,1,Math.max(sh.getLastRow(),1),1).getDisplayValues().map(r=>String(r[0]));
    if(b.action === 'delete'){ const i = ids.indexOf(String(b.id)); if(i>0) sh.deleteRow(i+1); return out_({ok:true}); }
    const recs = b.records || [b.record];
    recs.forEach(r=>{
      const row = COLS.map(k=> r[k]==null ? '' : String(r[k]));
      const i = ids.indexOf(String(r.id));
      if(i>0) sh.getRange(i+1,1,1,COLS.length).setNumberFormat('@').setValues([row]);
      else { sh.appendRow(row); ids.push(String(r.id)); }
    });
    return out_({ok:true, saved:recs.length});
  } finally { lock.releaseLock(); }
}
