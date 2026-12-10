import type { Locale } from "@/i18n/dictionaries";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocumentContent {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
  contactPrompt: string;
}

export const supportEmail = "support@example.com";

export const publicContent: Record<
  Locale,
  {
    navigation: {
      home: string;
      terms: string;
      privacy: string;
      contact: string;
    };
    terms: LegalDocumentContent;
    privacy: LegalDocumentContent;
    contact: {
      title: string;
      intro: string;
      mockNotice: string;
      emailLabel: string;
    };
  }
> = {
  en: {
    navigation: {
      home: "Home",
      terms: "Terms",
      privacy: "Privacy",
      contact: "Contact",
    },
    terms: {
      title: "Terms of Service",
      lastUpdated: "Last updated: December 10, 2026",
      intro:
        "These terms describe your use of Skriptor, a service for uploading audio, generating machine-assisted transcripts, and editing or exporting those transcripts. By using Skriptor, you agree to these terms.",
      sections: [
        {
          heading: "Accounts",
          paragraphs: [
            "Some features require an account. Email accounts must verify their email address before accessing protected features. Keep your sign-in details secure and tell us if you believe someone has accessed your account without permission.",
          ],
        },
        {
          heading: "Audio and other content you provide",
          paragraphs: [
            "You keep ownership of the audio, text, and other material you submit. You are responsible for having the rights and permissions needed to upload and process that material, including any required permission from people whose voices are recorded.",
            "You give Skriptor permission to store and process submitted audio and related settings only as needed to provide the transcription, editing, export, and support features you request. This does not transfer ownership of your content to Skriptor.",
          ],
        },
        {
          heading: "Automated results",
          paragraphs: [
            "Transcripts, timestamps, summaries, language detection, and speaker labels are generated or assisted by automated models. They can be incomplete or incorrect. Review results before relying on them; Skriptor does not guarantee a particular accuracy level or that results are suitable for a specific purpose.",
          ],
        },
        {
          heading: "Acceptable use",
          paragraphs: [
            "Do not use Skriptor to break the law, infringe another person's rights, upload material you are not authorized to process, interfere with the service, or attempt to access another user's account or data.",
          ],
        },
        {
          heading: "Content deletion and account requests",
          paragraphs: [
            "You can delete individual transcriptions from the application. This removes the transcription record and its segments and asks the configured object storage to delete the associated audio. If that storage request fails, the audio may remain until it is removed separately.",
            "You can permanently delete your account from Settings. This removes your account, linked sign-in records, preferences, transcriptions, segments, and associated audio from the application. Deletion may be paused while a transcription is processing or if stored audio cannot be removed; you can try again after the issue is resolved.",
          ],
        },
        {
          heading: "Service changes and availability",
          paragraphs: [
            "Features and availability may change as Skriptor is developed. The service is provided without a promise of uninterrupted availability or error-free automated results. Nothing in these terms limits rights that cannot be limited under applicable law.",
          ],
        },
      ],
      contactPrompt:
        "Questions about these terms? Contact us using the temporary support details.",
    },
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "Last updated: December 10, 2026",
      intro:
        "This notice describes how the current Skriptor application handles information when you create an account, upload audio, or use its transcription features. The support contact shown below is mock data and must be replaced before launch.",
      sections: [
        {
          heading: "Information the service handles",
          bullets: [
            "Account information such as your name, email address, account identifiers, verification state, and authentication records. Session records can include an IP address and browser user-agent.",
            "Audio you upload or record, its filename and technical metadata, and transcription choices such as language, mode, speaker identification, and speaker count.",
            "Generated transcripts, timestamps, summaries, speaker labels, and edits you save.",
            "Preferences such as theme, language, and transcription defaults.",
            "If you start an upload while signed out, the selected audio file is temporarily kept in this browser's IndexedDB so it can be submitted after sign-up. It is cleared after a successful submission; if submission fails, it remains available for retry until cleared by the app or browser site-data controls.",
          ],
        },
        {
          heading: "How information is used",
          paragraphs: [
            "The service uses this information to authenticate users, send verification and password-reset emails, receive and process audio, save and display transcription history, support editing and exports, maintain user preferences, protect the service, and respond to support requests.",
          ],
        },
        {
          heading: "Processing and service providers",
          paragraphs: [
            "Audio and transcription records are stored using the database and S3-compatible object storage configured for the deployment. A Skriptor worker downloads audio through a time-limited link and runs WhisperX processing. When speaker identification is requested, the worker also loads a diarization model; model files may be obtained from Hugging Face. The worker code performs transcription on the worker rather than sending audio to a hosted transcription API.",
            "The application uses Redis for authentication support and job-queue operations, Resend to deliver account emails, and Google if you choose Google sign-in. The hosting, database, storage, and infrastructure providers depend on how the service is deployed and may process data to operate their services.",
          ],
        },
        {
          heading: "Cookies and browser storage",
          paragraphs: [
            "Skriptor uses authentication cookies to maintain sign-in sessions and a language-preference cookie. The theme control may store your theme preference in browser storage. The signed-out upload flow uses IndexedDB for the pending audio file as described above.",
          ],
        },
        {
          heading: "Retention and deletion",
          paragraphs: [
            "The application has no automatic transcription-retention period configured. Transcription records and audio remain associated with your account until deleted or otherwise removed by the service operator.",
            "Deleting an account in Settings removes its account and authentication records, preferences, transcriptions, segments, associated audio objects, and queued transcription jobs. Deletion stops if a transcription is actively processing or stored audio cannot be removed, and you can retry it. Copies already exported or downloaded, browser-local pending uploads, and provider or infrastructure backups are not removed by this action and may remain under the relevant provider's retention policies.",
          ],
        },
        {
          heading: "Your choices and requests",
          paragraphs: [
            "You can update profile details and preferences in the application, delete individual transcriptions, or delete your account from Settings. You may also contact support to request access, correction, or deletion of other personal information, subject to applicable law and the service's ability to verify your request.",
          ],
        },
      ],
      contactPrompt:
        "For privacy questions or requests, use the temporary support contact. Do not send sensitive information to the placeholder address.",
    },
    contact: {
      title: "Contact Skriptor",
      intro:
        "For help with an account, transcription, or privacy request, email Skriptor support.",
      mockNotice:
        "Temporary mock contact: this example.com address is a placeholder and will not reach Skriptor. Replace it before launch.",
      emailLabel: "Email support",
    },
  },
  id: {
    navigation: {
      home: "Beranda",
      terms: "Ketentuan",
      privacy: "Privasi",
      contact: "Kontak",
    },
    terms: {
      title: "Ketentuan Layanan",
      lastUpdated: "Terakhir diperbarui: 10 Desember 2026",
      intro:
        "Ketentuan ini menjelaskan penggunaan Skriptor, layanan untuk mengunggah audio, membuat transkrip dengan bantuan model otomatis, serta mengedit atau mengekspor transkrip. Dengan menggunakan Skriptor, Anda menyetujui ketentuan ini.",
      sections: [
        {
          heading: "Akun",
          paragraphs: [
            "Beberapa fitur memerlukan akun. Akun email harus memverifikasi alamat email sebelum mengakses fitur yang dilindungi. Jaga keamanan informasi masuk Anda dan beri tahu kami jika Anda menduga akun diakses tanpa izin.",
          ],
        },
        {
          heading: "Audio dan konten yang Anda berikan",
          paragraphs: [
            "Anda tetap memiliki audio, teks, dan materi lain yang Anda kirimkan. Anda bertanggung jawab memastikan memiliki hak dan izin yang diperlukan untuk mengunggah dan memproses materi tersebut, termasuk izin yang diperlukan dari orang yang suaranya direkam.",
            "Anda memberi Skriptor izin untuk menyimpan dan memproses audio serta pengaturan terkait hanya sejauh diperlukan untuk menyediakan fitur transkripsi, pengeditan, ekspor, dan dukungan yang Anda minta. Skriptor tidak mengambil alih kepemilikan konten Anda.",
          ],
        },
        {
          heading: "Hasil otomatis",
          paragraphs: [
            "Transkrip, penanda waktu, ringkasan, deteksi bahasa, dan label pembicara dibuat atau dibantu oleh model otomatis. Hasilnya dapat tidak lengkap atau keliru. Periksa hasil sebelum mengandalkannya; Skriptor tidak menjamin tingkat akurasi tertentu atau kesesuaian hasil untuk tujuan tertentu.",
          ],
        },
        {
          heading: "Penggunaan yang diperbolehkan",
          paragraphs: [
            "Jangan gunakan Skriptor untuk melanggar hukum atau hak orang lain, mengunggah materi yang tidak berwenang Anda proses, mengganggu layanan, atau mencoba mengakses akun maupun data pengguna lain.",
          ],
        },
        {
          heading: "Penghapusan konten dan permintaan akun",
          paragraphs: [
            "Anda dapat menghapus transkripsi satu per satu dari aplikasi. Tindakan ini menghapus catatan transkripsi dan segmennya serta meminta penyimpanan objek yang dikonfigurasi untuk menghapus audio terkait. Jika permintaan penyimpanan gagal, audio mungkin masih tersimpan sampai dihapus secara terpisah.",
            "Anda dapat menghapus akun secara permanen dari Pengaturan. Tindakan ini menghapus akun, catatan masuk, preferensi, transkripsi, segmen, dan audio terkait dari aplikasi. Penghapusan dapat tertunda saat transkripsi sedang diproses atau audio tidak dapat dihapus; Anda dapat mencoba lagi setelah masalah teratasi.",
          ],
        },
        {
          heading: "Perubahan dan ketersediaan layanan",
          paragraphs: [
            "Fitur dan ketersediaan dapat berubah seiring pengembangan Skriptor. Layanan disediakan tanpa janji ketersediaan tanpa gangguan atau hasil otomatis yang bebas kesalahan. Ketentuan ini tidak membatasi hak yang tidak dapat dibatasi menurut hukum yang berlaku.",
          ],
        },
      ],
      contactPrompt:
        "Ada pertanyaan tentang ketentuan ini? Hubungi kami menggunakan informasi dukungan sementara.",
    },
    privacy: {
      title: "Kebijakan Privasi",
      lastUpdated: "Terakhir diperbarui: 10 Desember 2026",
      intro:
        "Pemberitahuan ini menjelaskan cara aplikasi Skriptor saat ini menangani informasi ketika Anda membuat akun, mengunggah audio, atau menggunakan fitur transkripsi. Kontak dukungan di bawah adalah data contoh dan harus diganti sebelum peluncuran.",
      sections: [
        {
          heading: "Informasi yang ditangani layanan",
          bullets: [
            "Informasi akun seperti nama, alamat email, pengenal akun, status verifikasi, dan catatan autentikasi. Catatan sesi dapat mencakup alamat IP dan user-agent browser.",
            "Audio yang Anda unggah atau rekam, nama file dan metadata teknisnya, serta pilihan transkripsi seperti bahasa, mode, identifikasi pembicara, dan jumlah pembicara.",
            "Transkrip, penanda waktu, ringkasan, label pembicara, dan perubahan yang Anda simpan.",
            "Preferensi seperti tema, bahasa, dan pengaturan transkripsi default.",
            "Jika Anda memulai unggahan saat belum masuk, file audio yang dipilih disimpan sementara di IndexedDB browser ini agar dapat dikirim setelah pendaftaran. File dihapus setelah pengiriman berhasil; jika pengiriman gagal, file tetap tersedia untuk dicoba kembali sampai dihapus oleh aplikasi atau pengaturan data situs di browser.",
          ],
        },
        {
          heading: "Cara informasi digunakan",
          paragraphs: [
            "Informasi digunakan untuk mengautentikasi pengguna, mengirim email verifikasi dan pengaturan ulang kata sandi, menerima dan memproses audio, menyimpan serta menampilkan riwayat transkripsi, mendukung pengeditan dan ekspor, menyimpan preferensi pengguna, melindungi layanan, dan menanggapi permintaan dukungan.",
          ],
        },
        {
          heading: "Pemrosesan dan penyedia layanan",
          paragraphs: [
            "Audio dan catatan transkripsi disimpan menggunakan database dan penyimpanan objek kompatibel S3 yang dikonfigurasi untuk penerapan layanan. Worker Skriptor mengunduh audio melalui tautan sementara dan menjalankan pemrosesan WhisperX. Jika identifikasi pembicara diminta, worker juga memuat model diarization; file model dapat diperoleh dari Hugging Face. Kode worker memproses transkripsi di worker, bukan mengirim audio ke API transkripsi yang dihosting pihak lain.",
            "Aplikasi menggunakan Redis untuk dukungan autentikasi dan antrean pekerjaan, Resend untuk mengirim email akun, serta Google jika Anda memilih masuk dengan Google. Penyedia hosting, database, penyimpanan, dan infrastruktur bergantung pada penerapan layanan dan dapat memproses data untuk menjalankan layanannya.",
          ],
        },
        {
          heading: "Cookie dan penyimpanan browser",
          paragraphs: [
            "Skriptor menggunakan cookie autentikasi untuk mempertahankan sesi masuk dan cookie preferensi bahasa. Kontrol tema dapat menyimpan preferensi tema di penyimpanan browser. Alur unggahan sebelum masuk menggunakan IndexedDB untuk menyimpan audio sementara seperti dijelaskan di atas.",
          ],
        },
        {
          heading: "Penyimpanan dan penghapusan",
          paragraphs: [
            "Aplikasi belum mengonfigurasi masa retensi otomatis untuk transkripsi. Catatan transkripsi dan audio tetap terkait dengan akun Anda sampai dihapus atau dihapus oleh operator layanan.",
            "Menghapus akun dari Pengaturan menghapus catatan akun dan autentikasi, preferensi, transkripsi, segmen, objek audio terkait, dan pekerjaan transkripsi yang masih mengantre. Penghapusan dihentikan jika transkripsi sedang diproses atau audio tidak dapat dihapus, dan Anda dapat mencoba lagi. Salinan yang telah diekspor atau diunduh, unggahan sementara di browser, serta cadangan penyedia atau infrastruktur tidak dihapus oleh tindakan ini dan dapat tetap tersimpan sesuai kebijakan retensi penyedia terkait.",
          ],
        },
        {
          heading: "Pilihan dan permintaan Anda",
          paragraphs: [
            "Anda dapat memperbarui detail profil dan preferensi di aplikasi, menghapus transkripsi satu per satu, atau menghapus akun dari Pengaturan. Anda juga dapat menghubungi dukungan untuk meminta akses, koreksi, atau penghapusan informasi pribadi lainnya, sesuai hukum yang berlaku dan kemampuan layanan untuk memverifikasi permintaan Anda.",
          ],
        },
      ],
      contactPrompt:
        "Untuk pertanyaan atau permintaan privasi, gunakan kontak dukungan sementara. Jangan kirim informasi sensitif ke alamat placeholder.",
    },
    contact: {
      title: "Hubungi Skriptor",
      intro:
        "Untuk bantuan terkait akun, transkripsi, atau permintaan privasi, kirim email ke dukungan Skriptor.",
      mockNotice:
        "Kontak contoh sementara: alamat example.com ini adalah placeholder dan tidak akan menghubungi Skriptor. Ganti sebelum peluncuran.",
      emailLabel: "Email dukungan",
    },
  },
};
