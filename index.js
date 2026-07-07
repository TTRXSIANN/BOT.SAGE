const { Client, Events, GatewayIntentBits, EmbedBuilder, MessageFlags } = require('discord.js');

const token = process.env.TOKEN;

const TRACKS = [ //賽道總攬
    "E-體育場", "彩虹花園", "水上宮殿", "金屬港灣", "黃沙長路",
    "繽紛商場", "迷離叢林", "阿波托斯", "驚奇博物館", "水晶礦井",
    "碧海風光", "南瓜宅邸", "都市峽谷", "市場街道", "珊瑚小鎮",
    "暴風山谷", "急進高速公路", "巧歐公園", "咚帕工廠", "水色森林",
    "蛋頭博士博覽會", "克洛諾斯島", "北極星群島", "白色空間",
    "Minecraft World", "比奇堡", "PAC-VILLAGE&MAZE", "威利城"
];

const CONFIGS = [ //配置總攬
    { name: "冠軍獎勵", cost: 3 },
    { name: "選擇旅行地獎勵", cost: 1 },
    { name: "起步成功獎勵", cost: 1 },
    { name: "空中特技獎勵", cost: 1 },
    { name: "道具攻擊金環獎勵", cost: 1 },
    { name: "緩衝區獎勵", cost: 1 },
    { name: "滑流獎勵", cost: 1 },
    { name: "旅行金環獎勵", cost: 1 },
    { name: "變形時動作獎勵", cost: 1 },
    { name: "精準充能獎勵", cost: 2 },
    { name: "衝刺踏板獎勵", cost: 2 },
    { name: "迷你衝刺踏板獎勵", cost: 1 },
    { name: "連續衝刺踏板獎勵", cost: 2 },
    { name: "獲得2倍金環", cost: 3 },
    { name: "低金環速度提升", cost: 3 },
    { name: "金環引擎", cost: 1 },
    { name: "高速金環引擎", cost: 2 },
    { name: "金環上限130", cost: 1 },
    { name: "金環上限200", cost: 2 },
    { name: "迷你金環奪取", cost: 1 },
    { name: "金環奪取", cost: 2 },
    { name: "奪取金環衝刺小", cost: 1 },
    { name: "奪取金環衝刺", cost: 2 },
    { name: "獲得金環範圍UP", cost: 1 },
    { name: "長滑流", cost: 1 },
    { name: "空中甩尾自由度UP", cost: 1 },
    { name: "充能跳躍自由度UP", cost: 1 },
    { name: "終極空中特技", cost: 2 },
    { name: "跳躍落地", cost: 1 },
    { name: "高速空中特技", cost: 1 },
    { name: "超高速空中特技", cost: 2 },
    { name: "碰撞衝刺", cost: 2 },
    { name: "迴旋甩尾", cost: 2 },
    { name: "一階高速衝能", cost: 2 },
    { name: "二階高速衝能", cost: 1 },
    { name: "三階高速衝能", cost: 1 },
    { name: "終極充能", cost: 2 },
    { name: "精準充能衝刺", cost: 2 },
    { name: "技術甩尾", cost: 2 },
    { name: "摩擦甩尾", cost: 2 },
    { name: "反打快速衝能", cost: 3 },
    { name: "金環進化", cost: 1 },
    { name: "碰撞進化", cost: 1 },
    { name: "傷害進化", cost: 1 },
    { name: "撞擊道具進化", cost: 1 },
    { name: "新手", cost: 1 },
    { name: "超級新手", cost: 2 },
    { name: "減速啟動裝置", cost: 2 },
    { name: "超級啟動裝置", cost: 3 },
    { name: "速度改裝1", cost: 1 },
    { name: "速度改裝2", cost: 1 },
    { name: "加速改裝1", cost: 1 },
    { name: "加速改裝2", cost: 1 },
    { name: "操控改裝1", cost: 1 },
    { name: "操控改裝2", cost: 1 },
    { name: "力量改裝1", cost: 1 },
    { name: "力量改裝2", cost: 1 },
    { name: "衝刺改裝1", cost: 1 },
    { name: "衝刺改裝2", cost: 1 },
    { name: "替身道具", cost: 2 },
    { name: "金環補償", cost: 1 },
    { name: "無敵補償", cost: 2 },
    { name: "道具補償", cost: 2 },
    { name: "抓地力強化", cost: 1 },
    { name: "落下時加速回歸", cost: 1 },
    { name: "觸壁金環防禦", cost: 1 },
    { name: "起步無敵", cost: 2 },
    { name: "終極無敵", cost: 2 },
    { name: "無敵巔峰", cost: 3 },
    { name: "損失道具無效", cost: 2 },
    { name: "快速重製", cost: 3 },
    { name: "金環防禦", cost: 1 },
    { name: "召喚道具", cost: 2 },
    { name: "偶發獲得道具2倍", cost: 2 },
    { name: "獲得道具2倍", cost: 3 },
    { name: "庫存道具交易", cost: 3 },
    { name: "庫存道具增加", cost: 2 },
    { name: "設置道具機率UP", cost: 1 },
    { name: "攻撃道具機率UP", cost: 1 },
    { name: "防御道具機率UP", cost: 2 },
    { name: "加速道具機率UP", cost: 2 },
    { name: "威斯機率UP", cost: 1 },
    { name: "打氣玩具巧歐", cost: 2 },
    { name: "開場加速", cost: 1 },
    { name: "追加雙重加速", cost: 2 },
    { name: "開場黑暗巧歐", cost: 1 },
    { name: "追加傳送金環", cost: 2 },
    { name: "火箭飛拳巨大化", cost: 1 },
    { name: "尖刺鐵球巨大化", cost: 1 },
    { name: "炸彈快速衝能", cost: 1 },
    { name: "開場怪獸卡車", cost: 3 },
    { name: "縮短甩尾充能時間套件", cost: 3 },
    { name: "滿滿道具套件", cost: 3 },
    { name: "減傷套件", cost: 3 },
    { name: "速度賽車套件", cost: 3 },
    { name: "加速賽車套件", cost: 3 },
    { name: "操控賽車套件", cost: 3 },
    { name: "力量賽車套件", cost: 3 },
    { name: "衝刺賽車套件", cost: 3 },
    { name: "速度角色套件", cost: 3 },
    { name: "加速角色套件", cost: 3 },
    { name: "操控角色套件", cost: 3 },
    { name: "力量角色套件", cost: 3 },
    { name: "衝刺角色套件", cost: 3 },
    { name: "迴旋甩尾套件", cost: 3 },
    { name: "踏板組合套件", cost: 3 },
    { name: "大迴旋甩尾套件", cost: 3 },
    { name: "道具破壞者套件", cost: 3 },
    { name: "全能高手套件", cost: 3 },
    { name: "滿滿威斯套件", cost: 3 },
    { name: "追逐者套件", cost: 3 },
    { name: "空中強化套件", cost: 3 },
    { name: "水上強化套件", cost: 3 }
];

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

