interface characters {
    charId:string,
    name:string,
    cn_name:string,
    element:"Fire"|"Ice"|"Wind"|"Electric"|"Water"|"Rock"|"Grass",
    rarity:4 | 5,
    keywords?:string[]
}

let characters:characters[]= [
    {
        "charId": "10000002",
        "name": "Ayaka",
        "cn_name": "神里綾華",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000003",
        "name": "Qin",
        "cn_name": "琴",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000005",
        "name": "PlayerBoy",
        "cn_name": "旅行者_空",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000006",
        "name": "Lisa",
        "cn_name": "麗莎",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000007",
        "name": "PlayerGirl",
        "cn_name": "旅行者_荧",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000014",
        "name": "Barbara",
        "cn_name": "芭芭拉",
        "element": "Water",
        "rarity": 4
    },
    {
        "charId": "10000015",
        "name": "Kaeya",
        "cn_name": "凱亞",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000016",
        "name": "Diluc",
        "cn_name": "迪盧克",
        "element": "Fire",
        "rarity": 5
    },
    {
        "charId": "10000020",
        "name": "Razor",
        "cn_name": "雷澤",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000021",
        "name": "Ambor",
        "cn_name": "安柏",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000022",
        "name": "Venti",
        "cn_name": "溫迪",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000023",
        "name": "Xiangling",
        "cn_name": "香菱",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000024",
        "name": "Beidou",
        "cn_name": "北斗",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000025",
        "name": "Xingqiu",
        "cn_name": "香菱",
        "element": "Water",
        "rarity": 4
    },
    {
        "charId": "10000026",
        "name": "Xiao",
        "cn_name": "魈",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000027",
        "name": "Ningguang",
        "cn_name": "凝光",
        "element": "Rock",
        "rarity": 4
    },
    {
        "charId": "10000029",
        "name": "Klee",
        "cn_name": "可莉",
        "element": "Fire",
        "rarity": 5
    },
    {
        "charId": "10000030",
        "name": "Zhongli",
        "cn_name": "鍾離",
        "element": "Rock",
        "rarity": 5
    },
    {
        "charId": "10000031",
        "name": "Fischl",
        "cn_name": "菲謝爾",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000032",
        "name": "Bennett",
        "cn_name": "班尼特",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000033",
        "name": "Tartaglia",
        "cn_name": "達達利亞",
        "element": "Water",
        "keywords":["公子","Childe"],
        "rarity": 5
    },
    {
        "charId": "10000034",
        "name": "Noel",
        "cn_name": "諾艾爾",
        "element": "Rock",
        "rarity": 4
    },
    {
        "charId": "10000035",
        "name": "Qiqi",
        "cn_name": "七七",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000036",
        "name": "Chongyun",
        "cn_name": "重雲",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000037",
        "name": "Ganyu",
        "cn_name": "甘雨",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000038",
        "name": "Albedo",
        "cn_name": "阿貝多",
        "element": "Rock",
        "rarity": 5
    },
    {
        "charId": "10000039",
        "name": "Diona",
        "cn_name": "迪奧娜",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000041",
        "name": "Mona",
        "cn_name": "莫娜",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000042",
        "name": "Keqing",
        "cn_name": "刻晴",
        "element": "Electric",
        "rarity": 5
    },
    {
        "charId": "10000043",
        "name": "Sucrose",
        "cn_name": "砂糖",
        "element": "Wind",
        "rarity": 4
    },
    {
        "charId": "10000044",
        "name": "Xinyan",
        "cn_name": "辛焱",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000045",
        "name": "Rosaria",
        "cn_name": "羅莎莉亞",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000046",
        "name": "Hutao",
        "cn_name": "胡桃",
        "element": "Fire",
        "rarity": 5
    },
    {
        "charId": "10000047",
        "name": "Kazuha",
        "cn_name": "萬葉",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000048",
        "name": "Feiyan",
        "cn_name": "煙緋",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000049",
        "name": "Yoimiya",
        "cn_name": "霄宮",
        "element": "Fire",
        "rarity": 5
    },
    {
        "charId": "10000050",
        "name": "Tohma",
        "cn_name": "托馬",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000051",
        "name": "Eula",
        "cn_name": "優拉",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000052",
        "name": "Shougun",
        "cn_name": "雷電將軍",
        "element": "Electric",
        "rarity": 5
    },
    {
        "charId": "10000053",
        "name": "Sayu",
        "cn_name": "早柚",
        "element": "Wind",
        "rarity": 4
    },
    {
        "charId": "10000054",
        "name": "Kokomi",
        "cn_name": "珊瑚宮心海",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000055",
        "name": "Gorou",
        "cn_name": "五郎",
        "element": "Rock",
        "rarity": 4
    },
    {
        "charId": "10000056",
        "name": "Sara",
        "cn_name": "九條裟羅",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000057",
        "name": "Itto",
        "cn_name": "一斗",
        "element": "Rock",
        "rarity": 5
    },
    {
        "charId": "10000058",
        "name": "Yae",
        "cn_name": "八重神子",
        "element": "Electric",
        "rarity": 5
    },
    {
        "charId": "10000059",
        "name": "Heizo",
        "cn_name": "鹿野院平藏",
        "element": "Wind",
        "rarity": 4
    },
    {
        "charId": "10000060",
        "name": "Yelan",
        "cn_name": "夜蘭",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000061",
        "name": "Momoka",
        "cn_name": "綺良良",
        "element": "Grass",
        "rarity": 4
    },
    {
        "charId": "10000062",
        "name": "Aloy",
        "cn_name": "亞羅伊",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000063",
        "name": "Shenhe",
        "cn_name": "申鶴",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000064",
        "name": "Yunjin",
        "cn_name": "雲堇",
        "element": "Rock",
        "rarity": 4
    },
    {
        "charId": "10000065",
        "name": "Shinobu",
        "cn_name": "久崎忍",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000066",
        "name": "Ayato",
        "cn_name": "神里綾人",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000067",
        "name": "Collei",
        "cn_name": "柯萊",
        "element": "Grass",
        "rarity": 4
    },
    {
        "charId": "10000068",
        "name": "Dori",
        "cn_name": "多莉",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000069",
        "name": "Tighnari",
        "cn_name": "提納里",
        "element": "Grass",
        "rarity": 5
    },
    {
        "charId": "10000070",
        "name": "Nilou",
        "cn_name": "妮露",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000071",
        "name": "Cyno",
        "cn_name": "賽諾",
        "element": "Electric",
        "rarity": 5
    },
    {
        "charId": "10000072",
        "name": "Candace",
        "cn_name": "坎蒂絲",
        "element": "Water",
        "rarity": 4
    },
    {
        "charId": "10000073",
        "name": "Nahida",
        "cn_name": "納西妲",
        "element": "Grass",
        "rarity": 5
    },
    {
        "charId": "10000074",
        "name": "Layla",
        "cn_name": "萊依拉",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000075",
        "name": "Wanderer",
        "cn_name": "流浪者",
        "element": "Wind",
        "keywords":["Scaramouche","散兵"],
        "rarity": 5
    },
    {
        "charId": "10000076",
        "name": "Faruzan",
        "cn_name": "琺露珊",
        "element": "Wind",
        "rarity": 4
    },
    {
        "charId": "10000077",
        "name": "Yaoyao",
        "cn_name": "瑤瑤",
        "element": "Grass",
        "rarity": 4
    },
    {
        "charId": "10000078",
        "name": "Alhatham",
        "cn_name": "艾爾海森",
        "element": "Grass",
        "rarity": 5
    },
    {
        "charId": "10000079",
        "name": "Dehya",
        "cn_name": "迪希雅",
        "element": "Fire",
        "rarity": 5
    },
    {
        "charId": "10000080",
        "name": "Mika",
        "cn_name": "米卡",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000081",
        "name": "Kaveh",
        "cn_name": "卡維",
        "element": "Grass",
        "rarity": 4
    },
    {
        "charId": "10000082",
        "name": "Baizhuer",
        "cn_name": "白朮",
        "element": "Grass",
        "rarity": 5
    },
    {
        "charId": "10000083",
        "name": "Linette",
        "cn_name": "琳妮特",
        "element": "Wind",
        "rarity": 4
    },
    {
        "charId": "10000084",
        "name": "Liney",
        "cn_name": "林尼",
        "element": "Fire",
        "rarity": 5
    },
    {
        "charId": "10000085",
        "name": "Freminet",
        "cn_name": "菲米尼",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000086",
        "name": "Wriothesley",
        "cn_name": "萊歐斯利",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000087",
        "name": "Neuvillette",
        "cn_name": "那維萊特",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000088",
        "name": "Charlotte",
        "cn_name": "夏洛蒂",
        "element": "Ice",
        "rarity": 4
    },
    {
        "charId": "10000089",
        "name": "Furina",
        "cn_name": "芙寧娜",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000090",
        "name": "Chevreuse",
        "cn_name": "夏沃蕾",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000091",
        "name": "Navia",
        "cn_name": "娜維婭",
        "element": "Rock",
        "rarity": 5
    },
    {
        "charId": "10000092",
        "name": "Gaming",
        "cn_name": "嘉明",
        "element": "Fire",
        "rarity": 4
    },
    {
        "charId": "10000093",
        "name": "Liuyun",
        "cn_name": "閒雲",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000094",
        "name": "Chiori",
        "cn_name": "千織",
        "element": "Rock",
        "rarity": 5
    },
    {
        "charId": "10000095",
        "name": "Sigewinne",
        "cn_name": "希格雯",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000096",
        "name": "Arlecchino",
        "cn_name": "阿蕾奇諾",
        "element": "Fire",
        "rarity": 5,
        "keywords":["僕人","The Knave"]
    },
    {
        "charId": "10000097",
        "name": "Sethos",
        "cn_name": "賽索斯",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000098",
        "name": "Clorinde",
        "cn_name": "克洛琳德",
        "element": "Electric",
        "rarity": 5
    },
    {
        "charId": "10000099",
        "name": "Emilie",
        "cn_name": "艾梅利埃",
        "element": "Grass",
        "rarity": 5
    },
    {
        "charId": "10000100",
        "name": "Kachina",
        "cn_name": "卡齊娜",
        "element": "Rock",
        "rarity": 4
    },
    {
        "charId": "10000101",
        "name": "Kinich",
        "cn_name": "基尼奇",
        "element": "Grass",
        "rarity": 5
    },
    {
        "charId": "10000102",
        "name": "Mualani",
        "cn_name": "瑪拉妮",
        "element": "Water",
        "rarity": 5
    },
    {
        "charId": "10000103",
        "name": "Xilonen",
        "cn_name": "希諾寧",
        "element": "Rock",
        "rarity": 5
    },
    {
        "charId": "10000104",
        "name": "Chasca",
        "cn_name": "恰斯卡",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000105",
        "name": "Olorun",
        "cn_name": "歐洛倫",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000106",
        "name": "Mavuika",
        "cn_name": "瑪薇卡",
        "element": "Fire",
        "rarity": 5
    },
    {
        "charId": "10000107",
        "name": "Citlali",
        "cn_name": "茜特拉莉",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000108",
        "name": "Lanyan",
        "cn_name": "藍硯",
        "element": "Wind",
        "rarity": 4
    },
    {
        "charId": "10000109",
        "name": "Mizuki",
        "cn_name": "夢見月瑞希",
        "element": "Wind",
        "rarity": 5
    },
    {
        "charId": "10000110",
        "name": "Iansan",
        "cn_name": "伊安珊",
        "element": "Electric",
        "rarity": 4
    },
    {
        "charId": "10000111",
        "name": "Varesa",
        "cn_name": "瓦雷莎",
        "element": "Electric",
        "rarity": 5
    },
    {
        "charId": "10000112",
        "name": "Escoffier",
        "cn_name": "愛可菲",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000113",
        "name": "Ifa",
        "cn_name": "伊法",
        "element": "Wind",
        "rarity": 4
    },
    {
        "charId": "10000114",
        "name": "SkirkNew",
        "cn_name": "絲柯克",
        "element": "Ice",
        "rarity": 5
    },
    {
        "charId": "10000115",
        "name": "Dahlia",
        "cn_name": "塔利雅",
        "element": "Water",
        "rarity": 4
    },
    {
        "charId": "10000116",
        "name": "Ineffa",
        "cn_name": "伊涅芙",
        "element": "Electric",
        "rarity": 5
    },{
        "charId": "10000119",
        "name": "Lauma",
        "cn_name": "菈烏瑪",
        "element": "Grass",
        "rarity": 5
    },{
        "charId": "10000120",
        "name": "Flins",
        "cn_name": "菲林斯",
        "element": "Electric",
        "rarity": 5
    },
    {
        "charId": "10000121",
        "name": "Aino",
        "cn_name": "愛諾",
        "element": "Water",
        "rarity": 4
    },{
        "charId":"10000122",
        "name" : "Nefer",
        "cn_name":"奈芙爾",
        "element":"Grass",
        "rarity" : 5
    },{
        "charId":"10000123",
        "name":"Durin",
        "cn_name":"杜林",
        "element":"Fire",
        "rarity":5
    },{
        "charId":"10000124",
        "name":"Jahoda",
        "cn_name":"雅柯達",
        "element":"Wind",
        "rarity":4
    },{
        "charId":"10000125",
        "name":"Columbina",
        "cn_name":"哥倫比婭",
        "element":"Water",
        "keywords":["少女"],
        "rarity":5
    },{
        "charId":"10000126",
        "name":"Zibai",
        "cn_name":"茲白",
        "element":"Rock",
        "rarity":5
    },{
        "charId":"10000127",
        "name":"Illuga",
        "cn_name":"葉洛亞",
        "element":"Rock",
        "rarity":4
    },{
        "charId":"10000128",
        "name":"Varka",
        "cn_name":"法爾迦",
        "element":"Wind",
        "rarity":5
    },{
        "charId":"10000129",
        "name":"Lohen",
        "cn_name":"洛恩",
        "element":"Ice",
        "rarity":5
    },{
        "charId":"10000130",
        "name":"Linnea"  ,
        "cn_name":"莉奈婭",
        "element":"Rock",
        "rarity":5
    },{
        "charId":"10000131",
        "name":"Nicole"  ,
        "cn_name":"尼可",
        "element":"Fire",
        "rarity":5
    },{
        "charId":"10000132",
        "name":"Prune"  ,
        "cn_name":"布倫妮",
        "element":"Wind",
        "rarity":4
    },{
        "charId":"10000133",
        "name":"MarionetteNew"  ,
        "cn_name":"桑多涅",
        "element":"Ice",
        "keywords":["木偶","Sandrone"],
        "rarity":5
    },{
        "charId":"10000136",
        "name":"Mitya",
        "cn_name":"米提亞",
        "element":"Electric",
        "rarity":5
    },{
        "charId":"10000137",
        "name":"Valeriy",
        "cn_name":"瓦列里",
        "element":"Electric",
        "rarity":4
    },{
        "charId":"10000140",
        "name":"Vodyanitsa",
        "cn_name":"沃雅妮莎",
        "element":"Water",
        "rarity":5
    },{
        "charId":"10000143",
        "name":"Vesna",
        "cn_name":"薇斯納",
        "element":"Wind",
        "rarity":5
    },{
        "charId":"10000147",
        "name":"Danica"  ,
        "cn_name":"達妮卡",
        "element":"Electric",
        "rarity":5
    },{
        "charId":"10000148",
        "name":"Alyosha"  ,
        "cn_name":"阿羅夏",
        "element":"Electric",
        "rarity":4
    },{
        "charId":"10000149",
        "name":"Anastasya"  ,
        "cn_name":"安娜斯塔夏",
        "element":"Ice",
        "rarity":5
    },{
        "charId":"10000150",
        "name":"Odette"  ,
        "cn_name":"奧黛塔",
        "element":"Ice",
        "rarity":5
    }
];

export default characters;

// 腳色清單 具備以下資訊
// 1.英文名子(抓照片、搜尋用)
// 2.中文名子(供搜尋用)
// 3.稀有度 (4 or 5)