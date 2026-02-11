const fs = require("fs")

let handler = async (m, { mikasa, Kadokun, reply, text }) => {
if (!Kadokun) return reply(global.mess.owner)
if (!text) return reply("namafile plugins nya")
if (!text.endsWith(".js")) return reply("Nama file harus berformat .js")
if (!fs.existsSync("./plugins/" + text.toLowerCase())) return reply("File plugins tidak ditemukan!")
let res = await fs.readFileSync("./plugins/" + text.toLowerCase())
return reply(`${res.toString()}`)
}

handler.command = ["getp", "gp", "getplugins", "getplugin"]

module.exports = handler