// ==================== 工具函數區 ====================
async function resolvePlayers(guild, input) {
    const players = [];
    const mentionRegex = /<@!?(\d+)>/g;
    let lastIndex = 0;
    let match;

    while ((match = mentionRegex.exec(input)) !== null) {
        const beforeText = input.slice(lastIndex, match.index).trim();
        if (beforeText) {
            const names = beforeText.split(/[,，\s]+/).filter(Boolean);
            names.forEach(name => players.push({ type: 'custom', value: name }));
        }

        try {
            const member = await guild.members.fetch(match[1]);
            if (member) players.push({ type: 'member', value: member });
        } catch {}

        lastIndex = mentionRegex.lastIndex;
    }

    const remainingText = input.slice(lastIndex).trim();
    if (remainingText) {
        const names = remainingText.split(/[,，\s]+/).filter(Boolean);
        names.forEach(name => players.push({ type: 'custom', value: name }));
    }

    return players;
}

function getLabel(index, isElimination) {
    const letter = String.fromCharCode(65 + index);
    return isElimination ? `Group ${letter}` : `TEAM ${letter}`;
}

// ==================== Bot 啟動與指令註冊（全域指令版） ====================
client.once(Events.ClientReady, async (readyClient) => {
    console.log(`✅ Bot 已上線：${readyClient.user.tag}`);

    try {
        const commands = [
            { name: '賽道抽選', description: '從全部賽道中隨機抽選（輸入 all 可列出全部賽道）', options: [{ name: '數量', description: '輸入數字或 all', type: 3, required: true }] },
            { name: '指定賽道抽選', description: '從你指定的賽道中隨機抽選', options: [{ name: '指定賽道', description: '請輸入正確賽道名稱，用逗號或空格分隔', type: 3, required: true }, { name: '數量', description: '輸入要抽選的數量', type: 4, required: true, min_value: 1 }] },
            { name: '排除賽道抽選', description: 'BAN掉指定賽道後，從剩餘賽道中隨機抽選', options: [{ name: '排除賽道', description: '請輸入要BAN的正確賽道名稱，用逗號或空格分隔', type: 3, required: true }, { name: '數量', description: '輸入要抽選的數量', type: 4, required: true, min_value: 1 }] },
            { 
                name: '配置抽選', 
                description: '抽選配置（1=抽出1個、2=抽出2個、0=抽滿）', 
                options: [
                    { name: '數量', description: '1=抽1個 / 2=抽2個 / 0=抽滿', type: 4, required: true, min_value: 0, max_value: 2 },
                    { name: 'cost', description: '指定抽出配置所佔用的格數（0或不填 = 不指定）', type: 4, required: false, min_value: 0 }
                ] 
            },
            {
                name: '分組賽',
                description: '將成員隨機分組（@或直接輸入名稱）',
                options: [
                    { name: '組別數', description: '要分成幾組', type: 4, required: true, min_value: 1 },
                    { name: '選手', description: '輸入@提及 或任意名稱（可多個）', type: 3, required: true }
                ]
            },
            {
                name: '分組淘汰賽',
                description: '將成員進行分組淘汰賽（@或直接輸入名稱）',
                options: [
                    { name: '每組人數', description: '每組多少人', type: 4, required: true, min_value: 1 },
                    { name: '選手', description: '輸入@提及 或任意名稱（可多個）', type: 3, required: true }
                ]
            }
        ];

        // 清除舊的全域指令
        const existingCommands = await client.application.commands.fetch();
        let deleted = 0;
        for (const cmd of existingCommands.values()) {
            await cmd.delete();
            deleted++;
        }
        console.log(`已清除 ${deleted} 個舊全域指令`);

        // 註冊全域指令（其他伺服器也能使用）
        await client.application.commands.set(commands);
        console.log(`✅ 已成功註冊 ${commands.length} 個全域指令`);

    } catch (error) {
        console.error('錯誤：', error);
    }
});

