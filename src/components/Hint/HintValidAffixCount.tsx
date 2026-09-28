import React, { Component, useContext } from 'react';

function HintValidAffixCount(){


    return(
        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2 max-w-[300px]">
                <span>左側數值分別代表:</span>
                <div className="flex flex-col">
                    <span className="text-white font-bold">目前有效詞條數</span>
                    <span className="text-stone-400">
                        根據該件聖遺物目前的強化情形，配合各有效詞條權重所計算出的有效詞條數
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-white font-bold">目前最大有效詞條數</span>
                    <span className="text-stone-400">
                        根據該件聖遺物的初始詞條配置，以及有效詞條權重所計算出的最大有效詞條數
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-white font-bold">理想最大有效詞條數</span>
                    <span className="text-stone-400">
                        根據有效詞條權重，在所有詞條皆達到單項強化最大值時所計算出的理想最大有效詞條數
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-white font-bold">詞條數計算方式</span>
                    <span className="text-stone-400">
                        各詞條分別計算「詞條權重 × 詞條數值 ÷ 詞條單項強化最大值」，再將所有結果相加
                    </span>
                </div>
            </div>
        </div>
    )
}

export default HintValidAffixCount;