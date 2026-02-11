

// ─────「 SET MODULE 」───── \\
require("./settings");
const {
  default: makeWaSocket,
  socket,
  BufferJSON,
  WA_DEFAULT_EPHEMERAL,
  downloadContentFromMessage,
  generateWAMessageFromContent,
  proto,
  generateWAMessageContent,
  generateWAMessage,
  prepareWAMessageMedia,
  areJidsSameUser,
  getContentType,
} = require("@whiskeysockets/baileys");
const { modul } = require("./lib/module");
const { exec } = require("child_process");
const { axios, baileys, chalk, cheerio, FileType, fs, ffmpeg, PhoneNumber, process, moment, ms, util, ytdl,  } = modul;
const os = require('os');
const nou = require('node-os-utils');
const speed = require('performance-now')
const sharp = require('sharp');
const { color, bgcolor } = require("./lib/color");
const { delay } = require("@whiskeysockets/baileys");
const readFile = util.promisify(fs.readFile);
const more = String.fromCharCode(8206);
const readmore = more.repeat(4001);
const path = require("path");

module.exports = mikasa = async (mikasa, m, chatUpdate, store) => {
try {
  async function appenTextMessage(text, chatUpdate) {
    let messages = await generateWAMessage(
      m.chat,
      {
        text: text,
        mentions: m.mentionedJid,
      },
      {
        userJid: mikasa.user.id,
        quoted: m.quoted && m.quoted.fakeObj,
      },
    );
    messages.key.fromMe = areJidsSameUser(m.sender, mikasa.user.id);
    messages.key.id = m.key.id;
    messages.pushName = m.pushName;
    if (m.isGroup) messages.participant = m.sender;
    let msg = {
      ...chatUpdate,
      messages: [proto.WebMessageInfo.fromObject(messages)],
      type: "append",
    };
    mikasa.ev.emit("messages.upsert", msg);
  }
  const { type, quotedMsg, mentioned, now, fromMe } = m;
  let body =
    m.mtype === "interactiveResponseMessage"
      ? JSON.parse(
          m.message.interactiveResponseMessage.nativeFlowResponseMessage
            .paramsJson,
        ).id
      : m.mtype === "conversation"
        ? m.message.conversation
        : m.mtype == "imageMessage"
          ? m.message.imageMessage.caption
          : m.mtype == "videoMessage"
            ? m.message.videoMessage.caption
            : m.mtype == "extendedTextMessage"
              ? m.message.extendedTextMessage.text
              : m.mtype == "buttonsResponseMessage"
                ? m.message.buttonsResponseMessage.selectedButtonId
                : m.mtype == "listResponseMessage"
                  ? m.message.listResponseMessage.singleSelectReply
                      .selectedRowId
                  : m.mtype == "templateButtonReplyMessage"
                    ? m.message.templateButtonReplyMessage.selectedId
                    : m.mtype == "messageContextInfo"
                      ? m.message.buttonsResponseMessage?.selectedButtonId ||
                        m.message.listResponseMessage?.singleSelectReply
                          .selectedRowId ||
                        m.text
                      : m.mtype === "editedMessage"
                        ? m.message.editedMessage.message.protocolMessage
                            .editedMessage.extendedTextMessage
                          ? m.message.editedMessage.message.protocolMessage
                              .editedMessage.extendedTextMessage.text
                          : m.message.editedMessage.message.protocolMessage
                              .editedMessage.conversation
                        : "";

// ─────「 SET FILE 」───── \\
const {
  clockString,
  parseMention,
  formatp,
  isUrl,
  sleep,
  runtime,
  getBuffer,
  jsonformat,
  format,
  capital,
  reSize,
  generateProfilePicture,
  getGroupAdmins
} = require("./lib/myfunc");

const premium = JSON.parse(fs.readFileSync("./database/premium.json"))

// ─────「 SET BOT - ADMIN - OWNER 」───── \\
  const budy = (typeof m.text === 'string') ? m.text : '';
  const prefixRegex = /^[°zZ#$@*+,.?=''():√%!¢£¥€π¤ΠΦ_&><`™©®Δ^βα~¦|/\\©^]/;
  const prefix = prefixRegex.test(body) ? body.match(prefixRegex)[0] : '.';
  const isCmd = body && typeof body === 'string' ? body.startsWith(prefix) : false;
  const command = isCmd ? body.slice(prefix.length).trim().split(' ').shift().toLowerCase() : '';
  const args = body.trim().split(/ +/).slice(1)
  const chath = body;
  const pes = body;
  const content = JSON.stringify(m.message);
  const from = m.key.remoteJid;
  const botNumber = await mikasa.decodeJid(mikasa.user.id);
  const Kadokun = m.sender === global.ownernumber.replace(/[^0-9]/g, "") + "@s.whatsapp.net";
  const pushname = m.pushName || "Nothing";
  const text = (q = args.join(" "));
  const quoted = m.quoted ? m.quoted : m;
  const mime = (quoted.msg || quoted).mimetype || "";
  const qmsg = quoted.msg || quoted;
  const isMedia = /image|video|sticker|audio/.test(mime);

  const isImage = type == "imageMessage";
  const isVideo = type == "videoMessage";
  const isAudio = type == "audioMessage";
  const isSticker = type == "stickerMessage";
  const isQuotedImage = type === "extendedTextMessage" && content.includes("imageMessage");
  const isQuotedLocation = type === "extendedTextMessage" && content.includes("locationMessage");
  const isQuotedVideo = type === "extendedTextMessage" && content.includes("videoMessage");
  const isQuotedSticker = type === "extendedTextMessage" && content.includes("stickerMessage");
  const isQuotedAudio = type === "extendedTextMessage" && content.includes("audioMessage");
  const isQuotedContact = type === "extendedTextMessage" && content.includes("contactMessage");
  const isQuotedDocument = type === "extendedTextMessage" && content.includes("documentMessage");
  const sender = m.isGroup ? m.key.participant ? m.key.participant : m.participant : m.key.remoteJid;
  const senderNumber = sender.split("@")[0];
  const isGroup = from.endsWith('@g.us')
    
 const groupMetadata = m?.isGroup ? await mikasa.groupMetadata(m.chat).catch(() => ({})) : {};
 const groupName = m?.isGroup ? groupMetadata.subject || '' : '';
 const participants = m?.isGroup ? groupMetadata.participants?.map(p => {
    let admin = null;
    if (p.admin === 'superadmin') admin = 'superadmin';
    if (p.admin === 'admin') admin = 'admin';
    return {
        jid: p.jid || null,
        admin
    };
}) || [] : [];
 const groupOwner = m?.isGroup ? participants.find(p => p.admin === 'superadmin')?.jid || '' : '';
 const groupAdmins = participants
    .filter(p => p.admin === 'admin' || p.admin === 'superadmin')
    .map(p => p.jid);
 const isBotAdmins = m?.isGroup ? groupAdmins.includes(botNumber + `@s.whatsapp.net`) : false;
 const isAdmins = m?.isGroup ? groupAdmins.includes(m.sender) : false;
 const isGroupOwner = m?.isGroup ? groupOwner === m.sender : false;

  const isPremium = premium.includes(m.sender)
  const mentionUser = [ ...new Set([ ...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : []), ]), ];
  const mentionByTag = type == "extendedTextMessage" && m.message.extendedTextMessage.contextInfo != null ? m.message.extendedTextMessage.contextInfo.mentionedJid : [];
  const mentionByReply = type == "extendedTextMessage" && m.message.extendedTextMessage.contextInfo != null ? m.message.extendedTextMessage.contextInfo.participant || "" : "";
  const numberQuery = q.replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net";
  const usernya = mentionByReply ? mentionByReply : mentionByTag[0];
  const Input = mentionByTag[0] ? mentionByTag[0] : mentionByReply ? mentionByReply : q ? numberQuery : false;

// ─────「 CONSOLE 」───── \\
if (isCmd) {
const from = m.key.remoteJid
const chatType = from.endsWith("@g.us") ? "Group" : "Private"
console.log(
chalk.blue.bold("Messages Detected 🚀"), 
chalk.white.bold("\n▢ Command :"), chalk.white.bold(`${prefix+command}`), 
chalk.white.bold("\n▢ Pengirim :"), chalk.white.bold(`${sender}`), 
chalk.white.bold("\n▢ Name :"), chalk.white.bold(`${pushname}`), 
chalk.white.bold("\n▢ Chat Type :"), chalk.white.bold(`${chatType}\n\n`)
   )
}

// ─────「 SET REPLY 」───── \\
async function reply(teks) {
mikasa.sendMessage(m.chat, {
text: teks,
contextInfo: {
mentionedJid: [m.sender],
externalAdReply: {
title: `© ${global.botname}`,
body: `${global.foother}`,
thumbnailUrl: global.thumbreply,
sourceUrl: `${global.website}`,
renderLargerThumbnail: false,
}}}, { quoted: m })}

//menghapus statusMention di Group TagSw
if (m.mtype.includes("groupStatusMentionMessage") && m.isGroup) {
await mikasa.deleteMessage(m.chat, m.key);
}

// ─────「 SET FUNCTION 」───── \\
// Function Public / Self
if (!mikasa.public && !m.key.fromMe && !global.ownernumber.includes(m.sender.split("@")[0])) {
  return;
}

  // Function DellCase
async function dellCase(filePath, caseNameToRemove) {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Terjadi kesalahan:', err);
            return;
        }

        const regex = new RegExp(`case\\s+'${caseNameToRemove}':[\\s\\S]*?break`, 'g');
        const modifiedData = data.replace(regex, '');

        fs.writeFile(filePath, modifiedData, 'utf8', (err) => {
            if (err) {
                console.error('Terjadi kesalahan saat menulis file:', err);
                return;
            }

            console.log(`Teks dari case '${caseNameToRemove}' telah dihapus dari file.`);
        });
    });
}

