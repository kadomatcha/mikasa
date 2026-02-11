
// ─────「 SET MODULE 」───── \\
require("./settings");
const { default: makeWASocket, downloadContentFromMessage, useMultiFileAuthState, fetchLatestBaileysVersion, DisconnectReason, delay, Browsers, makeCacheableSignalKeyStore, jidDecode } = require('@whiskeysockets/baileys');

const { say } = require("cfonts");
const { modul } = require("./lib/module");
const moment = require("moment-timezone");
const gradient = require("gradient-string");
const { baileys, chalk, fs, FileType, path, pino, PhoneNumber, axios, } = modul;

const { makeInMemoryStore } = require("./lib/store/");
const { tanggal, day, bulan, tahun, weton } = require("./lib/myfunc");
const { color, bgcolor } = require("./lib/color");
const { uncache, nocache } = require("./lib/loader");
const { handleIncomingMessage } = require("./lib/user");
const { smsg, isUrl, generateMessageTag, getBuffer, getSizeMedia, fetchJson, await, sleep, reSize, } = require("./lib/myfunc");

const Pino = require("pino");
const readline = require("readline");
const yargs = require('yargs/yargs')
const _ = require('lodash')
const NodeCache = require("node-cache");
const more = String.fromCharCode(8206);
const readmore = more.repeat(4001);
const prefix = "";
const type = (x) => x?.constructor?.name || (x === null ? "null" : "undefined");
const isStringSame = (x, y) => (Array.isArray(y) ? y.includes(x) : y === x);
const buttonTypes = [];
//=================================================//
var low
try {
low = require('lowdb')
} catch (e) {
low = require('./lib/lowdb')}
const { Low, JSONFile } = low
const mongoDB = require('./lib/mongoDB')

const store = makeInMemoryStore({
logger: pino().child({
level: "silent",
stream: "store",
}),
});
//=================================================//
 // Database
global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse())
global.db = new Low(
/https?:\/\//.test(opts['db'] || '') ?
new cloudDBAdapter(opts['db']) : /mongodb/.test(opts['db']) ?
new mongoDB(opts['db']) :
new JSONFile(`./database/database.json`)
)
global.DATABASE = global.db // Backwards Compatibility
global.loadDatabase = async function loadDatabase() {
if (global.db.READ) return new Promise((resolve) => setInterval(function () { (!global.db.READ ? (clearInterval(this), resolve(global.db.data == null ? global.loadDatabase() : global.db.data)) : null) }, 1 * 1000))
if (global.db.data !== null) return
global.db.READ = true
await global.db.read()
global.db.READ = false
global.db.data = {
users: {},
chats: {},
game: {},
database: {},
settings: {},
setting: {},
others: {},
sticker: {},
...(global.db.data || {})}
global.db.chain = _.chain(global.db.data)}
loadDatabase()
//=================================================//
 // Pairing Bot
