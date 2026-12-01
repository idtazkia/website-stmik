/**
 * Penerima formulir pendaftaran mahasiswa baru STMIK Tazkia.
 *
 * Dipasang sebagai Apps Script yang terikat (bound) ke sebuah Google Sheet
 * di Google Drive akun panitia PMB. Setiap pendaftaran menjadi satu baris
 * di sheet "Pendaftar". Panduan pemasangan: README.md di folder ini.
 */

const SHEET_NAME = 'Pendaftar';
const MAX_LENGTH = 200;
const LOCK_TIMEOUT_MS = 10000;

/** [kunci data, judul kolom, wajib?, pola validasi opsional] */
const FIELDS = [
  ['nama', 'Nama', true],
  ['tempat_lahir', 'Tempat Lahir', true],
  ['tanggal_lahir', 'Tanggal Lahir', true, /^\d{4}-\d{2}-\d{2}$/],
  ['jenis_kelamin', 'Jenis Kelamin', true, /^(Laki-laki|Perempuan)$/],
  ['nama_ibu', 'Nama Ibu', true],
  ['agama', 'Agama', true, /^(Islam|Kristen|Katolik|Hindu|Buddha|Konghucu|Lainnya)$/],
  ['kewarganegaraan', 'Kewarganegaraan', true, /^(WNI|WNA)$/],
  ['nik', 'NIK', true, /^\d{16}$/],
  ['nisn', 'NISN', true, /^\d{10}$/],
  ['hp', 'HP', true, /^08\d{8,13}$/],
  ['email', 'Email', true, /^[^\s@]+@[^\s@]+\.[^\s@]+$/],
  ['jalan', 'Jalan', false],
  ['rt', 'RT', false, /^\d{1,3}$/],
  ['rw', 'RW', false, /^\d{1,3}$/],
  ['kelurahan', 'Kelurahan', true],
  ['kecamatan', 'Kecamatan', true],
  ['kode_pos', 'Kode Pos', false, /^\d{5}$/],
];

const HEADERS = ['Waktu Daftar'].concat(FIELDS.map((f) => f[1]), ['Bahasa Form']);

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot terisi = bot. Balas "ok" agar bot tidak mencoba lagi, tapi jangan simpan.
    if (data.website) return jsonResponse({ ok: true });

    const invalid = validate(data);
    if (invalid.length > 0) return jsonResponse({ ok: false, error: 'invalid', fields: invalid });

    appendRegistration(data);
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error('Pendaftaran gagal diproses', err);
    return jsonResponse({ ok: false, error: 'server' });
  }
}

/** Mengembalikan daftar kunci field yang tidak valid. */
function validate(data) {
  return FIELDS.filter(([key, , required, pattern]) => {
    const value = String(data[key] || '').trim();
    if (value === '') return required;
    if (value.length > MAX_LENGTH) return true;
    return pattern ? !pattern.test(value) : false;
  }).map(([key]) => key);
}

function appendRegistration(data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(LOCK_TIMEOUT_MS);
  try {
    const sheet = getSheet();
    const row = [new Date()].concat(
      FIELDS.map(([key]) => asText(data[key])),
      [asText(data.locale)],
    );
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const existing = spreadsheet.getSheetByName(SHEET_NAME);
  if (existing) return existing;

  const sheet = spreadsheet.insertSheet(SHEET_NAME);
  sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  return sheet;
}

/**
 * Simpan sebagai teks: awalan apostrof menjaga angka 0 di depan (NIK, HP)
 * dan mencegah isian diperlakukan sebagai rumus (=, +, -, @).
 */
function asText(value) {
  const text = String(value == null ? '' : value).trim().slice(0, MAX_LENGTH);
  return text === '' ? '' : "'" + text;
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

/** Jalankan sekali dari editor Apps Script untuk membuat sheet & memberi izin. */
function setup() {
  getSheet();
}
