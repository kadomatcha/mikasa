const fs = require("fs")

let handler = async (m, { mikasa, Kadokun, text, reply }) => {
if (!Kadokun) return reply(global.mess.owner)
if (!text) return reply("namafile plugins")
if (!text.endsWith(".js")) return reply("Nama file harus berformat .js")
if (!fs.existsSync("./plugins/" + text.toLowerCase())) return reply("File plugins tidak ditemukan!")
await fs.unlinkSync("./plugins/" + text.toLowerCase())
return reply(`Berhasil menghapus file plugins *${text.toLowerCase()}*`)
}

handler.command = ["delplugins", "delplugin"]

module.exports = handler