// ==================== 指令處理區 ====================
client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const parse = (input) => input.split(/[,，、\s]+/).map(t => t.trim()).filter(Boolean);

    if (interaction.commandName === '賽道抽選') {
        const input = interaction.options.getString('數量');

        if (input.toLowerCase() === 'all') {
            const text = TRACKS.map((t, i) => `${i + 1}. ${t}`).join('\n');
            return interaction.reply({ embeds: [new EmbedBuilder().setTitle('🛣️全部賽道列表').setDescription(text).setColor(0x00ff9f)] });
        }

        const n = parseInt(input);
        if (isNaN(n) || n < 1) return interaction.reply({ content: '請輸入正確的數字或 all', flags: MessageFlags.Ephemeral });

        const shuffled = [...TRACKS].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, n);
        const text = selected.map((t, i) => `${i + 1}. ${t}`).join('\n');
        return interaction.reply({ embeds: [new EmbedBuilder().setTitle('🛣️賽道抽選結果').setDescription(text).setColor(0x00ff9f)] });
    }

    if (interaction.commandName === '指定賽道抽選') {
        const list = parse(interaction.options.getString('指定賽道'));
        const n = interaction.options.getInteger('數量');
        if (!list.length || n > list.length) return interaction.reply({ content: '❌ 輸入的賽道或數值並不再預期之內', flags: MessageFlags.Ephemeral });
        const shuffled = [...list].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, n);
        const text = selected.map((t, i) => `${i + 1}. ${t}`).join('\n');
        return interaction.reply({ embeds: [new EmbedBuilder().setTitle('📝 指定賽道抽選結果').setDescription(text).setColor(0x3498db)] });
    }

    if (interaction.commandName === '排除賽道抽選') {
        const ex = parse(interaction.options.getString('排除賽道'));
        const n = interaction.options.getInteger('數量');
        const filtered = TRACKS.filter(t => !ex.includes(t));
        if (!filtered.length || n > filtered.length) return interaction.reply({ content: '❌ 輸入的賽道或數值並不再預期之內', flags: MessageFlags.Ephemeral });
        const shuffled = [...filtered].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, n);
        const text = selected.map((t, i) => `${i + 1}. ${t}`).join('\n');
        return interaction.reply({ embeds: [new EmbedBuilder().setTitle('📝 BAN賽道後抽選結果').setDescription(text).setColor(0xe74c3c)] });
    }

    if (interaction.commandName === '配置抽選') {
        const mode = interaction.options.getInteger('數量');
        const specifiedCost = interaction.options.getInteger('cost') || 0;

        if (mode === 1 || mode === 2) {
            let filtered = CONFIGS;
            if (specifiedCost > 0) filtered = CONFIGS.filter(c => c.cost === specifiedCost);
            if (filtered.length === 0) return interaction.reply({ content: `❌ 沒有 COST ${specifiedCost} 的配置`, flags: MessageFlags.Ephemeral });
            const shuffled = [...filtered].sort(() => Math.random() - 0.5);
            const selected = shuffled.slice(0, mode);
            const text = selected.map((c, i) => `${i + 1}. ${c.name}`).join('\n');
            return interaction.reply({ embeds: [new EmbedBuilder().setTitle(`⚙️ 配置抽選（${mode} 個）`).setDescription(text).setColor(0x9b59b6)] });
        }

        if (mode === 0) {
            let availableConfigs = CONFIGS;

            if (specifiedCost > 0) {
                availableConfigs = CONFIGS.filter(c => c.cost === specifiedCost);
                if (availableConfigs.length === 0) {
                    return interaction.reply({ content: `❌ 沒有 COST ${specifiedCost} 的配置`, flags: MessageFlags.Ephemeral });
                }
            }

            let shuffled = [...availableConfigs];
            shuffled.sort(() => Math.random() - 0.5);
            shuffled.sort((a, b) => b.cost - a.cost);

            const selected = [];
            let grid1 = 0;
            let grid2 = 0;

            for (const c of shuffled) {
                if (grid1 + c.cost <= 3) {
                    grid1 += c.cost;
                    selected.push(c);
                } else if (grid2 + c.cost <= 3) {
                    grid2 += c.cost;
                    selected.push(c);
                } else {
                    break;
                }
            }

            const total = grid1 + grid2;
            const text = selected.map((c, i) => `${i + 1}. ${c.name}`).join('\n');
            return interaction.reply({
                embeds: [new EmbedBuilder()
                    .setTitle('⚙️ 最大位配置抽選')
                    .setDescription(`**總 COST**：${total}\n**配置數量**：${selected.length}\n\n${text}`)
                    .setColor(0x9b59b6)]
            });
        }
    }

    if (interaction.commandName === '分組賽' || interaction.commandName === '分組淘汰賽') {
        const isElimination = interaction.commandName === '分組淘汰賽';
        const groupSize = isElimination 
            ? interaction.options.getInteger('每組人數') 
            : interaction.options.getInteger('組別數');

        const playersString = interaction.options.getString('選手');
        const players = await resolvePlayers(interaction.guild, playersString);

        if (players.length === 0) {
            return interaction.reply({ content: '請輸入 @提及 或選手名稱', flags: MessageFlags.Ephemeral });
        }

        if (!isElimination && players.length % groupSize !== 0) {
            return interaction.reply({ content: `人數不均（${players.length} 人無法平均分成 ${groupSize} 組）`, flags: MessageFlags.Ephemeral });
        }

        const shuffled = [...players].sort(() => Math.random() - 0.5);
        const numGroups = isElimination ? Math.ceil(players.length / groupSize) : groupSize;
        const groupsList = [];

        for (let i = 0; i < numGroups; i++) {
            const start = i * groupSize;
            groupsList.push(shuffled.slice(start, start + groupSize));
        }

        const embed = new EmbedBuilder()
            .setTitle(isElimination ? '⚔️淘汰賽分組' : '🏁隊伍分組')
            .setColor(isElimination ? 0xe74c3c : 0x3498db);

        groupsList.forEach((group, index) => {
            const display = group.map(p => 
                p.type === 'member' ? `<@${p.value.id}>` : p.value
            ).join(' ');

            const label = getLabel(index, isElimination);
            embed.addFields({ name: label, value: display || '（無人）' });
        });

        return interaction.reply({ embeds: [embed] });
    }
});

client.login(token);