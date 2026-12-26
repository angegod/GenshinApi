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
    updateKey:'Genshin_20261226',
    updateType:'GenshinUpdateDetails',
    updateDate: new Date('2026-12-26'),
    updateTitle:"聖遺物重洗模擬器 原神7.3更新公告",
    updateContent:[
        "新增7.3腳色:安娜絲塔夏、達妮卡",
        "調整攻擊力%數、攻擊力基準值",
        "(建議更新既有紀錄以求最準確)"
    ]
};

export default updateDetails;