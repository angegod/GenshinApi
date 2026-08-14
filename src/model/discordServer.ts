import axios from 'axios';

async function sendMessage(body:any){
    const discordUrl = process.env.NEXT_PUBLIC_DISCORD_WEBHOOK ?? "";
    console.log('發送訊息到 Discord',discordUrl);

    await axios.post(discordUrl, {
        content: `原神重洗模擬器：\n\`\`\`json\n${JSON.stringify(body, null, 2)}\n\`\`\``
    });
}

export default sendMessage;