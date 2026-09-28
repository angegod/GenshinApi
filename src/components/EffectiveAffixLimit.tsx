import { useState,useEffect,useContext } from "react";
import standard from '../data/standard';
import AffixName, { AffixItem } from '../data/AffixName';
import weight from '../data/weight';
import { SubData , caltype ,selfStand} from '@/data/RelicData'; 
import SiteContext from '../context/SiteContext';
import HintValidAffixCount from './Hint/HintValidAffixCount';
import { Tooltip } from "react-tooltip";

//顯示該聖遺物
//1.有效詞條個數
//2.目前胚子最大持有有效詞條數
//3.根據標準的理想最大有效詞條數

function EffectiveAffixLimit() {

    const {
        RelicDataArr,
        relicIndex,
        mode,
        relic,
        standDetails
    } = useContext(SiteContext);

    const [current,setCurrent] = useState<number>(0);
    const [max,setMax] = useState<number>(0);
    const [ideal,setIdeal] = useState<number>(0);

    useEffect(()=>{
        init();
    },[relicIndex,RelicDataArr,relic]);


    //初始化資料
    function init(){
        let targetRelic:any = undefined;
        let SubData = undefined;
        let selfStand = undefined;
        let MainAffix = undefined;
        let targetIndex = 0;        


        if(mode === "Importer"){
            const relicObj = RelicDataArr[relicIndex];
            let key = undefined;

            //根據資料情形給予key值{
            if(relicObj[3]){
                key = 3;
            }else{
                key = 4;
            }

            targetRelic = relicObj[key];

            SubData = targetRelic.SubData;
            selfStand = calStand(standDetails);
            MainAffix = AffixName.find((a)=>a.fieldName === targetRelic.relic.flat.reliquaryMainstat.mainPropId) as AffixItem | undefined;
            targetIndex = relicIndex + 1;

        }else if(mode === "Simulator"){
            targetRelic = relic;

            SubData = targetRelic.subaffix;
            selfStand = calStand(standDetails);
            MainAffix = AffixName.find((a)=>a.name === targetRelic.main_affix ) as AffixItem | undefined;
            targetIndex = targetRelic.type;

        }

        if(!targetRelic || !SubData || !selfStand || !MainAffix ){
            console.error("無法取得聖遺物資料");
            return;
        }

        //計算目前詞條個數
        setCurrent(Number(relicScore(targetIndex,selfStand,SubData,selfStand[MainAffix!.type]).toFixed(1)));

        //計算理想上限
        setIdeal(Number(calPartWeights(selfStand,targetIndex).toFixed(1)));

        //計算目前最大有效詞條數
        setMax(Number(calMaxAffixCount(targetIndex,selfStand,SubData,selfStand[MainAffix!.type]).toFixed(1)));
    }

    return(
        <div className="flex flex-row [&>span]:text-white gap-1">
            <span>詞條配置:</span>
            <div className="flex flex-row gap-1">
                <span className="font-bold" style={{ color: getProgressColor(current, ideal) }}>{current}</span>
                <span>/</span>
                <span className="font-bold" style={{ color: getProgressColor(max, ideal) }}>{max}</span>
                <span>/</span>
                <span className="font-bold" style={{ color: getProgressColor(ideal, ideal) }}>{ideal}</span>
            </div>
            <div>
                <div className='hintIcon ml-1 overflow-visible' data-tooltip-id="ValidAffixCountHint">
                    <span className='text-white'>?</span>
                </div>
            </div>
            <Tooltip
                id="ValidAffixCountHint"
                place="right"
                arrowColor='gray'
                render={() => <HintValidAffixCount />}
                style={{ zIndex: 9999 }} 
                />
        </div>
    )

}

function getProgressColor(value: number, limit: number) {
    if (limit <= 0) {
        return 'hsl(0, 100%, 50%)';
    }

    const ratio = Math.max(0, Math.min(value / limit, 1));
    const acceleratedRatio = Math.sqrt(ratio);
    return `hsl(${(1 - acceleratedRatio) * 120}, 100%, 50%)`;
}

//計算裝備權重
function calPartWeights(charstandard: Record<string, number>, partIndex: number): number {

    let partWeight = 5; // 四詞條有最高5次強化機會 所以才寫5
    let mainKey = '';

    // 將標準依照數值倒序排序
    const sortedStandard = Object.entries(charstandard).sort((a, b) => b[1] - a[1]);

    // 只有非花（1）與羽（2）才處理主詞條
    const { main, sub } = weight[partIndex];

    if (partIndex !== 1 && partIndex !== 2) {
        // 先找出：值不為 0、在主詞條中、且不在副詞條中的第一個 key
        const prioritized = sortedStandard.find(([key, value]) =>
            main.includes(key) && !sub.includes(key) && value !== 0
        );

        if (prioritized) {
            mainKey = prioritized[0];
            partWeight += prioritized[1] * 3;
        } else {
            // 否則只要在主詞條中即可（允許副詞條重複）
            const fallback = sortedStandard.find(([key]) => main.includes(key));
            if (fallback) {
                mainKey = fallback[0];
                partWeight += fallback[1] * 3;
            }
        }
    }

    // 副詞條：取最多 4 個不等於主詞條、存在於 sub 中的屬性
    let count = 0;
    for (const [key, value] of sortedStandard) {
        if (key !== mainKey && sub.includes(key)) {
            partWeight += value;
            count++;
            if (count === 4) break;
        }
    }

    return partWeight;
}

