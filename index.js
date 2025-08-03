import { Client, GatewayIntentBits } from "discord.js";

const client = new Client({
  intents: [GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
  // ✅ WebSocket はそのまま通る
});

client.on("ready", () => console.log("Logged in as", client.user?.tag));
client.on("messageCreate", (m) => {
  if (m.content === "ping") m.reply("pong"); // ← ここで REST を呼ぶ
});

client.login(process.env.VITE_BOT_TOKEN);
