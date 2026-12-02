// ====== KONFIGURASI UJIAN (edit file ini saja) ======
window.EXAM_CONFIG = {
  title: "Sumatif Akhir Semester",
  school: "SMK Grafika Bina Media",
  // Link Google Form: buka form > Kirim > ikon "<>" (Sematkan HTML) > salin URL di src="..."
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc6uiWFCfpoPbVhPTv6eEaKvJsj0SpKJP1Ztz0qDDrvhK5Pgw/viewform?usp=header",
  examToken: "MPKK2026",     // token yang dibagikan pengawas ke peserta
  adminPin: "123456",         // PIN pengawas untuk membuka kunci peserta
  durationMinutes: 70,        // durasi ujian
  maxViolations: 2,           // setelah batas ini layar terkunci
  showScoreAfterSubmit: true,
  scoreDisplaySeconds: 60,
  autoFinishOnSubmit: true,   // otomatis selesai saat form terdeteksi terkirim
  // Opsional: URL Google Apps Script (lihat README) untuk merekam log ke Google Sheet
  logEndpoint: "https://script.google.com/macros/s/AKfycbxEhbV6MO7OrbMCCUzye7d7DSqeEWXyayTLlQ2XABkf7gC3OtLtN7gc5lXWP1wEAb-7/exec"
};
