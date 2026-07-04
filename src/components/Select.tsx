"use client"
import React,{useContext, useState,useEffect, useRef} from 'react';
import AffixList from '../data/AffixList';
import characters from '@/data/characters';
import SiteContext from '../context/SiteContext';
import { Tooltip } from 'react-tooltip';
import SelfDefinedSelectProps, { AffixListItem, RelicDataItem, selfStand, selfStandItem, SubSimulateDataItem } from '@/data/RelicData';
import Select, { SingleValue, ActionMeta } from 'react-select';
import dynamic from "next/dynamic";
import AffixName, { AffixItem } from '@/data/AffixName';
const LazyImage = dynamic(() => import("./LazyImage"), { ssr: false });

//部位選擇器
const PartSelect=React.memo(()=>{
    const {partArr,partsIndex,setPartsIndex,setIsSaveAble}=useContext(SiteContext);
    
    let options=[<option value={'undefined'} key={'PartsUndefined'}>請選擇</option>];

    partArr.forEach((a:string,i:number)=>{
        options.push(
            <option value={i+1} key={`PartSelect${i}`} >{a}</option>       
        )
    });

    const changeHandler = (value:any)=>{
        let targetIndex = (partArr as string[]).findIndex((p)=>p===value);
        
        if(Number.isInteger(targetIndex)){
            setPartsIndex(targetIndex+1);
            setIsSaveAble(false);
        }else
            setPartsIndex(undefined);
        
    }

    return(
        <SelfDefinedSelect
            selectName='PartSelect'
            changeHandler={changeHandler}
            options={partArr}
            selectWidth={150}
            selectedValue={partArr[partsIndex-1]} />
    )
});


//主詞條選擇
const MainAffixSelect = React.memo(() => {
    const { partsIndex, MainSelectOptions, setMainSelectOptions } = useContext(SiteContext);
    const [range, setRange] = useState<string[]|null>(null);

    useEffect(() => {
        if (Number.isInteger(parseInt(partsIndex)) && partsIndex !== undefined) {
            const found:AffixListItem = AffixList.find((s) => s.id === parseInt(partsIndex))!;
            if (found) setRange(found.main);
        } else {
            setRange(null);
        }
    }, [partsIndex]);

    // 當 range 是只有一個值時，設定 state（只設定一次）
    useEffect(() => {
        if (range && range.length === 1) {
            setMainSelectOptions(range[0]);
        }
    }, [range]);

    function MainAffixHandler(value:string){
        setMainSelectOptions(value === 'undefined' ? undefined : value);
    }

    if (!range) return null;

    if (range.length === 1) {
        return (
            <div className='w-[150px]'>
                <span className='text-white'>{range[0]}</span>
            </div>
        )
    } else {
        const options = ['請選擇',...range];

        return(
            <SelfDefinedSelect
                changeHandler={MainAffixHandler}
                selectName='MainAffixSelect'
                selectedValue={MainSelectOptions}
                selectWidth={150}
                options={options} />
        )
    }
});

type SubAffixSelectProps = {
    index: number;
};

