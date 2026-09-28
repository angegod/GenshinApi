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
    updateKey:'Genshin_20260928',
    updateType:'GenshinUpdateDetails',
    updateDate: new Date('2026-09-28'),
    updateTitle:"聖遺物重洗模擬器 原神7.1更新公告",
    updateContent:[
        "新增7.1腳色:沃雅妮莎、薇斯納",
    ]
};

export default updateDetails;