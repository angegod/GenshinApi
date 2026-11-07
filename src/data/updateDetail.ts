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
    updateKey:'Genshin_20261107',
    updateType:'GenshinUpdateDetails',
    updateDate: new Date('2026-11-07'),
    updateTitle:"聖遺物重洗模擬器 原神7.2更新公告",
    updateContent:[
        "新增7.2腳色:米提亞、瓦列里",
    ]
};

export default updateDetails;