//副詞條選擇
const SubAffixSelect=({index}:SubAffixSelectProps)=>{
    const {SubData,MainSelectOptions,partsIndex,isChangeAble,setSubData}=useContext(SiteContext);

    const [inputValue,setInputValue]=useState<string>('');
    const [inputCount,setInputCount]=useState<number>(0);

    function updateSubAffix(val:string,index:number){
        setSubData((prev:SubSimulateDataItem[])=> {
            const next = [...prev];
            next[index] = { ...next[index], subaffix: val };
            return next;
        });
    }

    function updateSubData(index:number){
        setSubData((prev:SubSimulateDataItem[]) => {
            const next = [...prev];
            const count = isNaN(Number(inputValue)) ? 0 : Number(inputValue);
            next[index] = { ...next[index], data: count };
            return next;
        });
    }

    function updateSubCount(index: number) {
        setSubData((prev: SubSimulateDataItem[]) => {
            const next = [...prev];
            const count = isNaN(Number(inputCount)) ? 0 : Number(inputCount);
            next[index] = { ...next[index], count };
            return next;
        });
    }


    function updateSubSelect(index:number) {
        let current:boolean = SubData[index].isSelect;
        let count:number = SubData.filter((s:SubSimulateDataItem) => s.isSelect).length;

        //如果是取消勾選 則直接動作
        //如果是新增勾選則需要符合限制2個的條件

        if (current || count < 2) {
            setSubData((prev:SubSimulateDataItem[]) => {
                const next = [...prev];
                next[index] = { ...next[index], isSelect:!current};
                return next;
            });
        }
    }
    
    if(MainSelectOptions!==undefined&&MainSelectOptions!=='undefined'&&partsIndex!==undefined){
        let range:string[]=AffixList.find((s)=>s.id===parseInt(partsIndex))?.sub ?? [];
        let options=[<option value={'undefined'} key={`SubaffixUndefined`}>請選擇</option>];
        //如果被已經被選定了 則也不會出現在選項
        const filteredRange = range.filter((r) => {
            if (r === '' || r === 'undefined') return true; // 保留「請選擇」或空值選項
            if (r === MainSelectOptions) return false; //如果跟主詞條相同
            const foundIndex = SubData.findIndex((s: SubSimulateDataItem) => s.subaffix === r);
            if (foundIndex === -1) return true;
            if (foundIndex === index) return true;

            return false;
        });

        //將不必要的options過濾掉後 在顯示出來 會更符合UI設計
        filteredRange.forEach((s,i)=>{
            options.push(<option value={s} key={`Subaffix${s}`}>{s}</option>)
        });

        /*
        <select defaultValue={SubData[index].subaffix} 
                onChange={(event)=>updateSubAffix(event.target.value,index)} 
                className='graySelect'
                disabled={!isChangeAble}>
                {options}
        </select>
        */

        return(
            <div className='my-1 flex flex-row items-center' key={'SubAffixSelect'+index}>
                <SelfDefinedSelect
                    options={filteredRange}
                    changeHandler={(val: string) => updateSubAffix(val, index)}
                    selectName={'SubAffix'+index}
                    selectedValue={SubData[index].subaffix} 
                    selectWidth={120}/>
                <input type='text' defaultValue={SubData[index].data}
                        onChange={(event)=>setInputValue(event.target.value)}
                        onBlur={(event)=>updateSubData(index)}
                        className='ml-2 max-w-[50px] bgInput text-center' 
                        disabled={!isChangeAble} title='詞條數值'/>
                <input type='text' defaultValue={SubData[index].count}
                        onChange={(event)=>setInputCount(parseInt(event.target.value))}
                        onBlur={(event)=>updateSubCount(index)}
                        className='ml-2 max-w-[30px] text-center bgInput' disabled={!isChangeAble}
                        title='強化次數'/>
                <input type='checkbox' title='是否指定為共享保底次數指定詞條' 
                        className='ml-2' defaultChecked={SubData[index].isSelect}
                        onChange={() => updateSubSelect(index)}
                        disabled={
                            !SubData[index].isSelect &&
                            SubData.filter((s:SubSimulateDataItem) => s.isSelect).length >= 2
                        }/>
            </div>
        )
    }else{
        return null
    }   
};

//腳色選擇器
interface optionsItem {
    value: string;
    label: string;
    engLabel: string;
    keywords: string[];
    icon: string;
}

