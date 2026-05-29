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
    updateKey:'Genshin_20260529',
    updateType:'GenshinUpdateDetails',
    updateDate: new Date('2026-05-29'),
    updateTitle:"聖遺物重洗模擬器 原神6.6更新公告",
    updateContent:[
        "新增6.6腳色:洛恩、尼可、布倫妮",
        "修正手動輸入有效詞條選擇篩選問題"
    ]
};

export default updateDetails;