//計算目前有效詞條個數
function relicScore(partsIndex:number,charStandard:any,SubData:SubData,MainData:number){
    let weight = 0
    var mutl=3*MainData;//直接默認強化至滿等
    let caltype:caltype[]=[];

    //如果是手跟頭則不套用主詞條加分
    if(partsIndex!==1&&partsIndex!==2){
        weight+=mutl;
    }
    SubData.forEach(a => {
        //去除%數
        var affix=Number(a.data.toFixed(2));//實際數值
        let SubAffixType=AffixName.find((s)=>s.name===a.subaffix)!;
        //計算有效詞條數
        var affixStandard=standard.find((t)=>t.type==='sub')!.data.find((d)=>d.name===SubAffixType.fieldName)!.data;
        var cal = Number((affix / affixStandard).toFixed(2));
        
        //獲得有效詞條
        let affixmutl = charStandard[SubAffixType.type] * cal;

        caltype.push({
            type:SubAffixType.fieldName,
            affixmutl:affixmutl,
        })
       
    });
    //計算這件遺器的最大有效詞條數

    //計算分數
    caltype.forEach((ms:caltype)=>{
        if(ms.type!=='FIGHT_PROP_HP'&&ms.type!=='FIGHT_PROP_DEFENSE'&&ms.type!=='FIGHT_PROP_ATTACK')
            weight+=ms.affixmutl;
    });

    return weight;
}

//計算目前聖遺物可能最大有效詞條數(透過重洗)
function calMaxAffixCount(partsIndex:number,charStandard:any,SubData:SubData,MainData:number){
    let weight = 0;
    let mutl = 3 * MainData;//直接默認強化至滿等
    let caltype:caltype[] = [];
    let enchanceCount = 0;

    //是否含有至少一個有效詞條
    let isHaveVaildSubAffix = false;

    //單一有效詞條最高加權
    let maxWeight = 0;

    //如果是手跟頭則不套用主詞條加分
    if(partsIndex!==1&&partsIndex!==2){
        weight+=mutl;
    }

    //先針對初始值進行計算
    SubData.forEach(a => {
        let SubAffixType=AffixName.find((s)=>s.name===a.subaffix) as AffixItem;


        //如果是importer數值 直接取用計算過後的初始值
        //如果是simulator數值 則取用該詞條種類的第二低的數值作為初始值計算
        let affix = (a.initVal) 
            ? Number(a.initVal!.toFixed(2))//詞條初始值
            : SubAffixType.range![1];//詞條第二低的數值

        //計算有效詞條數
        let affixStandard = 
            standard.find((t)=>t.type==='sub')!.data.find((d)=>d.name===SubAffixType.fieldName)!.data;
        
        let cal = Number((affix / affixStandard).toFixed(2));
        
        //獲得有效詞條
        let affixmutl = charStandard[SubAffixType.type] * cal;

        //檢查是否有至少有一個效詞條
        if( affixmutl > 0){
            isHaveVaildSubAffix = true;
        }

        //檢查單一有效詞條最高加權
        if(charStandard[SubAffixType.type]  > maxWeight){
            maxWeight = charStandard[SubAffixType.type];
        }

        caltype.push({
            type:SubAffixType.fieldName,
            affixmutl:affixmutl,
        });

        enchanceCount += a.count;
       
    });

    //計算有效詞條數
    caltype.forEach((ms:caltype)=>{
        if(ms.type!=='FIGHT_PROP_HP'&&ms.type!=='FIGHT_PROP_DEFENSE'&&ms.type!=='FIGHT_PROP_ATTACK')
            weight+=ms.affixmutl;
    });

    console.log("enchanceCount",enchanceCount);


    weight += enchanceCount * maxWeight;

    return weight;
}

//製作標準
function calStand(stand:selfStand){
    //設立一個模板 根據使用者填入參數更改
    let model:Record<string,number>={
        hp: 0,
        atk: 0,
        def: 0,
        crit_rate: 0,
        crit_dmg: 0,
        elem:0,
        charge:0,
        fire_dmg:0,
        ice_dmg:0,
        water_dmg:0,
        elec_dmg:0,
        rock_dmg:0,
        wind_dmg:0,
        grass_dmg:0,
        phy_dmg:0,
        heal_rate:0
    };

    //根據有效詞條關鍵字
    stand.forEach((s)=>{
        let target=AffixName.find((a)=>a.name===s.name)!.type;
        model[target]=s.value;
    });

    return model;
}

export default EffectiveAffixLimit;