const CharSelect = React.memo(() => {
    const { charID, setCharID, setIsSaveAble, isChangeAble } = useContext(SiteContext);

    const options: optionsItem[] = characters.map((c) => ({
        value: c.charId,
        label: c.cn_name,
        engLabel: c.name,
        keywords: c.keywords || [],
        icon: `https://enka.network/ui/UI_AvatarIcon_${c.name}.png`
    }));

    const customStyles = {
        control: (provided: any) => ({
            ...provided,
            backgroundColor: 'inherit',
            outline: 'none',
        }),
        input: (provided: any) => ({
            ...provided,
            color: 'white',
            backgroundColor: 'inherit'
        }),
        option: (provided: any, state: any) => ({
            ...provided,
            backgroundColor: state.isSelected
                ? 'darkgray'
                : state.isFocused
                ? 'gray'
                : 'rgb(36, 36, 36)',
            color: state.isSelected ? 'white' : 'black'
        }),
        menu: (provided: any) => ({
            ...provided,
            backgroundColor: 'rgb(36, 36, 36)',
            zIndex:20
        })
    };

    // 自訂義篩選
    const customFilterOption = (option: { data: optionsItem }, inputValue: string) => {
        const lowerInput = inputValue.toLowerCase();
        return (
            option.data.label.toLowerCase().includes(lowerInput) ||
            option.data.engLabel.toLowerCase().includes(lowerInput)||
            option.data.keywords.some(keyword => keyword.toLowerCase().includes(lowerInput))
        );
    };

    const LoadImgLink = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/unknown.png`;
    const selectedOption = options.find((option) => option.value === charID) ?? null;

    const handleChange = (
        option: SingleValue<optionsItem>,
        _actionMeta: ActionMeta<optionsItem>
    ) => {
        if (option) {
            setCharID(option.value);
            setIsSaveAble(false);
        }
    };

    return (
        <Select<optionsItem>
            options={options}
            className='w-[200px]'
            onChange={handleChange}
            value={selectedOption}
            isDisabled={!isChangeAble}
            styles={customStyles}
            instanceId="char-select"
            formatOptionLabel={(e: optionsItem) => (
                <div style={{ display: "flex", alignItems: "center" }}>
                    <LazyImage 
                            BaseLink={e.icon}
                            LoadImg={LoadImgLink}
                            width={30}
                            height={30}
                            style={'mr-2 rounded-[25px]'} />
                    <span className='text-white'>{e.label}</span>
                </div>
            )}
            filterOption={customFilterOption}/>
    );
});



//標準選擇
const StandardSelect=React.memo(()=>{
    const {partsIndex,selfStand,setSelfStand,isChangeAble}=useContext(SiteContext);
    const [expand,setExpand]=useState(false);

    const selectContainer = useRef<any>(null);

    //偵測點擊位置 如果點擊非本元件 則直接展開設為false
    useEffect(()=>{
        function handleClickOutside(event:any) {
            // 如果 containerRef 有值，且點擊目標不在 container 裡面
            if (selectContainer.current && !selectContainer.current.contains(event.target)) {
                setExpand(false);
            }
        }

        if (expand) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        // 清理事件
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    },[expand])

    //添加標準 目前設定先不超過六個有效 且不重複
    function addAffix(selectAffix:string){
        let target=AffixList.find((a)=>a.id===parseInt(partsIndex)) as AffixListItem;
        
        //檢查已選中的純主詞條是否存在
        const isMainOnlySelected = selfStand.some((s:selfStandItem) => target.main.includes(s.name) && !target.sub.includes(s.name));
        const isMainOnlyAffix = target.main.includes(selectAffix) && !target.sub.includes(selectAffix);
        
        //如果該詞條沒有出現在arr裡則加入 反之則移除
        if(!selfStand.some((s:selfStandItem) => s.name === selectAffix)){
            //如果為預設選項則不予選擇
            if(selectAffix===undefined)
                return;

            //如果已選中的純主詞條存在，則不允許再選純主詞條
            if(isMainOnlySelected && isMainOnlyAffix)
                return;
            
            let newItem={
                name:selectAffix,
                value:1
            }
            if(selfStand.length<6&&!(selfStand.findIndex((item:selfStandItem)=>item.name===selectAffix)>=0))
                setSelfStand((old:selfStand)=>[...old,newItem]);
        }else{
            setSelfStand((arr:selfStand)=>arr.filter((s)=>s.name!==selectAffix));
        }
    }


    if(partsIndex!==undefined){
        //依據所選部位 給出不同的選澤
        let target=AffixList.find((a)=>a.id===parseInt(partsIndex)) as AffixListItem;
        //合併所有選項 並且移除重複值
        let mergedArray:string[] = [...new Set([...target.sub, ...target.main])];
        mergedArray=mergedArray.filter((item)=>item!=='生命值'&&item!=='攻擊力'&&item!=='防禦力')

        //模仿原生select標籤 渲染每個option之div
        let optionsList=mergedArray.map((m, i) => {
            const targetAffix = AffixName.find((a)=>a.name === m) as AffixItem;
            const attrIcon = targetAffix.icon;
            const exists = selfStand.some((s:selfStandItem) => s.name === m);
            
            //檢查只會出現在主詞條的詞條種類是否選擇
            const isMainOnlySelected = selfStand.some((s:selfStandItem) => target.main.includes(s.name) && !target.sub.includes(s.name));
            const isMainOnlyAffix = target.main.includes(m) && !target.sub.includes(m);
            return(
                <div className='gap-1 px-1 hover:bg-stone-500 hover:text-white cursor-pointer flex flex-row items-center '
                    onClick={()=>addAffix(m)}
                    key={"options"+i}>
                    <div className='mr-1 flex items-center'>
                        <input  type='checkbox' 
                                checked={exists} 
                                className='border-0 w-4 h-4 accent-[dimgrey]' 
                                onChange={(event)=>console.log(event.target.value)}
                                disabled={!exists && (
                                    selfStand.length === 6 ||
                                    (isMainOnlySelected && isMainOnlyAffix)
                                )}/>
                    </div>
                    <div>
                        <img 
                            className='text-red-500'
                            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/attr/${attrIcon}.svg`} 
                            height={18} width={18} alt={targetAffix.fieldName} />
                    </div>
                    <div>
                        <span className='text-white text-sm'>{m}</span>
                    </div>
                </div>
            )
        });

        return(
                <div className='flex flex-col' ref={selectContainer}>
                    <div className='flex flex-row flex-wrap items-baseline'>
                        <div className='w-[180px] min-w-fit'>
                            <div className='relative border-b-2 border-white flex flex-row justify-between' onClick={()=>setExpand(!expand)}>
                                <div>
                                    <span className='ml-1 text-white'>請選擇</span>
                                </div>
                                <div>
                                    <img
                                        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/arrow_drop.svg`}
                                        className={`transition-transform duration-300 ${expand ? 'rotate-180' : 'rotate-0'}`}
                                        alt="arrow"/>
                                </div>
                            </div>
                            {expand&&(
                                <div className="absolute overflow-y-scroll flex flex-col gap-1 graySelect w-[inherit] h-[150px] border-[1px] hide-scrollbar border-stone-700 p-1 z-10">
                                    {optionsList}
                                </div>
                            )}
                        </div>
                        <div className='hintIcon ml-1 overflow-visible' data-tooltip-id="StandardHint">
                            <span className='text-white'>?</span>
                        </div>
                    </div>
                    <Tooltip id="StandardHint" 
                        place="top-start"
                        arrowColor='gray'
                        render={()=>
                            <div className='flex flex-col'>
                                <span className='text-white'>根據個人需求</span>
                                <span className='text-yellow-400'>選擇不重複的詞條種類(包含主詞條)</span>
                                <div className='mt-2 flex flex-col'>
                                    <span className='font-bold text-white'>注意事項</span>
                                    <span className='!text-red-500'>有效詞條選擇最多保有6個。</span>
                                    <span className='text-red-500'>如果已選擇6項，則其餘選項將無法選取。</span>
                                </div>
                            </div>
                        }/>
                </div>
        )
    }else{
        return null
    }
});

//遺器選擇
const RelicSelect=()=>{
    const {RelicDataArr,relicIndex,setRelicIndex}=useContext(SiteContext);
    const unknowRelicImg = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/unknownRelic.png`;
    if(RelicDataArr.length !== 0 ){
        let list = RelicDataArr.map((r:any,i:number)=>{
            const firstData = Object.values(r)[0] as RelicDataItem;
            if (!firstData) return null;

            const icon = firstData?.relic?.flat?.icon;
            if (!icon) return null;

            const reliclink = `https://enka.network/ui/${icon}.png`;
    
            return(
                <div className={`rounded-[50px] mx-2 mb-2 cursor-pointer p-2 border-[3px] max-[500px]:mx-1 max-[500px]:p-1 max-[500px]:border-[2px] ${(relicIndex === i)?"border-yellow-600":"border-gray-300"}`} 
                    key={'RelicSelect'+i}
                    onClick={()=>setRelicIndex(i)}>
                    <LazyImage 
                        BaseLink={reliclink}
                        LoadImg={unknowRelicImg}
                        width={50}
                        height={50}
                        style={'max-[500px]:w-[40px]'} />
                </div>
            )
        })
    
        return(
            <div className='w-4/5 flex flex-col pt-1 max-[500px]:w-full'>
                <div className='flex flex-row items-baseline max-[500px]:w-full max-[500px]:mx-auto'>
                    <span className='text-red-600 font-bold text-lg'>聖遺物匹配結果</span>
                    <div className='hintIcon ml-2 overflow-visible'
                        data-tooltip-id="RelicSelectHint">
                        <span className='text-white'>?</span>
                    </div>
                </div>
                <div className='flex flex-row flex-wrap max-[500px]:justify-between my-2 max-[900px]:w-[100%]'>
                    {list}
                </div>
            </div>
        )
    }else{
        return null;
    }
};