// ─────「 SET PLUGINS 」───── \\
    const pluginsLoader = async (directory) => {
      let plugins = [];
      const folders = fs.readdirSync(directory);
      folders.forEach((file) => {
        const filePath = path.join(directory, file);
        if (filePath.endsWith(".js")) {
          try {
            const resolvedPath = require.resolve(filePath);
            if (require.cache[resolvedPath]) {
              delete require.cache[resolvedPath];
            }
            const plugin = require(filePath);
            plugins.push(plugin);
          } catch (error) {
            console.log(`Error loading plugin at ${filePath}:`, error);
          }
        }
      });
      return plugins;
    };

    let pluginsDisable = true;
    const plugins = await pluginsLoader(path.resolve(__dirname, "plugins"));
    const plugn = { mikasa, prefix, command, reply, text, isGroup: m.isGroup, Kadokun, sender, senderNumber, pushname, args, runtime, formatp, sleep, getBuffer, isBotAdmins, isAdmins, isPremium };
    for (let plugin of plugins) {
      if (plugin.command.find((e) => e == command.toLowerCase())) {
        pluginsDisable = false;
        if (typeof plugin !== "function") return;
        await plugin(m, plugn);
      }
    }
    if (!pluginsDisable) return;
  
// ─────「 SETTING CASE 」───── \\
switch (command) {

case "allmenu":
case "menu":{
let mbut = `
Hi, @${sender.split("@")[0]}
I am ${global.botname}, created using the Javascript language type commonjs, I was developed by ${global.ownername}

*▢ Information*
- Nama : ${pushname}
- Tag : @${sender.split("@")[0]}
- Status : ${mikasa.public ? "Public" : "Self"}
- Owner : @${global.ownernumber}

\`▢ Plugins Feature\`
 ├─ ${prefix}clearsessions
 ├─ ${prefix}addplugins
 ├─ ${prefix}delplugins
 ├─ ${prefix}getplugins
 ├─ ${prefix}listplugins
 └─  ${prefix}saveplugins
 
 \`▢ Case Feature\`
 ├─ ${prefix}self/public
 ├─ ${prefix}addprem
 ├─ ${prefix}delprem
 ├─ ${prefix}addcase
 ├─ ${prefix}delcase
 ├─ ${prefix}runtime
 ├─ ${prefix}hidetag
 └─ ${prefix}kick
`
mikasa.sendMessage(m.chat, {
document: fs.readFileSync("./package.json"),
fileName: `${global.botname}`,
mimetype: "application/pdf",
fileLength: 99999,
pageCount: 666,
caption: mbut,
contextInfo: {
forwardingScore: 999,
isForwarded: true,
mentionedJid: [m.sender],
forwardedNewsletterMessageInfo: {
newsletterName: `${global.newslettername}`,
newsletterJid: `${global.idch}`,
},
externalAdReply: {  
title: `© Simple Bot - ${global.botname}`, 
body: global.foother,
thumbnailUrl: global.thumbnail,
sourceUrl: global.website, 
mediaType: 1,
renderLargerThumbnail: true
}
}
}, { quoted: m })
};
break


// ───────「 CASE FEATURES 」─────── \\
case 'self': {
if (!Kadokun) return reply(mess.owner)
mikasa.public = false
reply('Sukses Change To Self Mode')
}
break

case 'public': {
if (!Kadokun) return reply(mess.owner)
mikasa.public = true
reply('Sukses Change To Public Mode')
}
break

case "addprem": {
if (!Kadokun) return
if (!args[0]) return reply(`Penggunaan ${prefix+command} nomor\nContoh ${prefix+command} ${global.ownernumber}`)
let prrkek = q.split("|")[0].replace(/[^0-9]/g, '') + `@s.whatsapp.net`
let ceknya = await mikasa.onWhatsApp(prrkek)
if (ceknya.length == 0) return reply(`Masukkan Nomor Yang Valid Dan Terdaftar Di WhatsApp!!!`)
premium.push(prrkek)
fs.writeFileSync("./database/premium.json", JSON.stringify(premium))
reply(`Successfully Added ${prrkek} To Database`)
}
break

case "delprem": {
if (!Kadokun) return
if (!args[0]) return reply(`Penggunaan ${prefix+command} nomor\nContoh ${prefix+command} ${global.ownernumber}`)
let ya = q.split("|")[0].replace(/[^0-9]/g, '') + `@s.whatsapp.net`
let unp = premium.indexOf(ya)
premium.splice(unp, 1)
fs.writeFileSync("./database/premium.json", JSON.stringify(premium))
reply(`Successfully Removed ${ya} From Database`)
}
break

case 'addcase': {
if (!Kadokun) return reply(mess.owner)
if (!text) return reply('Where is the code case');
const fs = require('fs');
const namaFile = './case.js';
const caseBaru = `${text}`;
fs.readFile(namaFile, 'utf8', (err, data) => {
if (err) {
console.error('An error occurred while reading the file:', err);
return;
}
const posisiAwalGimage = data.indexOf("case 'addcase':");

if (posisiAwalGimage !== -1) {
const kodeBaruLengkap = data.slice(0, posisiAwalGimage) + '\n' + caseBaru + '\n' + data.slice(posisiAwalGimage);
fs.writeFile(namaFile, kodeBaruLengkap, 'utf8', (err) => {
if (err) {
reply('An error occurred while reading the file:', err);
} else {
reply('New case added successfully.');
}
});
} else {
reply('Cannot add case in file.');
}
});
}
break

case 'delcase': {
if (!Kadokun) return reply(mess.owner)
if (!q) return reply('Enter the name of the case to be deleted.')

dellCase('./case.js', q)
reply(`*Dellcase Successfully*\n\n© Dellcase By ${global.namabot}`)
}
break

case "ping": case "runtime": {
let timestamp = speed();
let latensi = speed() - timestamp;
let tio = await nou.os.oos();
var tot = await nou.drive.info();
let respon = `*—Informasi Server Vps 🖥️*
- *Platform :* ${nou.os.type()}
- *Total Ram :* ${formatp(os.totalmem())}
- *Total Disk :* ${tot.totalGb} GB
- *Total Cpu :* ${os.cpus().length} Core
- *Runtime Vps :* ${runtime(os.uptime())}

*—Informasi Server Panel 🌐*
- *Respon Speed :* ${latensi.toFixed(4)} detik
- *Runtime Bot :* ${runtime(process.uptime())}`
await reply(respon)
}
break

case "h":
case "hidetag": {
if (!m.isGroup) return reply(mess.group)
if (!isAdmins && !Kadokun) return reply(mess.admin)
if (m.quoted) {
mikasa.sendMessage(m.chat, {
forward: m.quoted.fakeObj,
mentions: participants.map(a => a.id)
})
}
if (!m.quoted) {
mikasa.sendMessage(m.chat, {
text: q ? q : '',
mentions: participants.map(a => a.id)
}, { quoted: m })
}
}
break

case 'kick': case 'dor': {
if (!isGroup) return reply(mess.group)
if (!Kadokun && !isAdmins) return reply(mess.admin)
if (text || m.quoted) {
const input = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text ? text.replace(/[^0-9]/g, "") + "@s.whatsapp.net" : false
var onWa = await mikasa.onWhatsApp(input.split("@")[0])
if (onWa.length < 1) return reply("Nomor tidak terdaftar di whatsapp")
const res = await mikasa.groupParticipantsUpdate(m.chat, [input], 'remove')
await reply(`Berhasil mengeluarkan ${input.split("@")[0]} dari grup ini`)
} else {
return reply("@tag/reply orangnya yang mau di kick")
}
}
break

// ─────「 BATAS CASE - SET EVAL 」───── \\
default:
if (budy.startsWith('=>')) {
if (!Kadokun) return

function Return(sul) {
sat = JSON.stringify(sul, null, 2)
bang = util.format(sat)
if (sat == undefined) {
bang = util.format(sul)
}
return m.reply(bang)
}
try {
m.reply(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
} catch (e) {
m.reply(String(e))
}
}

if (budy.startsWith('>')) {
if (!Kadokun) return;
try {
let evaled = await eval(budy.slice(2));
if (typeof evaled !== 'string') evaled = require('util').inspect(evaled);
await m.reply(evaled);
} catch (err) {
m.reply(String(err));
}
}

if (budy.startsWith('$')) {
if (!Kadokun) return
exec(budy.slice(2), (err, stdout) => {
if (err) return m.reply(`${err}`)
if (stdout) return m.reply(stdout)
})
}

}
} catch (err) {
console.log(util.format(err))
let e = String(err)
mikasa.sendMessage(`${global.ownernumber}` + "@s.whatsapp.net", {
text: `*[ NOTICE ]* : Ada Yang Error Nih! Di Bagian :\n` + util.format(e),
contextInfo: {
forwardingScore: 9999999,
isForwarded: true
}
})
}
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})