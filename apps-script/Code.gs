const TOPICS = ['Neuanlage', 'Saat & Nachsaat', 'Unkraut', 'Schadbilder & Krankheiten', 'Bewässerung', 'Düngung', 'Mähen', 'Boden & Pflege', 'Geräte', 'Sonstiges'];
const RECIPIENT = 'passonmartin@gmx.de';

function setup_() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('sheet')) {
    const book = SpreadsheetApp.create('Lawn & Order · Private Moderation');
    const tab = book.getSheets()[0];
    tab.setName('Fragen');
    tab.appendRow(['Eingang', 'Thema', 'Spitzname', 'Frage', 'Meine Antwort', 'Veröffentlichen', 'Benachrichtigt', 'Vorgang']);
    tab.setFrozenRows(1);
    tab.setColumnWidths(4, 2, 320);
    tab.hideColumns(7, 2);
    props.setProperty('sheet', book.getId());
  }
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'notify_')) {
    ScriptApp.newTrigger('notify_').timeBased().everyMinutes(5).create();
  }
  console.log(sheet_().getParent().getUrl());
}

function sheet_() {
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('sheet')).getSheetByName('Fragen');
}

function doGet() {
  const template = HtmlService.createTemplateFromFile('Fragen');
  template.topics = TOPICS;
  return template.evaluate().setTitle('Eure Fragen, meine Antworten').addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function submitQuestion(input) {
  if (!input || Object.keys(input).some(k => !['topic','name','question','id'].includes(k))) throw Error('Ungültige Eingabe.');
  const {topic, id} = input;
  const name = String(input.name || '').trim();
  const question = String(input.question || '').trim();
  if (!TOPICS.includes(topic) || name.length > 45 || !question || question.length > 2400 || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) throw Error('Bitte prüfe deine Eingaben.');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const tab = sheet_();
    const last = tab.getLastRow();
    if (last > 1 && tab.getRange(2,8,last-1).createTextFinder(id).matchEntireCell(true).findNext()) return true;
    const row = last + 1;
    tab.getRange(row,6).insertCheckboxes();
    // An explicit leading quote stores visitor input literally in Sheets.
    tab.getRange(row,1,1,8).setValues([[new Date(), topic, name ? "'" + name : '', "'" + question, '', false, '', id]]);
    SpreadsheetApp.flush();
    return true;
  } finally { lock.releaseLock(); }
}

function publishedQuestions() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  return rows.filter(row => row[5] === true && String(row[4]).trim()).reverse()
    .map(row => ({topic:String(row[1]),name:String(row[2]),question:String(row[3]),answer:String(row[4])}));
}

// Owner-only timed job. Unsent notifications remain queued for a later run.
function notify_() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const tab = sheet_();
    const rows = tab.getDataRange().getValues();
    let remaining = Math.min(10, MailApp.getRemainingDailyQuota());
    for (let i=1; i<rows.length && remaining>0; i++) {
      if (!rows[i][7] || rows[i][6]) continue;
      const link = tab.getParent().getUrl() + '#gid=' + tab.getSheetId() + '&range=D' + (i+1);
      MailApp.sendEmail(RECIPIENT, 'Neue Rasenfrage auf Lawn & Order', 'Eine neue Frage wartet auf deine Prüfung.\n\n' + link);
      tab.getRange(i+1,7).setValue(new Date());
      remaining--;
    }
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
}