//自訂義單選select
//選項 相關方法 設定state
const SelfDefinedSelect=(props:SelfDefinedSelectProps)=>{
    const {options,changeHandler,selectedValue,selectName,selectWidth}=props; 
    const {isChangeAble}=useContext(SiteContext);
    const [expand,setExpand]=useState(false);

    const selectContainer = useRef<HTMLDivElement>(null);

    //偵測點擊位置 如果點擊非本元件 則直接展開設為false
    useEffect(()=>{
        function handleClickOutside(event:MouseEvent) {
            // 如果 containerRef 有值，且點擊目標不在 container 裡面
            if(event.target){
                if (selectContainer.current &&  event.target instanceof Node &&!selectContainer.current.contains(event.target)) {
                    setExpand(false);
                }
            }
            
        }

        if (expand&&isChangeAble) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        // 清理事件
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    },[expand])

    
    function selectHandler(value:any){
        changeHandler(value);
        setExpand(false);
    }

    const optionsList = options.map((option,i)=>{
        return(
            <div key={`${selectName}_options${i}`} className='cursor-pointer  hover:bg-stone-500 px-1 w-[inherit]' onClick={()=>selectHandler(option)}>
                <span className={`${(option===selectedValue)?'text-yellow-400':'text-white'}`}>{option}</span>
            </div>
        )
    });
    

    return (
        <div className="relative flex flex-col" ref={selectContainer}>
            <div className={`relative flex flex-row w-[${selectWidth}px] justify-between border-b-2 border-white cursor-pointer`} 
                    onClick={() => setExpand(!expand)}>
                <div>
                    <span className="ml-1 text-white text-md">
                        {selectedValue || '請選擇'}
                    </span>
                </div>
                <div className='flex items-center'>
                    <img 
                        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/arrow_drop.svg`}
                        className={`transition-transform duration-300 ${expand && isChangeAble ? 'rotate-180' : 'rotate-0'}`}
                        width={15} height={15}
                        alt="arrow"/>
                </div>
            </div>
            {expand && isChangeAble && (
                <div className={`absolute top-full left-0 z-10 w-[${selectWidth}px] max-h-[150px] overflow-y-auto graySelect border border-stone-700 hide-scrollbar flex flex-col gap-0.5 p-1`}>
                    {optionsList} 
                </div>
            )}
        </div>
    );


}

//遺器模式自選
const RelicDataModeSelect = () =>{
    const {changeAffixCount,RelicDataArr,relicIndex,PieNums,AffixCount} = useContext(SiteContext);

    if(!PieNums) return null;


    //如果該聖遺物有三詞條跟四詞條的可能 則提供切換按鈕
    if(RelicDataArr[relicIndex][3] && RelicDataArr[relicIndex][4]){
        return(
            <>
                <div className='flex flex-row items-center max-[700px]:mx-auto'>
                    <button className='underline cursor-pointer' onClick={()=>changeAffixCount()}>{(AffixCount===3)?'目前為3詞條':'目前為4詞條'}</button>
                    <div className='hintIcon ml-2 overflow-visible'
                        data-tooltip-id="AffixCountChangeHint">
                        <span className='text-white'>?</span>
                    </div>
                </div>
                <Tooltip id="AffixCountChangeHint" 
                    place='right-start'
                    arrowColor='gray'
                    render={()=>{
                        return(
                            <div className='max-w-[300px]'>
                                <div>
                                    <span>此按鈕可以切換該聖遺物至3詞條或4詞條模式</span>
                                </div>
                                <div className='mt-2'>
                                    <span className='text-yellow-400'>目前API無法提供該聖遺物屬於初始3或4詞條，才會設計切換按鈕。</span>
                                </div>
                            </div>
                        )
                    }}/>
            </>
        )
    }
    
    //反之則只顯示提示語
    let hint = "";
    
    if(RelicDataArr[relicIndex][3] ){
        hint = "該聖遺物必為初始3詞條";
    }else if(RelicDataArr[relicIndex][4]){
        hint = "該聖遺物必為初始4詞條";
    }
    
    return(
        <div className='flex flex-row items-center max-[700px]:mx-auto'>
            <span className='text-white'>{hint}</span>
        </div>
    )
}


export {StandardSelect,MainAffixSelect,SubAffixSelect,PartSelect,CharSelect,RelicSelect,RelicDataModeSelect}