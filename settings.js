const fs = require('fs')
const chalk = require('chalk')

// ──「 Set Pairing 」── \\
global.pairingbot = '6287840494456'
global.custompairing = 'MIKASAAA' //8 huruf no spasi

// ──「 Set Bot 」── \\
global.ownernumber = "6287781287196"
global.ownername = "Kadokun"
global.botname = "Mikasa"
global.botNumber = "6287840494456"
global.foother = "Kadokun Never give up."
global.newslettername = "© Kadokun Beyond The Clouds"
global.idch = "120363404915600433@newsletter"

// ──「 Set Media 」── \\
global.website = "https://api.acodex.my.id/"
global.thumbnail = "https://raw.githubusercontent.com/kadomatcha/Uploader-File/main/uploads/file_1770799230562.jpeg" //foto menu
global.thumbreply = "https://files.catbox.moe/k271dx.jpg" //foto reply

// ──「 Set Message 」── \\
global.mess = {
 admin: "Maaf hanya untuk admin groups",
 botAdmin: "Maaf bot harus dijadikan admin",
 owner: "Maaf hanya untuk owners bot",
 group: "Maaf hanya dapat digunakan di dalam group",
 private: "Silahkan gunakan fitur di private chat",
 premium: "Maaf ini fitur khusus user premium"
}

global.closeMsgInterval = 30; // 30 menit. maksimal 60 menit, minimal 1 menit
global.backMsgInterval = 2; // 2 jam. maksimal 24 jam, minimal 1 jam

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})