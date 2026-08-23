"use client"
import React, { Component } from 'react';
import "@/css/intro.scss";
//闡述為啥要使用這個工具 
function Intro(){
    //之後intro頁面可能會改成json控管
    return(
        <div className='w-4/5 mx-auto'>
            <div className='intro p-[1rem] mb-3 rounded-md w-fit flex flex-col gap-2 flex-wrap h-[90vh] max-[800px]:!w-[95%] max-[800px]:h-fit'>
                <div className='flex flex-col'>
                    <span className='text-2xl text-red-500 font-bold'>常見Q&A</span>
                    <span className='text-white'>這裡列出比較常見的幾個問題，如果有其他問題也歡迎利用巴哈私訊我</span>
                </div>
                <div className='introSub'>
                    <div className='images'>
                        <span className='question'>Q:甚麼是重洗?</span>
                        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/nahida.png`}
                            alt="icon"
                            className="inline align-middle h-[25px] w-auto ml-1"/>
                    </div>
                    <div className='answer'>
                        <span>A:原神5.7版本中推出了一個道具叫<span className='text-yellow-500 font-bold'>啟聖之塵</span></span>
                        <span className="text-md leading-tight">
                            此道具可以針對強化至滿等的五星聖遺物做詞條隨機重新分配                        
                        </span>
                    </div>
                </div>
                <div className='introSub'>
                    <div className='images'>
                        <span className='question'>Q:為啥需要重洗?</span>
                        <img    
                            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/yafa.png`}
                            alt="Good.png" width={25} height={25}
                            className='inline'/>
                    </div>
                    <div className='answer'>
                        <span >
                            A:原神雖然有自定義聖遺物道具，但成本昂貴且素材不能隨時取得，更何況使用後也不能保證強化出高品質的聖遺物。
                            這個時候就有借用啟聖之塵這個道具，如果使用得當，可以有效降低腳色聖遺物培養成本。
                        </span>
                    </div>
                </div>
                <div className="introSub">
                    <div className='images'>
                        <span className='question'>Q:這件適合重洗嗎?</span>
                        <img 
                            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/mika.png`}
                            alt="Good.png" width={25} height={25}/>
                    </div>
                    <div className='answer'>
                        <span>A:這個就是為何要使用本工具了!本工具不僅可以根據你想要的詞條配置</span>
                        <span>計算出<span className='text-red-500 font-bold'>每件聖遺物所有可能的強化組合</span>
                        以及<span className='text-red-500 font-bold'>計算出在這些組合中翻盤的機率</span></span>           
                    </div>
                </div>
                <div className="introSub">
                    <div className='images'>
                        <span className='question'>Q:目前啟聖之塵取得的管道?</span>
                        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/furina.png`}
                                    alt="Good.png" width={25} height={25}/>
                    </div>
                    <div className='answer'>
                        <p className='text-white'>A:啟聖之塵的獲得方式相當稀少，目前僅有以下幾種管道：</p>
                        <ol className='[&>li]:text-stone-400'>
                            <li><strong className='text-amber-600'>幽境危戰：</strong>最主要的獲得來源，打過指定難度或累積1200樹酯消耗可以獲得最多3根羽毛</li>
                            <li><strong className='text-amber-600'>大月卡購買：</strong>珍珠紀行跟珍珠之歌兩者購買可以均獲得1根</li>
                            <li><strong className='text-amber-600'>地圖探索：</strong>挪德卡萊、至冬地區寶庫獎勵，各個寶庫各一根</li>
                            <li><strong className='text-amber-600'>礪行修遠：</strong>每期的礪行修遠也都會給一根羽毛</li>
                            <li><strong className='text-amber-600'>不定時活動：</strong>大版本或海燈節活動也有概率送一根羽毛</li>
                        </ol>                   
                    </div>
                </div>
                <div className="introSub">
                    <div className='images'>
                        <span className='question'>Q:為啥我的遺器配置還不錯，但分數有點低?</span>
                        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/image/kokomi.png`}
                                    alt="Good.png" width={25} height={25}/>
                    </div>
                    <div className='answer'>
                        <span>A:評分的計算會牽扯到最大有效詞條數，只要你的標準帶越多，那麼你的評分會越嚴格。</span>
                        <span>基本來說有聖遺物分數有個70分以上就算是不錯的聖遺物了，80分以上都算是有點燒陽壽的產物了XD。</span>                  
                    </div>
                </div>
                <div className='flex flex-col gap-1'>
                    <span className='text-white'>如果還有重洗建議之類的問題，可以參考我這寫的這篇文章，可能會給你一些初步幫助。</span>
                    <a href='https://home.gamer.com.tw/artwork.php?sn=6278374' 
                        target='_blank' 
                        className='underline text-amber-600'>文章</a>
                </div>
            </div>
        </div>
        
    )
}

export default Intro;