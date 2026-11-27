/**
 * Приймач даних картки «Моніторинг стану викладання предметів ПМЦ».
 * Прив'язаний до таблиці «Моніторинг стану викладання предметів ПМЦ — дані».
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([new Date(), d.fio, d.subj, d.cls, d.per, d.fmt,
      d.hp, d.hf, d.ph, d.lp, d.lf, d.kp, d.kf, d.n, d.att,
      d.l1, d.l2, d.l3, d.l4, d.avg, d.u, d.q, d.ol, d.pr,
      d.dig, d.lab, d.prob, d.sugg]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("Приймач даних моніторингу ПМЦ працює.");
}
