/**
 * Command groups — konsolidasi banyak command jadi satu command + subcommand.
 *
 * Tujuan: Discord hanya menghitung command TOP-LEVEL (batas 100 global).
 * Dengan menggabungkan fitur sejenis jadi subcommand, jumlah command yang
 * diregistrasi turun drastis tanpa mengubah kode fitur itu sendiri.
 *
 * Cara kerja (lihat commandGroupLoader.js):
 * - File command TIDAK dipindah/diubah; tiap child tetap punya data + execute sendiri.
 * - Runtime membuat command "parent" berisi subcommand/subcommand-group dari child.
 * - Saat dipanggil, parent meneruskan eksekusi ke child yang sesuai
 *   (permission & abuse-protection child tetap ditegakkan).
 *
 * Aturan yang dijaga:
 * - `base`  : command yang sudah punya subcommand sendiri dan dipakai sebagai
 *             wadah parent (subcommand-nya tetap dipertahankan).
 * - `members`: command yang digabung ke dalam parent.
 *
 * Catatan: command yang memakai SUBCOMMAND GROUP (mis. musicstatus) atau yang
 * di-hardcode di alur autocomplete (mis. apply/app-admin) sengaja TIDAK
 * digabung. Loader otomatis membiarkan child seperti itu tetap top-level.
 */

export const commandGroups = [
  {
    name: 'economy',
    description: 'Ekonomi server — coin, shop, pekerjaan, judi, dan papan peringkat',
    base: 'economy', // sudah punya subcommand "dashboard"
    members: [
      'balance', 'beg', 'buy', 'crime', 'daily', 'deposit', 'eleaderboard',
      'expireitem', 'fish', 'fishdex', 'gamble', 'give', 'inventory', 'mine',
      'netting', 'pay', 'rob', 'servertransfer', 'shop', 'slut', 'undo',
      'use', 'withdraw', 'work',
    ],
  },
  {
    name: 'mod',
    description: 'Alat moderasi — ban, kick, peringatan, purge, dan automod',
    members: [
      'ban', 'kick', 'unban', 'timeout', 'untimeout', 'warn', 'warnings',
      'cases', 'purge', 'lock', 'unlock', 'say', 'dm', 'massban', 'masskick',
      'automod', 'usernotes',
    ],
  },
  {
    name: 'utility',
    description: 'Alat utilitas — info pengguna/server, cuaca, dan laporan',
    members: ['firstmsg', 'serverinfo', 'weather', 'wipedata', 'userinfo', 'report'],
  },
  {
    name: 'tools',
    description: 'Alat sehari-hari — kalkulator, waktu, hitung mundur, dan pembuat embed',
    members: ['calculate', 'countdown', 'embedbuilder', 'time'],
  },
  {
    name: 'fun',
    description: 'Hiburan & game — menghitung, tebak gambar, dan truth or dare',
    members: ['count', 'tebakgambar', 'truthordare'],
  },
  {
    name: 'giveaway',
    description: 'Buat dan kelola giveaway',
    members: ['gcreate', 'gend', 'gdelete', 'greroll'],
  },
  {
    name: 'ticket',
    description: 'Sistem tiket dukungan',
    base: 'ticket', // sudah punya subcommand "setup", "dashboard"
    members: ['claim', 'close', 'priority'],
  },
  {
    name: 'verification',
    description: 'Sistem verifikasi server',
    base: 'verification', // sudah punya subcommand "setup", "remove", "dashboard"
    members: ['verify', 'autoverify'],
  },
  {
    name: 'welcome',
    description: 'Pesan welcome, goodbye, ban, dan booster plus auto-role',
    base: 'welcome', // sudah punya subcommand "dashboard"
    members: ['autorole'],
  },
  {
    name: 'boosterrole',
    description: 'Role kustom untuk Server Booster',
    // Command "boosterrole" diserap jadi subcommand "message"
    // (lihat __groupSubcommandName pada file-nya) → "/boosterrole message".
    members: ['boosterrole'],
  },
  {
    name: 'notify',
    description: 'Notifikasi TikTok live/video',
    // Tiap member adalah command mandiri yang diserap jadi subcommand /notify.
    // 'notifysetup' menampilkan sebagai "setup" (lihat __groupSubcommandName).
    members: [
      'notifysetup', 'add', 'remove', 'list', 'channel', 'mention',
      'message', 'test', 'status', 'interval', 'toggle',
    ],
  },
];

export default commandGroups;
