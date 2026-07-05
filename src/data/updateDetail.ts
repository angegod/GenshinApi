//最新公告訊息
interface updateDetailsItem {
    type:"Simulator"|"Importer",
    updateKey:string,
    updateType:string,
    updateDate:Date,
    updateTitle:string,
    updateContent:string[]
}


let updateDetails:updateDetailsItem = {
    type:"Importer",
    updateKey:'Genshin_20260705',
    updateType:'GenshinUpdateDetails',
    updateDate: new Date('2026-07-05'),
    updateTitle:"聖遺物重洗模擬器 原神6.7更新公告",
    updateContent:[
        "新增6.7腳色:桑多涅",
        "優化聖遺物初始值計算方式",
        "增強聖遺物重洗翻盤機率計算準確度",
        "聖遺物顯示初始值功能",
        "新增愚人眾腳色代號關鍵字支援"
    ]
};

export default updateDetails;