let phoneNumber = `${global.pairingbot}`;
const pairingCode = false;
const rl = readline.createInterface({
input: process.stdin,
output: process.stdout,
});
//=================================================//
const question = (text) => {
const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});
return new Promise((resolve) => {
rl.question(text, resolve)
})
};
//=================================================//
async function startsesi() {
const { saveCreds, state } = await useMultiFileAuthState(`./session`);
const msgRetryCounterCache = new NodeCache();
const syncKeys = async () => {
try {
await saveCreds(state.creds);
} catch (err) {
console.error("Key synchronization failed:", err);
}
};
const mikasa = makeWASocket({
logger: pino({
level: "silent"
}),
printQRInTerminal: false,
browser: Browsers.macOS("Safari"),
auth: {
creds: state.creds,
keys: makeCacheableSignalKeyStore(state.keys, Pino({ level: "silent" })),
},
markOnlineOnConnect: false,
generateHighQualityLinkPreview: false,
getMessage: async (key) => {
let jid = jidNormalizedUser(key.remoteJid);
let msg = await store.loadMessage(jid, key.id);
return msg?.message || "";
},
msgRetryCounterCache,
});
syncKeys();
if (store) {
store.bind(mikasa.ev);
}

mikasa.ev.on("creds.update", saveCreds);
if (!mikasa.authState.creds.registered) {
console.log("request pairing code");
const number = phoneNumber;
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
await delay(6000);
const code = await mikasa.requestPairingCode(number, global.custompairing);
console.log(
chalk.black(chalk.bgGreen(`Your Pairing Code : `)),
chalk.black(chalk.white(code)),
);
}
//=================================================//
/*
say(`${global.ownername}`, {
   font: 'block',
   align: 'center',
   gradient: ['red', 'yellow']
});
*/
//=================================================//
mikasa.ev.on("connection.update", async (update) => {
const { connection, lastDisconnect } = update;
if (connection === "connecting") {
console.log(
);
} else if (connection === "close") {
if (
lastDisconnect.error.output.statusCode == DisconnectReason.loggedOut
) {
}
startsesi();
console.log(
);
} else if (connection === "open") {
console.clear()
//bot connect lapor 
console.log(chalk.green.bold(`${global.botname} Successful Connected To WhatsApp!\n\n\n`))
}
});
//=================================================//
mikasa.ev.on("messages.upsert", async (chatUpdate) => {
try {
const kay = chatUpdate.messages[0];
if (!kay.message) return;

// Ekstrak isi pesan (jika ephemeral)
kay.message =
Object.keys(kay.message)[0] === "ephemeralMessage"
? kay.message.ephemeralMessage.message
: kay.message;

const m = smsg(mikasa, kay, store); // Setelah message didecode

// Mode SELF: hanya respon jika dari bot, owner, atau PC list
if (
!mikasa.public &&
!(
kay.key.fromMe ||
(kay.key.participant &&
global.ownernumber.includes(kay.key.participant.split("@")[0])) ||
global.ownernumber.includes(m.sender.split("@")[0])
) &&
chatUpdate.type === "notify"
) {
return;
}
// Cegah proses pesan duplikat
if (kay.key.id.startsWith("BAE5") && kay.key.id.length === 16) return;
 //menghapus statusMention di Group
mikasa.deleteMessage = async (chatId, key) => {
try {
await mikasa.sendMessage(chatId, { delete: key });
console.log(`Pesan dihapus: ${key.id}`);
} catch (error) {
console.error('Gagal menghapus pesan:', error);
}
};
 // Handle pesan masuk biasa
if (
!m.key.fromMe &&
m.key.remoteJid.endsWith("@s.whatsapp.net") &&
m.text
) {
handleIncomingMessage(mikasa, m.key.remoteJid);
}
 // Eksekusi handler utama
require("./case")(mikasa, m, chatUpdate, store);
} catch (err) {
console.error("Error saat memproses pesan:", err);
}
});
mikasa.ev.on("messages.update", async (chatUpdate) => {
for (const { key, update } of chatUpdate) {
if (update.pollUpdates && key.fromMe) {
const pollCreation = await getMessage(key);
if (pollCreation) {
const pollUpdate = await getAggregateVotesInPollMessage({
message: pollCreation,
pollUpdates: update.pollUpdates,
});
var toCmd = pollUpdate.filter((v) => v.voters.length !== 0)[0]?.name;
if (toCmd == undefined) return;
var prefCmd = prefix + toCmd;
mikasa.appenTextMessage(prefCmd, chatUpdate);
}
}
}
});
//=================================================//
mikasa.sendTextWithMentions = async (jid, text, quoted, options = {}) =>
mikasa.sendMessage(
jid,
{
text: text,
contextInfo: {
mentionedJid: [...text.matchAll(/@(\d{0,16})/g)].map(
(v) => v[1] + "@s.whatsapp.net",
),
},
...options,
},
{
quoted,
},
);
//=================================================//
mikasa.decodeJid = (jid) => {
if (!jid) return jid;
if (/:\d+@/gi.test(jid)) {
let decode = jidDecode(jid) || {};
return (
(decode.user && decode.server && decode.user + "@" + decode.server) ||
jid
);
} else return jid;
};
//=================================================//
mikasa.ev.on("contacts.update", (update) => {
for (let contact of update) {
let id = mikasa.decodeJid(contact.id);
if (store && store.contacts)
store.contacts[id] = {
id,
name: contact.notify,
};
}
});
//=================================================//
mikasa.getName = (jid, withoutContact = false) => {
id = mikasa.decodeJid(jid);
withoutContact = mikasa.withoutContact || withoutContact;
let v;
if (id.endsWith("@g.us"))
return new Promise(async (resolve) => {
v = store.contacts[id] || {};
if (!(v.name || v.subject)) v = mikasa.groupMetadata(id) || {};
resolve(
v.name ||
v.subject ||
PhoneNumber("+" + id.replace("@s.whatsapp.net", "")).getNumber(
"international",
),
);
});
else
v =
id === "0@s.whatsapp.net"
? {
id,
name: "WhatsApp",
}
: id === mikasa.decodeJid(mikasa.user.id)
? mikasa.user
: store.contacts[id] || {};
return (
(withoutContact ? "" : v.name) ||
v.subject ||
v.verifiedName ||
PhoneNumber("+" + jid.replace("@s.whatsapp.net", "")).getNumber(
"international",
)
);
};
//=================================================//
mikasa.parseMention = (text = "") => {
return [...text.matchAll(/@([0-9]{5,16}|0)/g)].map(
(v) => v[1] + "@s.whatsapp.net",
);
};
//=================================================//
mikasa.sendContact = async (jid, kon, quoted = "", opts = {}) => {
let list = [];
for (let i of kon) {
list.push({
displayName: await mikasa.getName(i),
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:${await mikasa.getName(i)}\nFN:${await mikasa.getName(i)}\nitem1.TEL;waid=${i}:${i}\nitem1.X-ABLabel:Click here to chat\nitem2.EMAIL;type=INTERNET:${ytname}\nitem2.X-ABLabel:YouTube\nitem3.URL:${socialm}\nitem3.X-ABLabel:GitHub\nitem4.ADR:;;${location};;;;\nitem4.X-ABLabel:Region\nEND:VCARD`,
});
}
mikasa.sendMessage(
jid,
{
contacts: {
displayName: `${list.length} Contact`,
contacts: list,
},
...opts,
},
{
quoted,
},
);
};
//=================================================//
mikasa.setStatus = (status) => {
mikasa.query({
tag: "iq",
attrs: {
to: "@s.whatsapp.net",
type: "set",
xmlns: "status",
},
content: [
{
tag: "status",
attrs: {},
content: Buffer.from(status, "utf-8"),
},
],
});
return status;
};
//=================================================//
mikasa.public = true; //jangan di apa apain ygy
mikasa.sendImage = async (jid, path, caption = "", quoted = "", options) => {
let buffer = Buffer.isBuffer(path)
? path
: /^data:.*?\/.*?;base64,/i.test(path)
? Buffer.from(path.split`,`[1], "base64")
: /^https?:\/\//.test(path)
? await await getBuffer(path)
: fs.existsSync(path)
? fs.readFileSync(path)
: Buffer.alloc(0);
return await mikasa.sendMessage(
jid,
{
image: buffer,
caption: caption,
...options,
},
{
quoted,
},
);
};
//=================================================//
mikasa.sendImageAsSticker = async (jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path)
? path
: /^data:.*?\/.*?;base64,/i.test(path)
? Buffer.from(path.split`,`[1], "base64")
: /^https?:\/\//.test(path)
? await await getBuffer(path)
: fs.existsSync(path)
? fs.readFileSync(path)
: Buffer.alloc(0);
let buffer;
if (options && (options.packname || options.author)) {
buffer = await writeExifImg(buff, options);
} else {
buffer = await imageToWebp(buff);
}
await mikasa.sendMessage(
jid,
{
sticker: {
url: buffer,
},
...options,
},
{
quoted,
},
).then((response) => {
fs.unlinkSync(buffer);
return response;
});
};
//=================================================//
mikasa.sendVideoAsSticker = async (jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path)
? path
: /^data:.*?\/.*?;base64,/i.test(path)
? Buffer.from(path.split`,`[1], "base64")
: /^https?:\/\//.test(path)
? await await getBuffer(path)
: fs.existsSync(path)
? fs.readFileSync(path)
: Buffer.alloc(0);
let buffer;
if (options && (options.packname || options.author)) {
buffer = await writeExifVid(buff, options);
} else {
buffer = await videoToWebp(buff);
}
await mikasa.sendMessage(
jid,
{
sticker: {
url: buffer,
},
...options,
},
{
quoted,
},
);
return buffer;
};
//=================================================//
mikasa.sendImageAsStickerAvatar = async (
jid,
path,
quoted,
options = {},
) => {
let buff = Buffer.isBuffer(path)
? path
: /^data:.*?\/.*?;base64,/i.test(path)
? Buffer.from(path.split`,`[1], "base64")
: /^https?:\/\//.test(path)
? await await getBuffer(path)
: fs.existsSync(path)
? fs.readFileSync(path)
: Buffer.alloc(0);
let buffer;
if (options && (options.packname || options.author)) {
buffer = await writeExifImgAvatar(buff, options);
} else {
buffer = await imageToWebpAvatar(buff);
}
await mikasa.sendMessage(
jid,
{
sticker: {
url: buffer,
},
...options,
},
{
quoted,
},
).then((response) => {
fs.unlinkSync(buffer);
return response;
});
};
//=================================================//
mikasa.sendVideoAsStickerAvatar = async (
jid,
path,
quoted,
options = {},
) => {
let buff = Buffer.isBuffer(path)
? path
: /^data:.*?\/.*?;base64,/i.test(path)
? Buffer.from(path.split`,`[1], "base64")
: /^https?:\/\//.test(path)
? await await getBuffer(path)
: fs.existsSync(path)
? fs.readFileSync(path)
: Buffer.alloc(0);
let buffer;
if (options && (options.packname || options.author)) {
buffer = await writeExifVidAvatar(buff, options);
} else {
buffer = await videoToWebpAvatar(buff);
}
await mikasa.sendMessage(
jid,
{
sticker: {
url: buffer,
},
...options,
},
{
quoted,
},
);
return buffer;
};
//=================================================//
mikasa.copyNForward = async (
jid,
message,
forceForward = false,
options = {},
) => {
let vtype;
if (options.readViewOnce) {
message.message =
message.message &&
message.message.ephemeralMessage &&
message.message.ephemeralMessage.message
? message.message.ephemeralMessage.message
: message.message || undefined;
vtype = Object.keys(message.message.viewOnceMessage.message)[0];
delete (message.message && message.message.ignore
? message.message.ignore
: message.message || undefined);
delete message.message.viewOnceMessage.message[vtype].viewOnce;
message.message = {
...message.message.viewOnceMessage.message,
};
}
let mtype = Object.keys(message.message)[0];
let content = await generateForwardMessageContent(message, forceForward);
let ctype = Object.keys(content)[0];
let context = {};
if (mtype != "conversation") context = message.message[mtype].contextInfo;
content[ctype].contextInfo = {
...context,
...content[ctype].contextInfo,
};
const waMessage = await generateWAMessageFromContent(
jid,
content,
options
? {
...content[ctype],
...options,
...(options.contextInfo
? {
contextInfo: {
...content[ctype].contextInfo,
...options.contextInfo,
},
}
: {}),
}
: {},
);
await mikasa.relayMessage(jid, waMessage.message, {
messageId: waMessage.key.id,
});
return waMessage;
};
//=================================================//
mikasa.downloadAndSaveMediaMessage = async (
message,
filename,
attachExtension = true,
) => {
let quoted = message.msg ? message.msg : message;
let mime = (message.msg || message).mimetype || "";
let messageType = message.mtype
? message.mtype.replace(/Message/gi, "")
: mime.split("/")[0];
const stream = await downloadContentFromMessage(quoted, messageType);
let buffer = Buffer.from([]);
for await (const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]);
}
let type = await FileType.fromBuffer(buffer);
let trueFileName;
if (type.ext == "ogg" || type.ext == "opus") {
trueFileName = attachExtension ? filename + ".mp3" : filename;
await fs.writeFileSync(trueFileName, buffer);
} else {
trueFileName = attachExtension ? filename + "." + type.ext : filename;
await fs.writeFileSync(trueFileName, buffer);
}
return trueFileName;
};
//=================================================//
mikasa.downloadMediaMessage = async (message) => {
let mime = (message.msg || message).mimetype || "";
let messageType = message.mtype
? message.mtype.replace(/Message/gi, "")
: mime.split("/")[0];
const stream = await downloadContentFromMessage(message, messageType);
let buffer = Buffer.from([]);
for await (const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]);
}
return buffer;
};
//=================================================//
mikasa.getFile = async (PATH, save) => {
let res;
let data = Buffer.isBuffer(PATH)
? PATH
: /^data:.*?\/.*?;base64,/i.test(PATH)
? Buffer.from(PATH.split`,`[1], "base64")
: /^https?:\/\//.test(PATH)
? await (res = await getBuffer(PATH))
: fs.existsSync(PATH)
? ((filename = PATH), fs.readFileSync(PATH))
: typeof PATH === "string"
? PATH
: Buffer.alloc(0);
let type = (await FileType.fromBuffer(data)) || {
mime: "application/octet-stream",
ext: ".bin",
};
if (data && save) fs.promises.writeFile(filename, data);
return {
res,
filename,
size: await getSizeMedia(data),
...type,
data,
};
};
//=================================================//
mikasa.sendText = (jid, text, quoted = "", options) =>
mikasa.sendMessage(
jid,
{
text: text,
...options,
},
{
quoted,
},
);
//=================================================//
mikasa.serializeM = (m) => smsg(mikasa, m, store);
/**
 * Send Media/File with Automatic Type Specifier
 * @param {String} jid
 * @param {String|Buffer} path
 * @param {String} filename
 * @param {String} caption
 * @param {import('@whiskeysockets/baileys').proto.WebMessageInfo} quoted
 * @param {Boolean} ptt
 * @param {Object} options
 */
mikasa.sendFile = async (
jid,
path,
filename = "",
caption = "",
quoted,
ptt = false,
options = {},
) => {
let type = await mikasa.getFile(path, true);
let { res, data: file, filename: pathFile } = type;
if ((res && res.status !== 200) || file.length <= 65536) {
try {
throw {
json: JSON.parse(file.toString()),
};
} catch (e) {
if (e.json) throw e.json;
}
}
const fileSize = fs.statSync(pathFile).size / 1024 / 1024;
if (fileSize >= 1800) throw new Error(" The file size is too large\n\n");
let opt = {};
if (quoted) opt.quoted = quoted;
if (!type) options.asDocument = true;
let mtype = "",
mimetype = options.mimetype || type.mime,
convert;
if (
/webp/.test(type.mime) ||
(/image/.test(type.mime) && options.asSticker)
)
mtype = "sticker";
else if (
/image/.test(type.mime) ||
(/webp/.test(type.mime) && options.asImage)
)
mtype = "image";
else if (/video/.test(type.mime)) mtype = "video";
else if (/audio/.test(type.mime))
(convert = await toAudio(file, type.ext)),
(file = convert.data),
(pathFile = convert.filename),
(mtype = "audio"),
(mimetype = options.mimetype || "audio/mpeg; codecs=mp3");
else mtype = "document";
if (options.asDocument) mtype = "document";
delete options.asSticker;
delete options.asLocation;
delete options.asVideo;
delete options.asDocument;
delete options.asImage;
let message = {
...options,
caption,
ptt,
[mtype]: {
url: pathFile,
},
mimetype,
fileName: filename || pathFile.split("/").pop(),
};
/**
 * @type {import('@whiskeysockets/baileys').proto.WebMessageInfo}
 */
let m;
try {
m = await mikasa.sendMessage(jid, message, {
...opt,
...options,
});
} catch (e) {
console.error(e);
m = null;
} finally {
if (!m)
m = await mikasa.sendMessage(
jid,
{
...message,
[mtype]: file,
},
{
...opt,
...options,
},
);
file = null; // releasing the memory
return m;
}
};
//=================================================//
mikasa.sendFile = async (jid, media, options = {}) => {
let file = await mikasa.getFile(media);
let mime = file.ext,
type;
// Tentukan tipe file berdasarkan ekstensi
if (mime == "mp3") {
type = "audio";
options.mimetype = "audio/mpeg";
options.ptt = options.ptt || false;
} else if (mime == "jpg" || mime == "jpeg" || mime == "png") {
type = "image";
} else if (mime == "webp") {
type = "sticker";
} else if (mime == "mp4") {
type = "video";
} else {
type = "document";
}
// Menambahkan caption dan quoted ke pengiriman pesan
return mikasa.sendMessage(
jid,
{
[type]: file.data,
caption: options.caption || "", // Menambahkan caption jika ada
...options,
},
{
quoted: options.quoted || "", // Menambahkan quoted jika ada
...options,
},
);
};
//=================================================//
mikasa.sendFileUrl = async (jid, url, caption, quoted, options = {}) => {
let mime = "";
let res = await axios.head(url);
mime = res.headers["content-type"];
if (mime.split("/")[1] === "gif") {
return mikasa.sendMessage(
jid,
{
video: await getBuffer(url),
caption: caption,
gifPlayback: true,
...options,
},
{
quoted: quoted,
...options,
},
);
}
let type = mime.split("/")[0] + "Message";
if (mime === "application/pdf") {
return mikasa.sendMessage(
jid,
{
document: await getBuffer(url),
mimetype: "application/pdf",
caption: caption,
...options,
},
{
quoted: quoted,
...options,
},
);
}
if (mime.split("/")[0] === "image") {
return mikasa.sendMessage(
jid,
{
image: await getBuffer(url),
caption: caption,
...options,
},
{
quoted: quoted,
...options,
},
);
}
if (mime.split("/")[0] === "video") {
return mikasa.sendMessage(
jid,
{
video: await getBuffer(url),
caption: caption,
mimetype: "video/mp4",
...options,
},
{
quoted: quoted,
...options,
},
);
}
if (mime.split("/")[0] === "audio") {
return mikasa.sendMessage(
jid,
{
audio: await getBuffer(url),
caption: caption,
mimetype: "audio/mpeg",
...options,
},
{
quoted: quoted,
...options,
},
);
}
};
/**
 *
 * @param {*} jid
 * @param {*} name
 * @param [*] values
 * @returns
 */
/*
mikasa.sendPoll = (jid, name = "", values = [], selectableCount = 1) => {
return mikasa.sendMessage(jid, {
poll: {
name,
values,
selectableCount,
},
});
};
*/
/**
 * @typedef Media
 * @prop {"image"|"video"|"document"} type
 * @prop {buffer|{ url: string }} data
 * @prop {{}} [options]
 */
/**
 * @typedef Button
 * @prop {Section[]} [sections]
 */
/**
 * @typedef Section
 * @prop {string} title
 * @prop {Row[]} rows
 */
/**
 * @typedef Row
 * @prop {string} header
 * @prop {string} title
 * @prop {string} description
 * @prop {string} id
 */
/**
 * Function to send interactiveMessage
 *
 * @param {string} jid
 * @param {string} body
 * @param {string} [footer]
 * @param {string} title
 * @param {string} [subtitle]
 * @param {Media} [media]
 * @param {Button[]} buttons
 * @param {proto.WebMessageInfo} [quoted]
 * @param {{}} [options={}]
 * @returns {Promise<proto.WebMessageInfo>}
 */
 
// ### End of sending message ###
return mikasa;
}
startsesi();

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})