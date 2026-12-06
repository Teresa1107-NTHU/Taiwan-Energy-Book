
const ENERGY_SUBMIT_URL =
    "https://script.google.com/macros/s/AKfycbyw8ZH5ToyfYPXwxqLOchz1zZNEnjVnm7iqUeU9wiZJrQHIjvTu58VfbCzYuT-YCXo/exec";

    function collectEnergyAnswers(
    participantInfo = {}
) {

    return {

        research_id:
            participantInfo.research_id || "",

        gender:
            participantInfo.gender || "",


        start_q1:
            localStorage.getItem(
                "energy_answer_start_q1"
            ) || "",

        start_q2:
            localStorage.getItem(
                "energy_answer_start_q2"
            ) || "",


        thermal:
            localStorage.getItem(
                "energy_quiz_thermal_quiz_1"
            ) || "",

        nuclear:
            localStorage.getItem(
                "energy_quiz_nuclear_quiz_1"
            ) || "",

        wind:
            localStorage.getItem(
                "energy_quiz_wind_quiz_1"
            ) || "",

        hydro:
            localStorage.getItem(
                "energy_quiz_hydro_quiz_1"
            ) || "",

        solar:
            localStorage.getItem(
                "energy_quiz_solar_quiz_1"
            ) || "",

        tokamak:
            localStorage.getItem(
                "energy_quiz_tokamak_quiz_1"
            ) || "",


        discover:
            localStorage.getItem(
                "energy_answer_discover_reflection"
            ) || "",


        // =========================
        // CHALLENGE 01：新版
        // =========================

        vacuum_predict:
            localStorage.getItem(
                "energy_answer_vacuum_predict"
            ) || "",


        // 新版已取消預測理由題
        // 保留欄位以相容原本的 Google Sheets

        vacuum_reason: "",


        vacuum_observe:
            localStorage.getItem(
                "energy_answer_vacuum_observe"
            ) || "",


        vacuum_explain:
            localStorage.getItem(
                "energy_answer_vacuum_explain"
            ) || "",


        fuel_predict:
            localStorage.getItem(
                "energy_answer_fuel_predict"
            ) || "",

        fuel_observe:
            localStorage.getItem(
                "energy_answer_fuel_observe"
            ) || "",

        fuel_explain:
            localStorage.getItem(
                "energy_answer_fuel_explain"
            ) || "",


        review_q1:
            localStorage.getItem(
                "energy_answer_review_q1"
            ) || "",

        review_q2:
            localStorage.getItem(
                "energy_answer_review_q2"
            ) || "",

        review_q3:
            localStorage.getItem(
                "energy_answer_review_q3"
            ) || ""

    };

}

/* =========================================================
   B5：送出前的研究資料完整性檢查
========================================================= */

function validateResearchAnswers() {

    const groups = [

        {
            label: "先想一想",

            savedKey:
                "energy_answer_saved_start",

            answerKeys: [

                "energy_answer_start_q1",

                "energy_answer_start_q2"

            ]
        },

        ...[

            ["thermal", "火力發電"],

            ["nuclear", "核能發電"],

            ["wind", "風力發電"],

            ["hydro", "水力發電"],

            ["solar", "太陽光電"],

            ["tokamak", "Tokamak"]

        ].map(([key, label]) => ({

            label,

            savedKey:
                `energy_quiz_saved_${key}_quiz_1`,

            answerKeys: [
                `energy_quiz_${key}_quiz_1`
            ]

        })),

        {
            label: "整理發現",

            savedKey:
                "energy_answer_saved_discover_reflection",

            answerKeys: [
                "energy_answer_discover_reflection"
            ]
        },

        {
            label: "Alpha-E Challenge 01",

            savedKey:
                "energy_answer_saved_alpha_challenge_1",

            answerKeys: [

                "energy_answer_vacuum_predict",

                "energy_answer_vacuum_observe",

                "energy_answer_vacuum_explain"

            ]
        },

        {
            label: "Alpha-E Challenge 02",

            savedKey:
                "energy_answer_saved_alpha_challenge_2",

            answerKeys: [

                "energy_answer_fuel_predict",

                "energy_answer_fuel_observe",

                "energy_answer_fuel_explain"

            ]
        },

        {
            label: "最後學習整理",

            savedKey:
                "energy_answer_saved_review",

            answerKeys: [

                "energy_answer_review_q1",

                "energy_answer_review_q2",

                "energy_answer_review_q3"

            ]
        }

    ];


    const missing = groups.filter(group => {

        const saved =
            localStorage.getItem(group.savedKey)
            === "yes";


        const answersComplete =
            group.answerKeys.every(key => {

                const answer =
                    localStorage.getItem(key);

                return !!(
                    answer && answer.trim()
                );

            });


        return !saved || !answersComplete;

    }).map(group => group.label);


    return {

        ok: missing.length === 0,

        missing

    };

}

async function submitEnergyAnswers(
    participantInfo
) {

    const data =
        collectEnergyAnswers(
            participantInfo
        );


    await fetch(
        ENERGY_SUBMIT_URL,
        {
            method: "POST",

            mode: "no-cors",

            headers: {
                "Content-Type":
                    "text/plain;charset=utf-8"
            },

            body:
                JSON.stringify(data)
        }
    );


    return true;
}

function requestSubmissionInfo() {

    // =========================
    // 1. 輸入研究編號
    // =========================
    const researchId =
        window.prompt(

            "請輸入研究人員發給你的研究編號。\n\n" +

            "請依照編碼牌上的內容輸入，" +
            "不要輸入姓名或學號："

        );

    /*
     * 按「取消」
     */
    if (researchId === null) {

        return null;

    }


    /*
     * 不可空白
     */
    if (!researchId.trim()) {

        window.alert(
            "研究編號不可空白，請重新送出。"
        );

        return null;

    }


    // =========================
    // 2. 輸入生理性別
    // =========================
    const genderInput =
        window.prompt(
            "請輸入生理性別：\n\n" +
            "1：生理男\n" +
            "2：生理女"
        );


    if (genderInput === null) {

        return null;

    }


    const genderMap = {

        "1": "生理男",
        "2": "生理女"

    };


    const gender =
        genderMap[
        genderInput.trim()
        ];


    if (!gender) {

        window.alert(
            "生理性別輸入錯誤，請輸入 1 或 2。"
        );

        return null;

    }

    const confirmed =
        window.confirm(

            "請確認你的研究資料：\n\n" +

            "研究編號：" +
            researchId.trim() +
            "\n" +

            "生理性別：" +
            gender +
            "\n\n" +

            "確認無誤後，按下確定送出。" +

            "\n若需要修改，請按取消。"

        );


    if (!confirmed) {

        return null;

    }

    return {

        research_id:
            researchId.trim(),

        gender:
            gender

    };

}

/* =========================================================
   B6：共用 3D 模型載入管理
========================================================= */


/*
 * 使用 WeakMap 保存各 iframe 的載入狀態。
 * 避免同一個 iframe 被重複初始化。
 */

const modelLoadStates = new WeakMap();


function bindLearningModelLoad(
    iframe,
    statusId,
    modelName,
    reloadModel
) {

    if (!iframe) return;


    /* 避免重複綁定 */

    if (modelLoadStates.has(iframe)) {

        return;

    }


    const status =
        document.getElementById(statusId);

    if (!status) return;


    const state = {

        loaded: false,

        slowTimer: null,

        hideTimer: null

    };


    modelLoadStates.set(
        iframe,
        state
    );


    status.classList.remove(
        "ready",
        "model-load-slow"
    );


    status.setAttribute(
        "role",
        "status"
    );

    status.setAttribute(
        "aria-live",
        "polite"
    );


    status.textContent =
        `正在載入${modelName} 3D 模型……`;


    /*
     * 確認此 iframe
     * 仍然是目前頁面使用的模型。
     */

    function isCurrentModel() {

        return (

            iframe.isConnected &&

            document.getElementById(
                iframe.id
            ) === iframe

        );

    }


    /* 模型頁面載入完成 */

    iframe.addEventListener(
        "load",
        () => {

            if (!isCurrentModel()) return;


            state.loaded = true;


            clearTimeout(
                state.slowTimer
            );

            clearTimeout(
                state.hideTimer
            );


            status.classList.remove(
                "ready",
                "model-load-slow"
            );


            status.textContent =
                "模型頁面已載入，請待模型畫面出現後開始操作。";


            state.hideTimer =
                setTimeout(() => {

                    if (!isCurrentModel()) return;

                    status.classList.add(
                        "ready"
                    );

                }, 2500);

        }
    );


    /* 載入時間較長時顯示提示 */

    state.slowTimer =
        setTimeout(() => {

            if (

                state.loaded ||

                !isCurrentModel()

            ) return;


            status.classList.add(
                "model-load-slow"
            );


            status.replaceChildren();


            const message =
                document.createElement("div");

            message.textContent =
                "模型載入時間較長，可以繼續等待或重新載入。";


            const retryBtn =
                document.createElement("button");


            retryBtn.type =
                "button";

            retryBtn.className =
                "model-retry-btn";

            retryBtn.textContent =
                "重新載入模型";


            retryBtn.addEventListener(
                "click",
                () => {

                    if (!isCurrentModel()) return;

                    reloadModel();

                }
            );


            status.append(
                message,
                retryBtn
            );

        }, 20000);
    /* 初次載入時，先綁定事件再設定網址 */

    const initialUrl =
        iframe.dataset.modelSrc;


    if (initialUrl) {

        iframe.removeAttribute(
            "data-model-src"
        );

        iframe.src =
            initialUrl;

    }
}


/* 清除舊模型的計時器 */

function disposeLearningModelLoad(iframe) {

    if (!iframe) return;


    const state =
        modelLoadStates.get(iframe);


    if (!state) return;


    clearTimeout(
        state.slowTimer
    );


    clearTimeout(
        state.hideTimer
    );


    modelLoadStates.delete(
        iframe
    );

}


/* 檢查 iframe 頁面是否完成載入 */

function canUseLearningModel(iframe) {

    if (

        !iframe ||

        !iframe.contentWindow

    ) {

        showLearningToast(
            "模型尚未載入，請稍後再操作。"
        );

        return false;

    }


    const state =
        modelLoadStates.get(iframe);


    if (!state || !state.loaded) {

        showLearningToast(
            "模型仍在載入中，請等待模型畫面出現後再操作。"
        );

        return false;

    }


    return true;

}

// =====================================================
// 火力發電 Unity 網頁控制
// =====================================================
const thermalSteps = [

    {
        title: "液化天然氣儲槽",
        english: "LNG Storage Tank",
        description:
            "儲存發電所需的液化天然氣。天然氣中的化學能是整套發電系統最初的能量來源。",
        energy:
            "化學能"
    },

    {
        title: "熱回收蒸汽產生器",
        english: "Heat Recovery Steam Generator",
        description:
            "回收燃氣渦輪機排出的高溫氣體，利用其中的熱能加熱水並產生蒸氣。HRSG 本身不是直接產生電能的設備。",
        energy:
            "熱能傳遞"
    },

    {
        title: "蒸汽渦輪機",
        english: "Steam Turbine",
        description:
            "高溫、高壓蒸氣推動葉片與轉軸旋轉，將蒸氣所攜帶的能量轉換成機械能。",
        energy:
            "熱能 → 機械能"
    },

    {
        title: "煙囪",
        english: "Stack",
        description:
            "將燃燒後的氣體排出系統。煙囪負責排氣，不是產生電能的設備。",
        energy:
            "燃燒後氣體排放"
    },

    {
        title: "冷凝器",
        english: "Condenser",
        description:
            "將通過汽輪機後的蒸氣冷卻並凝結回水，使水可以再次進入蒸汽循環。",
        energy:
            "蒸氣 → 水"
    },

    {
        title: "給水泵",
        english: "Feedwater Pump",
        description:
            "將冷凝後的水送回熱回收蒸汽產生器，使水可以持續循環使用。",
        energy:
            "水循環"
    },

    {
        title: "冷卻塔",
        english: "Cooling Tower",
        description:
            "將冷卻水中的多餘熱量排放到環境中，使冷卻水降溫後可以再次使用。",
        energy:
            "移除多餘熱量"
    },

    {
        title: "冷卻水泵",
        english: "Cooling Water Pump",
        description:
            "讓冷卻水在冷凝器與冷卻塔之間循環，協助系統持續帶走多餘熱量。",
        energy:
            "冷卻循環"
    },

    {
        title: "發電機",
        english: "Generator",
        description:
            "接收汽輪機傳來的旋轉機械能，再利用電磁感應將機械能轉換成電能。",
        energy:
            "機械能 → 電能"
    },

    {
        title: "變壓器",
        english: "Transformer",
        description:
            "調整發電機輸出電力的電壓，使電能更適合後續輸電與配電。",
        energy:
            "電能傳輸"
    },

    {
        title: "電力負載",
        english: "Electrical Load",
        description:
            "代表最後使用電能的用電端。模型中的燈泡可以用來觀察輸出效果的變化。",
        energy:
            "電能 → 使用"
    }

];

let thermalCurrentStep = -1;


// =====================================================
// 傳送一般控制指令給 Unity
// =====================================================
function sendThermalCommand(command) {

    const iframe =
        document.getElementById(
            "thermalUnity"
        );


    if (!canUseLearningModel(iframe)) {

        return false;

    }


    iframe.contentWindow.postMessage(

        {

            type: "THERMAL_COMMAND",

            command: command

        },

        "*"

    );


    return true;

}

// =====================================================
// 下一步
// =====================================================
function thermalNext() {

    const slider =
        document.getElementById("thermalGasSlider");

    const gasValue =
        slider ? Number(slider.value) : 0;


    // Gas Input = 0 時，不允許繼續導覽
    if (gasValue <= 0) {
        updateThermalHint();
        return;
    }


    // 已經到最後一步
    if (
        thermalCurrentStep >=
        thermalSteps.length - 1
    ) {
        return;
    }
    if (!sendThermalCommand("NEXT")) {

        return;

    }


    thermalCurrentStep++;

    updateThermalPanel();
}

// =====================================================
// 上一步
// =====================================================

function thermalPrevious() {

    if (thermalCurrentStep <= 0) {
        return;
    }
    if (!sendThermalCommand("PREVIOUS")) {

        return;

    }


    thermalCurrentStep--;

    updateThermalPanel();

}


// =====================================================
// 重設
// =====================================================
/* =========================================================
   B6：重新載入火力 Unity 模型
========================================================= */

function reloadThermalModel() {

    const wrapper =
        document.getElementById(
            "thermalViewerWrapper"
        );

    const oldIframe =
        document.getElementById(
            "thermalUnity"
        );


    if (!wrapper || !oldIframe) {

        return;

    }


    /*
     * 保留原有 iframe 屬性，
     * 包含 sandbox 與模型網址。
     */

    const modelUrl =
        oldIframe.getAttribute("src");

    const iframe =
        oldIframe.cloneNode(false);


    iframe.removeAttribute("src");


    disposeLearningModelLoad(
        oldIframe
    );


    oldIframe.remove();


    thermalCurrentStep = -1;


    const slider =
        document.getElementById(
            "thermalGasSlider"
        );


    if (slider) {

        slider.value = 0;

    }


    bindLearningModelLoad(

        iframe,

        "thermalModelStatus",

        "火力",

        reloadThermalModel

    );


    iframe.src = modelUrl;


    wrapper.appendChild(iframe);


    setThermalGas(0);

    updateThermalPanel();

    updateThermalHint();

}
function thermalReset() {

    if (!sendThermalCommand("RESET")) {

        return;

    }


    thermalCurrentStep = -1;

    /*
     * Gas Input 回到 0。
     */
    const slider =
        document.getElementById(
            "thermalGasSlider"
        );

    if (slider) {
        slider.value = 0;
    }

    setThermalGas(0);
    updateThermalPanel();
    updateThermalHint();
}


// =====================================================
// 更新網頁說明
// =====================================================

function updateThermalPanel() {

    const number =
        document.getElementById(
            "thermalStepNumber"
        );

    const title =
        document.getElementById(
            "thermalStepTitle"
        );

    const description =
        document.getElementById(
            "thermalStepDescription"
        );

    const energyTag =
        document.getElementById(
            "thermalEnergyTag"
        );

    const prevBtn =
        document.getElementById(
            "thermalPrevBtn"
        );

    const nextBtn =
        document.getElementById(
            "thermalNextBtn"
        );

    const resetBtn =
        document.getElementById(
            "thermalResetBtn"
        );

    const progress =
        document.getElementById(
            "thermalProgressText"
        );

    const panel =
        document.querySelector(
            ".thermal-control-panel"
        );


    if (
        !number ||
        !title ||
        !description
    ) {
        return;
    }


    // =========================
    // 尚未開始
    // =========================

    if (thermalCurrentStep < 0) {

        if (resetBtn) {
            resetBtn.disabled = true;
        }

        number.textContent =
            "準備開始";

        title.innerHTML =
            `天然氣火力發電
             <span class="thermal-title-en">
                 Natural Gas Power Generation
             </span>`;

        description.textContent =
            "先調整下方的天然氣輸入量（Gas Input），讓天然氣進入系統，再開始觀察發電流程。";

        if (energyTag) {
            energyTag.textContent =
                "能量來源：天然氣";
        }

        if (prevBtn) {
            prevBtn.disabled = true;
        }


        /*
         * 是否可以開始，
         * 由目前 Gas Input 判斷。
         */
        const slider =
            document.getElementById(
                "thermalGasSlider"
            );

        const gasValue =
            slider
                ? Number(slider.value)
                : 0;

        if (nextBtn) {
            nextBtn.disabled =
                gasValue <= 0;

            nextBtn.textContent =
                "開始導覽";
        }

        if (progress) {
            progress.textContent =
                gasValue > 0
                    ? "已設定天然氣輸入，可以開始導覽"
                    : "調整天然氣輸入後即可開始";
        }

        if (panel) {
            panel.classList.remove(
                "complete"
            );
        }

        return;
    }


    // =========================
    // 導覽中
    // =========================

    const step =
        thermalSteps[
        thermalCurrentStep
        ];

    if (resetBtn) {
        resetBtn.disabled = false;
    }

    number.textContent =
        `STEP ${thermalCurrentStep + 1} / ${thermalSteps.length}`;

    title.innerHTML =
        `${step.title}
     <span class="thermal-title-en">
         ${step.english}
     </span>`;

    description.textContent =
        step.description;


    if (energyTag) {
        energyTag.textContent =
            step.energy;
    }


    if (prevBtn) {
        prevBtn.disabled =
            thermalCurrentStep === 0;
    }


    // =========================
    // 最後一步
    // =========================
    const isLastStep =
        thermalCurrentStep ===
        thermalSteps.length - 1;

    if (nextBtn) {

        const slider =
            document.getElementById("thermalGasSlider");

        const gasValue =
            slider ? Number(slider.value) : 0;

        if (isLastStep) {

            nextBtn.textContent =
                "導覽完成 ✓";

            nextBtn.disabled = true;

        } else {

            nextBtn.textContent =
                "下一步";

            // Gas = 0 時維持鎖定
            nextBtn.disabled =
                gasValue <= 0;
        }
    }

    if (progress) {

        progress.textContent =
            isLastStep
                ? "你已經完成火力發電流程導覽"
                : `正在查看第 ${thermalCurrentStep + 1} 個設備`;
    }

    if (panel) {

        panel.classList.toggle(
            "complete",
            isLastStep
        );
    }

    updateThermalHint();
}


// =====================================================
// Gas Input Slider
// =====================================================
function setThermalGas(value) {

    const numericValue =
        Number(value);

    const valueText =
        document.getElementById("thermalGasValue");

    if (valueText) {
        valueText.textContent =
            Math.round(numericValue);
    }


    // 傳給 Unity
    const iframe =
        document.getElementById("thermalUnity");

    if (
        iframe &&
        iframe.contentWindow
    ) {
        iframe.contentWindow.postMessage(
            {
                type: "THERMAL_GAS",
                value: String(numericValue)
            },
            "*"
        );
    }


    // =========================
    // 控制下一步按鈕
    // =========================

    const nextBtn =
        document.getElementById("thermalNextBtn");

    const isLastStep =
        thermalCurrentStep === thermalSteps.length - 1;

    if (nextBtn) {

        if (isLastStep) {
            nextBtn.disabled = true;
        } else {
            nextBtn.disabled =
                numericValue <= 0;
        }
    }
    updateThermalHint();
}

// =====================================================
// 頁面載入時初始化火力控制面板
// =====================================================
document.addEventListener(
    "DOMContentLoaded",
    () => {

        const slider =
            document.getElementById(
                "thermalGasSlider"
            );

        const iframe =
            document.getElementById(
                "thermalUnity"
            );


        if (!slider || !iframe) {

            return;

        }


        bindLearningModelLoad(

            iframe,

            "thermalModelStatus",

            "火力",

            reloadThermalModel

        );


        slider.value = 0;

        thermalCurrentStep = -1;


        slider.addEventListener(
            "input",
            () => {

                setThermalGas(
                    slider.value
                );

            }
        );


        /* 初始化中文操作介面 */

        setThermalGas(0);

        updateThermalPanel();

    }
);

console.log(
    "THERMAL LEARNING MODULE LOADED"
);

function updateThermalHint() {
    const hint = document.getElementById("thermalStartHint");
    const icon = document.getElementById("thermalHintIcon");
    const title = document.getElementById("thermalHintTitle");
    const text = document.getElementById("thermalHintText");

    if (!hint || !icon || !title) return;

    hint.classList.remove("ready", "started", "complete");
    hint.classList.add("started");

    icon.textContent = "↔";
    title.textContent = "試著拉動滑桿比較看看";

    if (text) {
        text.textContent = "";
    }
}

// =====================================================
// 核能發電自動同步導覽
// =====================================================
const NUCLEAR_MODEL_URL =
    "https://my-3d-proxy.loveleehom9.workers.dev/npp-pwr";

const nuclearSteps = [

    {
        title: "反應爐建築",
        english: "Reactor Building",
        description:
            "反應爐建築主要由鋼筋混凝土構成，容納核能發電廠的重要設備，主要功能是提升正常運轉與事故情況下的安全性。",
        energy:
            "安全與防護"
    },

    {
        title: "反應爐",
        english: "Reactor",
        description:
            "反應爐是核燃料進行受控核分裂的地方。核分裂釋放的核能會轉換成熱能，再用來產生電力。壓水式反應爐（PWR）使用厚壁鋼製壓力槽。",
        energy:
            "核能 → 熱能"
    },

    {
        title: "蒸汽產生器",
        english: "Steam Generator",
        description:
            "功能類似熱交換器。它把反應爐系統帶來的熱量傳給另一側的水，使水形成蒸氣，再利用蒸氣推動汽輪機。",
        energy:
            "熱能傳遞"
    },

    {
        title: "反應爐冷卻水泵",
        english: "Reactor Coolant Pump",
        description:
"反應爐冷卻水泵讓冷卻水持續循環，把反應爐產生的熱帶到蒸汽產生器。",
        energy:
    "冷卻水循環"
    },

    {
        title: "穩壓器系統",
        english: "Pressurizer System",
        description:
            "穩壓器用來協助維持反應爐冷卻系統的壓力，使系統保持適當的運轉條件。",
        energy:
            "壓力控制"
    },

    {
        title: "混凝土屏蔽",
        english: "Concrete Shielding",
        description:
            "鋼筋混凝土結構包覆並保護反應爐與重要設備，同時也作為阻隔游離輻射的重要屏障。",
        energy:
            "安全與防護"
    },

    {
        title: "汽輪機廠房",
        english: "Turbine Hall",
        description:
            "汽輪機廠房內包含利用蒸汽發電所需的主要設備，例如汽輪機、冷凝器與發電機，也可能包含汽水分離器與加熱設備。",
        energy:
            "發電設備區"
    },

    {
        title: "蒸汽汽輪機",
        english: "Steam Turbine",
        description:
            "汽輪機把蒸汽所攜帶的能量轉換成旋轉的機械能，並利用轉軸帶動發電機。",
        energy:
            "熱能 → 機械能"
    },

    {
        title: "發電機",
        english: "Electric Generator",
        description:
            "發電機把汽輪機提供的旋轉機械能轉換成電能。旋轉磁場會在定子線圈中感應出電壓。",
        energy:
            "機械能 → 電能"
    },

    {
        title: "冷凝器",
        english: "Condenser",
        description:
            "通過汽輪機後的蒸汽在冷凝器中冷卻並凝結成水，再經由系統送回蒸汽產生器。冷凝器吸收的熱則由冷卻水帶走。",
        energy:
            "蒸汽 → 水循環"
    },

    {
        title: "冷卻塔",
        english: "Cooling Tower",
        description:
            "冷卻塔主要用來降低冷凝器循環冷卻水的溫度，使冷卻水可以持續循環使用。",
        energy:
            "散熱與冷卻"
    },

    {
        title: "電力輸出",
        english: "Power Output",
        description:
            "淨電力輸出表示實際送入電網的電力。發電廠本身也會消耗一部分所產生的電力來維持設備運轉。",
        energy:
            "電能 → 電網"
    },

    {
        title: "汽水分離再熱器",
        english: "Moisture Separator Reheater",
        description:
            "汽水分離再熱器（MSR）會移除高壓汽輪機出口蒸汽中的水分，並在蒸汽進入低壓汽輪機前重新加熱，以提升效率並減少汽輪機葉片受到侵蝕。",
        energy:
            "蒸汽品質與效率"
    }

];

let nuclearCurrentStep = -1;

// =====================================================
// 取得核能 iframe
// =====================================================
function getNuclearIframe() {

    return document.getElementById(
        "nuclearModel"
    );

}

// =====================================================
// 傳送控制訊號給核能模型
// =====================================================
function sendNuclearAction(action) {

    const iframe =
        getNuclearIframe();


    if (!canUseLearningModel(iframe)) {

        return false;

    }


    iframe.focus();

    iframe.contentWindow.focus();


    iframe.contentWindow.postMessage(
        action,
        "*"
    );


    return true;

}

// =====================================================
// 下一步
// =====================================================
function nuclearNext() {

    if (
        nuclearCurrentStep >=
        nuclearSteps.length - 1
    ) {
        return;
    }

    /*
     * 先控制模型。
     * 訊號成功送出後，中文導覽才前進。
     */
    if (
        !sendNuclearAction(
            "ACTION_NEXT_STEP"
        )
    ) {
        return;
    }

    nuclearCurrentStep += 1;

    updateNuclearPanel();
}

// =====================================================
// 上一步
// =====================================================
function nuclearPrevious() {

    if (
        nuclearCurrentStep <= 0
    ) {
        return;
    }

    if (
        !sendNuclearAction(
            "ACTION_PREV_STEP"
        )
    ) {
        return;
    }

    nuclearCurrentStep -= 1;

    updateNuclearPanel();
}

// =====================================================
// 重設
// =====================================================
function nuclearReset() {

    const wrapper =
        document.getElementById(
            "nuclearViewerWrapper"
        );

    if (!wrapper) return;


    const oldIframe =
        getNuclearIframe();


    if (oldIframe) {

        disposeLearningModelLoad(
            oldIframe
        );

        oldIframe.remove();

    }


    const iframe =
        document.createElement("iframe");


    iframe.id =
        "nuclearModel";

    iframe.title =
        "壓水式核能發電 3D 互動模型";

    iframe.loading =
        "eager";

    iframe.allowFullscreen =
        true;


    nuclearCurrentStep = -1;


    bindNuclearIframeLoad(iframe);


    iframe.src =
        NUCLEAR_MODEL_URL;


    wrapper.appendChild(iframe);


    updateNuclearPanel();

}

// =====================================================
// 更新核能文字導覽
// =====================================================
function updateNuclearPanel() {

    const number =
        document.getElementById(
            "nuclearStepNumber"
        );

    const title =
        document.getElementById(
            "nuclearStepTitle"
        );

    const description =
        document.getElementById(
            "nuclearStepDescription"
        );

    const energy =
        document.getElementById(
            "nuclearEnergyTag"
        );

    const prevBtn =
        document.getElementById(
            "nuclearPrevBtn"
        );

    const nextBtn =
        document.getElementById(
            "nuclearNextBtn"
        );

    const resetBtn =
        document.getElementById(
            "nuclearResetBtn"
        );

    if (
        !number ||
        !title ||
        !description
    ) {
        return;
    }

    // =========================
    // 尚未開始
    // =========================
    if (nuclearCurrentStep < 0) {

        number.textContent =
            "準備開始";

        title.innerHTML =
            `壓水式核能發電
             <span class="nuclear-title-en">
                 Pressurized Water Reactor
             </span>`;

        description.textContent =
            "模型初始畫面為整體設備視圖，可先觀察各設備的位置與標籤。按下「開始導覽」後，模型會依設備順序逐步介紹；完成設備探索後，再利用下方「能源小幫手」整理完整的能量轉換流程。";

        if (energy) {
            energy.textContent =
                "能量來源：核分裂";
        }

        if (prevBtn) {
            prevBtn.disabled = true;
        }

        if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.textContent = "開始導覽";
        }

        if (resetBtn) {
            resetBtn.disabled = true;
        }

        return;
    }

    // =========================
    // 導覽中
    // =========================
    const step =
        nuclearSteps[
            nuclearCurrentStep
        ];

    if (resetBtn) {
        resetBtn.disabled = false;
    }

    number.textContent =
        `STEP ${nuclearCurrentStep + 1} / ${nuclearSteps.length}`;

    title.innerHTML =
        `${step.title}
        <span class="nuclear-title-en">
            ${step.english}
        </span>`;

    description.textContent =
        step.description;

    if (energy) {
        energy.textContent =
            step.energy;
    }

    const allowBackAndReset =
        nuclearCurrentStep >= 1;

    if (prevBtn) {
        prevBtn.disabled =
            !allowBackAndReset;
    }

    if (resetBtn) {
        resetBtn.disabled =
            !allowBackAndReset;
    }

    const isLastStep =
        nuclearCurrentStep ===
        nuclearSteps.length - 1;

    if (nextBtn) {

        if (isLastStep) {

            nextBtn.textContent =
                "導覽完成 ✓";

            nextBtn.disabled = true;

        } else {

            nextBtn.textContent =
                "下一步";

            nextBtn.disabled = false;
        }
    }
}

// =====================================================
// 核能 iframe 載入狀態
// =====================================================
function bindNuclearIframeLoad(iframe) {

    bindLearningModelLoad(

        iframe,

        "nuclearModelStatus",

        "核能",

        nuclearReset

    );

}

// =====================================================
// 核能頁面初始化
// =====================================================
document.addEventListener(
    "DOMContentLoaded",
    () => {

        const iframe =
            getNuclearIframe();

        /*
         * 只有 nuclear.html 才有這個 iframe。
         */
        if (!iframe) {
            return;
        }

        bindNuclearIframeLoad(
            iframe
        );

        nuclearCurrentStep =
            -1;

        updateNuclearPanel();

    }
);

// =====================================================
// 風力發電自動同步導覽
// 使用已測試成功的 3d-Pro postMessage 控制方式
// =====================================================
const WIND_MODEL_URL =
    "https://my-3d-proxy.loveleehom9.workers.dev/wind-energy/horizontal-axis-turbine";

const windSteps = [

    {
        title: "主軸",
        english: "Main Shaft",
        description:
            "主軸是風力機傳動系統的一部分，與轉子相連。這支低速主軸會隨著葉片與轉子旋轉，將旋轉的機械能傳往後續設備。",
        energy:
            "旋轉機械能傳遞"
    },

    {
        title: "主軸軸承",
        english: "Main Shaft Bearing",
        description:
            "主軸軸承支撐旋轉中的低速主軸，並減少零件運動時產生的摩擦，使轉子傳來的力量能穩定地傳遞。",
        energy:
            "支撐與減少摩擦"
    },

    {
        title: "轉子",
        english: "Rotor",
        description:
            "轉子主要由葉片與輪轂組成，並與主軸連接。風吹動葉片後，轉子開始旋轉，將風的動能轉換成旋轉的機械能。",
        energy:
            "風的動能 → 機械能"
    },

    {
        title: "葉片",
        english: "Blades",
        description:
            "風流過葉片時，葉片兩側的氣流與壓力差會產生升力與阻力。當升力作用使轉子旋轉時，風的動能便開始轉換成旋轉的機械能。",
        energy:
            "風的動能 → 機械能"
    },

    {
        title: "葉片變槳系統",
        english: "Blade Pitch",
        description:
            "變槳系統可以調整葉片相對於風的角度，以控制轉子的轉速與取得的風能。當風速過高時，也能調整葉片角度來降低負載並保護風力機。",
        energy:
            "控制風能擷取"
    },

    {
        title: "塔架",
        english: "Tower",
        description:
            "塔架支撐風力機的機艙與轉子，讓葉片能位於較高的位置。通常高度越高，越有機會接觸到較穩定且較強的風。",
        energy:
            "結構支撐"
    },

    {
        title: "偏航驅動系統",
        english: "Yaw Drive",
        description:
            "偏航驅動系統會旋轉機艙，使風力機能朝向目前的風向，讓葉片維持較適合取得風能的方向。",
        energy:
            "風向控制"
    },

    {
        title: "齒輪箱",
        english: "Gearbox",
        description:
            "齒輪箱利用不同齒輪將低速主軸的旋轉轉換成較適合發電機使用的轉速，再把旋轉的機械能傳到發電機。",
        energy:
            "機械能傳遞"
    },

    {
        title: "發電機",
        english: "Electric Generator",
        description:
            "葉片與轉子的旋轉經由主軸和齒輪箱傳到發電機。發電機利用磁場與線圈之間的相對運動，把旋轉的機械能轉換成電能。",
        energy:
            "機械能 → 電能"
    },

    {
        title: "轉子煞車",
        english: "Rotor Brake",
        description:
            "需要停止風力機時，可利用葉片變槳降低受風作用，再由轉子煞車協助固定轉子。它也能在維修時作為停車煞車使用。",
        energy:
            "停止與安全"
    },

    {
        title: "風速計",
        english: "Anemometer",
        description:
            "風速計用來測量風速。控制系統會利用這些資料調整葉片角度，使風力機在不同風速下能更有效率且安全地運轉。",
        energy:
            "風速偵測"
    },

    {
        title: "風向標",
        english: "Wind Vane",
        description:
            "風向標用來測量風向，並將資訊提供給偏航驅動系統，使機艙與轉子能轉向適合的方向面對來風。",
        energy:
            "風向偵測"
    },

    {
        title: "機艙",
        english: "Nacelle",
        description:
            "機艙位於塔架頂端，內部容納風力發電的重要設備，例如主軸、齒輪箱與發電機，是旋轉機械能傳遞與發電的主要設備區。",
        energy:
            "發電設備區"
    },

    {
        title: "你知道嗎？",
        english: "Did You Know?",
        description:
            "大型風力機的葉片可以非常長，有些葉片長度甚至超過 100 公尺。較大的葉片能掃過更大的面積，因此可以從風中取得更多能量。",
        energy:
            "延伸認識"
    }

];

let windCurrentStep = -1;

// =====================================================
// 取得風力 iframe
// =====================================================

function getWindIframe() {

    return document.getElementById(
        "windModel"
    );

}


// =====================================================
// 傳送控制訊號給 EnergyEncyclopedia
// 每次只送一次，不額外模擬 click
// =====================================================
function sendWindAction(action) {

    const iframe =
        getWindIframe();


    if (!canUseLearningModel(iframe)) {

        return false;

    }


    iframe.focus();

    iframe.contentWindow.focus();


    iframe.contentWindow.postMessage(
        action,
        "*"
    );


    return true;

}

// =====================================================
// 下一步
// =====================================================

function windNext() {

    if (
        windCurrentStep >=
        windSteps.length - 1
    ) {
        return;
    }


    /*
     * 先控制模型。
     * 成功送出後中文步驟才 +1。
     */
    if (
        !sendWindAction(
            "ACTION_NEXT_STEP"
        )
    ) {
        return;
    }


    windCurrentStep += 1;


    updateWindPanel();

}


// =====================================================
// 上一步
// =====================================================

function windPrevious() {

    if (
        windCurrentStep <= 0
    ) {
        return;
    }


    if (
        !sendWindAction(
            "ACTION_PREV_STEP"
        )
    ) {
        return;
    }


    windCurrentStep -= 1;


    updateWindPanel();

}


// =====================================================
// 重設
// =====================================================
function windReset() {

    const wrapper =
        document.getElementById(
            "windViewerWrapper"
        );

    if (!wrapper) return;


    const oldIframe =
        getWindIframe();


    if (oldIframe) {

        disposeLearningModelLoad(
            oldIframe
        );

        oldIframe.remove();

    }


    const iframe =
        document.createElement("iframe");


    iframe.id =
        "windModel";

    iframe.title =
        "水平軸風力發電機 3D 互動模型";

    iframe.loading =
        "eager";

    iframe.allowFullscreen =
        true;


    windCurrentStep = -1;


    bindWindIframeLoad(iframe);


    iframe.src =
        WIND_MODEL_URL;


    wrapper.appendChild(iframe);


    updateWindPanel();

}

// =====================================================
// 更新右側中文說明
// =====================================================

function updateWindPanel() {

    const number =
        document.getElementById(
            "windStepNumber"
        );

    const title =
        document.getElementById(
            "windStepTitle"
        );

    const description =
        document.getElementById(
            "windStepDescription"
        );

    const energy =
        document.getElementById(
            "windEnergyTag"
        );

    const prev =
        document.getElementById(
            "windPrevBtn"
        );

    const next =
        document.getElementById(
            "windNextBtn"
        );

    const reset =
        document.getElementById(
            "windResetBtn"
        );

    /*
     * 其他頁沒有 wind 元件時直接離開。
     * 因為這支 student-learning.js 是共用 JS。
     */
    if (
        !number ||
        !title ||
        !description
    ) {
        return;
    }

    // =========================
    // 尚未開始
    // =========================

    if (
        windCurrentStep < 0
    ) {

        number.textContent =
            "準備開始";

        title.innerHTML =
            `水平軸風力發電機
            <span class="wind-title-en">
                Horizontal-Axis Wind Turbine
            </span>`;

        description.textContent =
            "模型初始畫面為整體設備視圖，可先觀察各設備的位置與標籤。按下「開始導覽」後，模型會依設備順序逐步介紹；完成設備探索後，再利用下方「能源小幫手」整理完整的能量轉換流程。";

        if (energy) {
            energy.textContent =
                "能量來源：風";
        }

        if (prev) {
            prev.disabled =
                true;
        }

        if (next) {

            next.disabled =
                false;

            next.textContent =
                "開始導覽";
        }

        if (reset) {
            reset.disabled =
                true;
        }

        return;
    }

    // =========================
    // 導覽中
    // =========================

    const step =
        windSteps[
        windCurrentStep
        ];

    number.textContent =
        `STEP ${windCurrentStep + 1} / ${windSteps.length}`;

    title.innerHTML =
        `${step.title}
     <span class="wind-title-en">
         ${step.english}
     </span>`;

    description.textContent =
        step.description;

    if (energy) {
        energy.textContent =
            step.energy;
    }

    const allowBackAndReset =
        windCurrentStep >= 1;

    if (prev) {

        prev.disabled =
            !allowBackAndReset;

    }

    if (reset) {

        reset.disabled =
            !allowBackAndReset;

    }

    const last =
        windCurrentStep ===
        windSteps.length - 1;


    if (next) {

        next.disabled =
            last;


        next.textContent =
            last
                ? "導覽完成 ✓"
                : "下一步";

    }
}

// =====================================================
// iframe 載入狀態
// =====================================================
function bindWindIframeLoad(iframe) {

    bindLearningModelLoad(

        iframe,

        "windModelStatus",

        "風力",

        windReset

    );

}

// =====================================================
// 頁面初始化
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const iframe =
            getWindIframe();


        /*
         * 只有 wind.html 才會有這個 iframe。
         * 其他頁面不受影響。
         */
        if (!iframe) {
            return;
        }


        bindWindIframeLoad(
            iframe
        );


        document
            .getElementById(
                "windPrevBtn"
            )
            ?.addEventListener(
                "click",
                windPrevious
            );


        document
            .getElementById(
                "windNextBtn"
            )
            ?.addEventListener(
                "click",
                windNext
            );


        document
            .getElementById(
                "windResetBtn"
            )
            ?.addEventListener(
                "click",
                windReset
            );


        windCurrentStep =
            -1;


        updateWindPanel();

    }
);

// =====================================================
// 水力發電自動同步導覽
// 使用與風力相同的 postMessage 控制方式
// =====================================================
const HYDRO_MODEL_URL =
    "https://my-3d-proxy.loveleehom9.workers.dev/hydro_power_house";

const hydroSteps = [

    {
        title: "卡布蘭水輪機",
        english: "Kaplan Turbine",
        description:
            "卡布蘭水輪機可以調整導葉與轉輪葉片的角度，適合用於水頭較低、流量較大的水力發電環境。水流推動葉片旋轉，將水流的能量轉換成旋轉的機械能。",
        energy:
            "水流動能 → 機械能"
    },

    {
        title: "發電機",
        english: "Electric Generator",
        description:
            "水輪機旋轉時會帶動發電機轉子。發電機利用電磁感應，將水輪機提供的旋轉機械能轉換成電能。",
        energy:
            "機械能 → 電能"
    },

    {
        title: "壩體",
        english: "Dam Wall",
        description:
            "壩體橫跨河流並攔蓄水量，使上游形成水庫，同時建立水位高度差。這個高度差讓水具有可用來發電的重力位能。",
        energy:
            "建立水位差"
    },

    {
        title: "進水口設施",
        english: "Intake Object",
        description:
            "進水口設施將水庫中的水導入壓力水管，通常包含攔污柵與閘門，可以控制水流並在需要時停止水流進入水輪機。",
        energy:
            "控制水流"
    },

    {
        title: "蓄水庫",
        english: "Storage Reservoir",
        description:
           
    "蓄水庫儲存大量位於較高位置的水。高處的水具有重力位能，而可利用的水位高度差與放水流量，都會影響水力發電的輸出。",
        energy:
            "重力位能"
    },

    {
        title: "變壓器",
        english: "Transformer",
        description:
            "發電機產生電力後，變壓器會提高電壓，使電力更適合輸送到電網，並降低長距離輸電時的能量損失。",
        energy:
            "電能傳輸"
    },

    {
        title: "壓力水管",
        english: "Penstock",
        description:
            "壓力水管將水庫中的水送往水輪機。水從較高處往較低處流動時，重力位能逐漸轉換成水流的動能。",
        energy:
            "重力位能 → 動能"
    },

    {
        title: "尾水管",
        english: "Draft Tube",
        description:
            "尾水管位於水輪機出口下方，負責將通過水輪機後的水導向下游，同時協助提高水輪機的能量利用效率。",
        energy:
            "水流排出"
    },

    {
        title: "下游水庫",
        english: "Bottom Reservoir",
        description:
            "水通過水輪機後會流入下游水庫。在抽蓄式水力發電系統中，也可以在需要時利用幫浦將下游的水送回上游水庫，再次儲存能量。",
        energy:
            "水循環與儲能"
    }
];

let hydroCurrentStep = -1;

// =====================================================
// 取得水力 iframe
// =====================================================
function getHydroIframe() {

    return document.getElementById(
        "hydroModel"
    );

}

// =====================================================
// 傳送控制訊號給 EnergyEncyclopedia
// =====================================================
function sendHydroAction(action) {

    const iframe =
        getHydroIframe();


    if (!canUseLearningModel(iframe)) {

        return false;

    }


    iframe.focus();

    iframe.contentWindow.focus();


    iframe.contentWindow.postMessage(
        action,
        "*"
    );


    return true;

}

// =====================================================
// 下一步
// =====================================================
function hydroNext() {

    if (
        hydroCurrentStep >=
        hydroSteps.length - 1
    ) {
        return;
    }

    if (
        !sendHydroAction(
            "ACTION_NEXT_STEP"
        )
    ) {
        return;
    }

    hydroCurrentStep += 1;

    updateHydroPanel();
}

// =====================================================
// 上一步
// =====================================================
function hydroPrevious() {

    if (
        hydroCurrentStep <= 0
    ) {
        return;
    }

    if (
        !sendHydroAction(
            "ACTION_PREV_STEP"
        )
    ) {
        return;
    }

    hydroCurrentStep -= 1;

    updateHydroPanel();
}

// =====================================================
// 重設
// =====================================================
function hydroReset() {

    const wrapper =
        document.getElementById(
            "hydroViewerWrapper"
        );

    if (!wrapper) return;


    const oldIframe =
        getHydroIframe();


    if (oldIframe) {

        disposeLearningModelLoad(
            oldIframe
        );

        oldIframe.remove();

    }


    const iframe =
        document.createElement("iframe");


    iframe.id =
        "hydroModel";

    iframe.title =
        "水力發電廠 3D 互動模型";

    iframe.loading =
        "eager";

    iframe.allowFullscreen =
        true;


    hydroCurrentStep = -1;


    bindHydroIframeLoad(iframe);


    iframe.src =
        HYDRO_MODEL_URL;


    wrapper.appendChild(iframe);


    updateHydroPanel();

}

// =====================================================
// 更新右側中文說明
// =====================================================
function updateHydroPanel() {

    const number =
        document.getElementById(
            "hydroStepNumber"
        );

    const title =
        document.getElementById(
            "hydroStepTitle"
        );

    const description =
        document.getElementById(
            "hydroStepDescription"
        );

    const energy =
        document.getElementById(
            "hydroEnergyTag"
        );

    const prev =
        document.getElementById(
            "hydroPrevBtn"
        );

    const next =
        document.getElementById(
            "hydroNextBtn"
        );

    const reset =
        document.getElementById(
            "hydroResetBtn"
        );

    if (
        !number ||
        !title ||
        !description
    ) {
        return;
    }

    // =========================
    // 尚未開始
    // =========================
    if (
        hydroCurrentStep < 0
    ) {

        number.textContent =
            "準備開始";

        title.innerHTML =
            `水力發電
             <span class="hydro-title-en">
                 Hydroelectric Power
             </span>`;

        description.textContent =
            "模型初始畫面為整體設備視圖，可先觀察水庫、水輪機與發電機的位置。按下「開始導覽」後，模型會依設備順序逐步介紹；完成設備探索後，再利用下方「能源小幫手」整理完整的能量轉換流程。";

        if (energy) {
            energy.textContent =
                "能量來源：高處的水";
        }

        if (prev) {
            prev.disabled =
                true;
        }

        if (next) {

            next.disabled =
                false;

            next.textContent =
                "開始導覽";
        }

        if (reset) {
            reset.disabled =
                true;
        }

        return;
    }

    // =========================
    // 導覽中
    // =========================
    const step =
        hydroSteps[
        hydroCurrentStep
        ];

    number.textContent =
        `STEP ${hydroCurrentStep + 1} / ${hydroSteps.length}`;

    title.innerHTML =
        `${step.title}
         <span class="hydro-title-en">
             ${step.english}
         </span>`;

    description.textContent =
        step.description;

    if (energy) {
        energy.textContent =
            step.energy;
    }


    const allowBackAndReset =
        hydroCurrentStep >= 1;

    if (prev) {
        prev.disabled =
            !allowBackAndReset;
    }

    if (reset) {
        reset.disabled =
            !allowBackAndReset;
    }


    const last =
        hydroCurrentStep ===
        hydroSteps.length - 1;

    if (next) {

        next.disabled =
            last;

        next.textContent =
            last
                ? "導覽完成 ✓"
                : "下一步";
    }
}

// =====================================================
// iframe 載入狀態
// =====================================================
function bindHydroIframeLoad(iframe) {

    bindLearningModelLoad(

        iframe,

        "hydroModelStatus",

        "水力",

        hydroReset

    );

}

// =====================================================
// 水力頁面初始化
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const iframe =
            getHydroIframe();

        /*
         * 只有 hydro.html 才有 hydroModel。
         */
        if (!iframe) {
            return;
        }

        bindHydroIframeLoad(
            iframe
        );


        document
            .getElementById(
                "hydroPrevBtn"
            )
            ?.addEventListener(
                "click",
                hydroPrevious
            );


        document
            .getElementById(
                "hydroNextBtn"
            )
            ?.addEventListener(
                "click",
                hydroNext
            );


        document
            .getElementById(
                "hydroResetBtn"
            )
            ?.addEventListener(
                "click",
                hydroReset
            );


        hydroCurrentStep =
            -1;

        updateHydroPanel();
    }
);

// =====================================================
// 太陽光電自動同步導覽
// 使用與風力、水力相同的 postMessage 控制方式
// =====================================================

const SOLAR_MODEL_URL =
    "https://my-3d-proxy.loveleehom9.workers.dev/solar/photovoltaic";


const solarSteps = [

    {
        title: "你知道嗎？",
        english: "Did You Know?",
        description:
            "大規模太陽光電發電需要一定的設置空間，因此除了發電效率之外，場址、土地利用與太陽能板配置也是規劃時的重要條件。",
        energy:
            "延伸認識"
    },

    {
        title: "太陽能板",
        english: "Photovoltaic Panel",
        description:
            "太陽能板由許多太陽能電池組合而成。接收到陽光後，太陽能電池會將光能直接轉換成電能，形成直流電。",
        energy:
            "光能 → 電能"
    },

    {
        title: "太陽能電池",
        english: "Photovoltaic Cell",
        description:
            "太陽能電池是太陽光電發電的核心元件，主要由半導體材料構成。當材料吸收光的能量後，電子產生移動並形成電流。",
        energy:
            "光能 → 電能"
    },

    {
        title: "逆變器",
        english: "Inverters",
        description:
            "太陽能板產生的是直流電，而一般電網使用交流電，因此逆變器會將直流電轉換成交流電，讓產生的電力可以送往後續電力系統。",
        energy:
            "直流電 → 交流電"
    },

    {
        title: "支撐結構",
        english: "Support Structure",
        description:
            "支撐結構負責固定太陽能板，並讓面板保持適合接收陽光的方向與角度。有些系統採固定式設計，也有能追蹤太陽位置的系統。",
        energy:
            "提升光能利用"
    },

    {
        title: "地下電纜",
        english: "Underground Power Lines",
        description:
            "完成電力轉換後，交流電會透過電纜送往變電設備，將不同區域太陽能板產生的電力集中並繼續輸送。",
        energy:
            "交流電傳輸"
    },

    {
        title: "電力輸出",
        english: "Power Output",
        description:
            "太陽光電系統完成發電與電力轉換後，產生的電能會向外輸出，準備送入電網供使用者使用。",
        energy:
            "電能 → 電網"
    },

    {
        title: "變電站",
        english: "Substation",
        description:
            "變電站會調整電力系統的電壓，並包含保護、量測與控制設備，使太陽光電產生的電力能更適合送入電網。",
        energy:
            "升壓與輸電"
    },

    {
        title: "圍欄",
        english: "Fence",
        description:
            "太陽光電場周圍設置圍欄，可以避免未經允許的人員或動物進入，協助保護發電設備並維持場區安全。",
        energy:
            "場域安全"
    },

    {
        title: "草地",
        english: "Grass",
        description:
            "太陽能板周圍的植被需要適當管理，避免植物過高造成遮蔭，同時也能保留設備維修與管理所需的空間。",
        energy:
            "場域維護"
    },

    {
        title: "間隔空間",
        english: "Free Space",
        description:
            "太陽能板列與列之間需要保留適當距離，以降低彼此遮蔭，也讓維修人員與設備能在場區中移動。",
        energy:
            "避免遮蔭與方便維護"
    }

];


let solarCurrentStep = -1;


// =====================================================
// 取得太陽光電 iframe
// =====================================================

function getSolarIframe() {

    return document.getElementById(
        "solarModel"
    );

}


// =====================================================
// 傳送控制訊號給模型
// =====================================================
function sendSolarAction(action) {

    const iframe =
        getSolarIframe();


    if (!canUseLearningModel(iframe)) {

        return false;

    }


    iframe.focus();

    iframe.contentWindow.focus();


    iframe.contentWindow.postMessage(
        action,
        "*"
    );


    return true;

}

// =====================================================
// 下一步
// =====================================================

function solarNext() {

    if (
        solarCurrentStep >=
        solarSteps.length - 1
    ) {
        return;
    }

    if (
        !sendSolarAction(
            "ACTION_NEXT_STEP"
        )
    ) {
        return;
    }

    solarCurrentStep += 1;

    updateSolarPanel();
}


// =====================================================
// 上一步
// =====================================================

function solarPrevious() {

    if (
        solarCurrentStep <= 0
    ) {
        return;
    }

    if (
        !sendSolarAction(
            "ACTION_PREV_STEP"
        )
    ) {
        return;
    }

    solarCurrentStep -= 1;

    updateSolarPanel();
}


// =====================================================
// 重設
// =====================================================
function solarReset() {

    const wrapper =
        document.getElementById(
            "solarViewerWrapper"
        );

    if (!wrapper) return;


    const oldIframe =
        getSolarIframe();


    if (oldIframe) {

        disposeLearningModelLoad(
            oldIframe
        );

        oldIframe.remove();

    }


    const iframe =
        document.createElement("iframe");


    iframe.id =
        "solarModel";

    iframe.title =
        "太陽光電發電廠 3D 互動模型";

    iframe.loading =
        "eager";

    iframe.allowFullscreen =
        true;


    solarCurrentStep = -1;


    bindSolarIframeLoad(iframe);


    iframe.src =
        SOLAR_MODEL_URL;


    wrapper.appendChild(iframe);


    updateSolarPanel();

}

// =====================================================
// 更新右側中文說明
// =====================================================

function updateSolarPanel() {

    const number =
        document.getElementById(
            "solarStepNumber"
        );

    const title =
        document.getElementById(
            "solarStepTitle"
        );

    const description =
        document.getElementById(
            "solarStepDescription"
        );

    const energy =
        document.getElementById(
            "solarEnergyTag"
        );

    const prev =
        document.getElementById(
            "solarPrevBtn"
        );

    const next =
        document.getElementById(
            "solarNextBtn"
        );

    const reset =
        document.getElementById(
            "solarResetBtn"
        );


    if (
        !number ||
        !title ||
        !description
    ) {
        return;
    }


    // =========================
    // 尚未開始
    // =========================

    if (
        solarCurrentStep < 0
    ) {

        number.textContent =
            "準備開始";

        title.innerHTML =
            `太陽光電發電
             <span class="solar-title-en">
                 Solar Photovoltaic Power
             </span>`;

        description.textContent =
            "模型初始畫面為整體設備視圖，可先觀察太陽能板、逆變器與變電設備的位置。按下「開始導覽」後，模型會依設備順序逐步介紹；完成設備探索後，再利用下方「能源小幫手」整理完整的能量轉換流程。";

        if (energy) {
            energy.textContent =
                "能量來源：陽光";
        }

        if (prev) {
            prev.disabled =
                true;
        }

        if (next) {

            next.disabled =
                false;

            next.textContent =
                "開始導覽";
        }

        if (reset) {
            reset.disabled =
                true;
        }

        return;
    }


    // =========================
    // 導覽中
    // =========================

    const step =
        solarSteps[
        solarCurrentStep
        ];


    number.textContent =
        `STEP ${solarCurrentStep + 1} / ${solarSteps.length}`;


    title.innerHTML =
        `${step.title}
         <span class="solar-title-en">
             ${step.english}
         </span>`;


    description.textContent =
        step.description;


    if (energy) {
        energy.textContent =
            step.energy;
    }


    const allowBackAndReset =
        solarCurrentStep >= 1;


    if (prev) {

        prev.disabled =
            !allowBackAndReset;
    }


    if (reset) {

        reset.disabled =
            !allowBackAndReset;
    }


    const last =
        solarCurrentStep ===
        solarSteps.length - 1;


    if (next) {

        next.disabled =
            last;

        next.textContent =
            last
                ? "導覽完成 ✓"
                : "下一步";
    }
}


// =====================================================
// iframe 載入狀態
// =====================================================
function bindSolarIframeLoad(iframe) {

    bindLearningModelLoad(

        iframe,

        "solarModelStatus",

        "太陽光電",

        solarReset

    );

}

// =====================================================
// 太陽光電頁面初始化
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const iframe =
            getSolarIframe();

        /*
         * 只有 solar.html 才有 solarModel。
         */
        if (!iframe) {
            return;
        }


        bindSolarIframeLoad(
            iframe
        );


        document
            .getElementById(
                "solarPrevBtn"
            )
            ?.addEventListener(
                "click",
                solarPrevious
            );


        document
            .getElementById(
                "solarNextBtn"
            )
            ?.addEventListener(
                "click",
                solarNext
            );


        document
            .getElementById(
                "solarResetBtn"
            )
            ?.addEventListener(
                "click",
                solarReset
            );


        solarCurrentStep =
            -1;

        updateSolarPanel();

    }
);

// =====================================================
// Tokamak 自動同步導覽
// 使用與風力、水力、太陽能相同的 postMessage 控制方式
// =====================================================
const TOKAMAK_MODEL_URL =
    "https://my-3d-proxy.loveleehom9.workers.dev/tokamak/reactor";

const tokamakSteps = [

    {
        title: "低溫恆溫器",
        english: "Cryostat",
        description:
            "低溫恆溫器是一個大型高真空壓力容器，包覆 Tokamak 的真空容器與超導磁鐵，提供高真空與低溫環境。",
        energy:
            "真空與低溫環境"
    },

    {
        title: "真空容器",
        english: "Vacuum Vessel",
        description:
            "真空容器是高溫電漿所在的主要空間。維持高真空可以減少電漿粒子與背景氣體、雜質粒子之間不必要的碰撞與交互作用，降低能量損失，使電漿更容易維持高溫。",
        energy:
            "高真空環境"
    },

    {
        title: "屏蔽塊",
        english: "Shield Block",
        description:
            "屏蔽塊安裝在真空容器內壁，可以協助阻擋核融合反應產生的高能中子，同時支撐第一壁面板，並利用冷卻水帶走熱量。",
        energy:
            "屏蔽與散熱"
    },

    {
        title: "第一壁面板",
        english: "First Wall Panel",
        description:
            "第一壁面板直接面向高溫電漿，因此必須承受很高的熱負載。它也是保護真空容器內部結構的重要第一道表面。",
        energy:
            "承受電漿熱負載"
    },

    {
        title: "包層",
        english: "Blanket",
        description:
            "真空容器內壁覆蓋著包層模組，用來保護真空容器與超導磁鐵，降低核融合產生的高能中子與熱量對設備造成的影響。",
        energy:
            "中子屏蔽與散熱"
    },

    {
        title: "真空容器開口",
        english: "Port",
        description:
            "真空容器設有多個開口，讓加熱設備、診斷系統、真空設備與維修裝置可以進入或連接真空容器。",
        energy:
            "設備連接與操作"
    },

    {
        title: "ELM 控制線圈",
        english: "ELM Coils",
        description:
            "ELM 控制線圈會產生特定的磁場擾動，協助降低電漿邊緣出現某些不穩定現象的機會，使電漿更容易受到控制。",
        energy:
            "電漿穩定控制"
    },

    {
        title: "垂直穩定線圈",
        english: "Vertical Stability Coils",
        description:
            "垂直穩定線圈位於 Tokamak 上下兩側，可以快速調整磁場，協助維持電漿在垂直方向上的穩定位置。",
        energy:
            "電漿位置控制"
    },

    {
        title: "真空容器內線圈",
        english: "In-Vessel Coils",
        description:
            "真空容器內部還設有額外的控制線圈，用來提供更快速與精細的磁場調整，協助控制電漿的位置與形狀。",
        energy:
            "磁場控制"
    },

    {
        title: "磁場修正線圈",
        english: "Correction Coils",
        description:
            "修正線圈用來補償實際磁場中的微小誤差，使 Tokamak 內部形成的磁場更接近設計值，提升電漿控制的穩定性。",
        energy:
            "磁場修正"
    },

    {
        title: "預壓支撐結構",
        english: "Precompressing Structure",
        description:
            "中央螺線管運作時會產生非常大的電磁力，因此需要強固的預壓支撐結構固定線圈，避免線圈彼此分離或產生過大的變形。",
        energy:
            "結構支撐"
    },

    {
        title: "中央定位系統",
        english: "Centering System",
        description:
            "中央定位系統是中央螺線管支撐結構的一部分，負責讓中央螺線管保持在真空容器中心的正確位置。",
        energy:
            "結構定位"
    },

    {
        title: "中央螺線管",
        english: "Central Solenoid",
        description:
            "中央螺線管可以在電漿中感應出強大的電流。這個電流是建立與維持 Tokamak 電漿的重要條件之一。",
        energy:
            "產生電漿電流"
    },

    {
        title: "環向磁場線圈",
        english: "Toroidal Field Magnets",
        description:
            "環向磁場線圈會產生強磁場。由於電漿中含有大量帶電粒子，這些粒子在磁場中運動時會受到磁力影響而改變運動方向，因此 Tokamak 可以利用磁場控制粒子的運動，使高溫電漿受到約束。",
        energy:
            "磁場約束電漿"
    },

    {
        title: "極向磁場線圈",
        english: "Poloidal Field Magnets",
        description:
            "極向磁場線圈位於環向磁場線圈外側，可以協助調整電漿的形狀與位置，並提高電漿的穩定性。",
        energy:
            "塑形與穩定電漿"
    },

    {
        title: "磁鐵供應系統",
        english: "Magnet Feeders",
        description:
            "磁鐵供應系統負責向超導磁鐵提供電流與低溫冷卻介質，使大型磁鐵能維持超導狀態並持續產生強磁場。",
        energy:
            "超導磁鐵供電與冷卻"
    },

    {
        title: "偏濾器",
        english: "Divertor",
        description:
            "偏濾器位於 Tokamak 底部，負責排出電漿中的熱量與融合反應產生的雜質，減少污染並保護真空容器內壁。",
        energy:
            "排熱與移除雜質"
    },

    {
        title: "偏濾器中央穹頂",
        english: "Dome",
        description:
            "中央穹頂位於偏濾器中央，形狀配合磁場分布，用來保護偏濾器其他零件，降低電漿異常移動時造成的熱負載。",
        energy:
            "設備保護"
    },

    {
        title: "垂直靶板",
        english: "Vertical Targets",
        description:
            "垂直靶板是偏濾器中直接面對高能粒子的元件，需要承受非常高的熱負載，因此使用耐高溫材料並搭配水冷系統。",
        energy:
            "承受粒子與熱負載"
    },

    {
        title: "偏濾器支撐結構",
        english: "Supporting Structure",
        description:
            "偏濾器的支撐結構負責固定偏濾器各部件，使它們能在高熱負載與複雜的 Tokamak 環境中維持正確位置。",
        energy:
            "結構支撐"
    },

    {
        title: "冷卻系統",
        english: "Cooling System",
        description:
            "Tokamak 的冷卻水系統會帶走真空容器、包層與偏濾器吸收的熱量，避免設備溫度過高，維持系統安全運作。",
        energy:
            "移除多餘熱量"
    }

];

let tokamakCurrentStep = -1;

// =====================================================
// 取得 Tokamak iframe
// =====================================================

function getTokamakIframe() {

    return document.getElementById(
        "tokamakModel"
    );

}

// =====================================================
// 傳送控制訊號給 Tokamak 模型
// =====================================================
function sendTokamakAction(action) {

    const iframe =
        getTokamakIframe();


    if (!canUseLearningModel(iframe)) {

        return false;

    }


    iframe.focus();

    iframe.contentWindow.focus();


    iframe.contentWindow.postMessage(
        action,
        "*"
    );


    return true;

}

// =====================================================
// 下一步
// =====================================================
function tokamakNext() {

    if (
        tokamakCurrentStep >=
        tokamakSteps.length - 1
    ) {
        return;
    }


    /*
     * 先要求模型切換到下一個 view。
     * 成功送出訊號後，
     * 右側中文說明才一起往下一步。
     */
    if (
        !sendTokamakAction(
            "ACTION_NEXT_STEP"
        )
    ) {
        return;
    }


    tokamakCurrentStep += 1;

    updateTokamakPanel();
}

// =====================================================
// 上一步
// =====================================================
function tokamakPrevious() {

    if (
        tokamakCurrentStep <= 0
    ) {
        return;
    }


    if (
        !sendTokamakAction(
            "ACTION_PREV_STEP"
        )
    ) {
        return;
    }


    tokamakCurrentStep -= 1;

    updateTokamakPanel();
}

// =====================================================
// 重設
// =====================================================
function tokamakReset() {

    const wrapper =
        document.getElementById(
            "tokamakViewerWrapper"
        );

    if (!wrapper) return;


    const oldIframe =
        getTokamakIframe();


    if (oldIframe) {

        disposeLearningModelLoad(
            oldIframe
        );

        oldIframe.remove();

    }


    const iframe =
        document.createElement("iframe");


    iframe.id =
        "tokamakModel";

    iframe.title =
        "Tokamak 核融合裝置 3D 互動模型";

    iframe.loading =
        "eager";

    iframe.allowFullscreen =
        true;


    tokamakCurrentStep = -1;


    bindTokamakIframeLoad(iframe);


    iframe.src =
        TOKAMAK_MODEL_URL;


    wrapper.appendChild(iframe);


    updateTokamakPanel();

}

// =====================================================
// 更新 Tokamak 中文導覽
// =====================================================

function updateTokamakPanel() {

    const number =
        document.getElementById(
            "tokamakStepNumber"
        );

    const title =
        document.getElementById(
            "tokamakStepTitle"
        );

    const description =
        document.getElementById(
            "tokamakStepDescription"
        );

    const energy =
        document.getElementById(
            "tokamakEnergyTag"
        );

    const prevBtn =
        document.getElementById(
            "tokamakPrevBtn"
        );

    const nextBtn =
        document.getElementById(
            "tokamakNextBtn"
        );

     const resetBtn =
        document.getElementById(
            "tokamakResetBtn"
        );


    if (
        !number ||
        !title ||
        !description
    ) {
        return;
    }


    // =========================
    // 尚未開始
    // =========================

    if (tokamakCurrentStep < 0) {

        number.textContent =
            "準備開始";

        title.innerHTML =
            `Tokamak 核融合裝置
     <span class="tokamak-title-en">
         Tokamak Fusion Device
     </span>`;

        description.textContent =
            "眼前的模型是一座 Tokamak 核融合研究裝置。它的主要目的，是建立並控制高溫電漿。請按下「開始導覽」，觀察真空容器、磁場線圈與其他設備，了解它們如何共同維持適合核融合研究的環境。";

        if (energy) {
            energy.textContent =
                "核心概念：高溫・真空・磁場";
        }

        if (prevBtn) {
            prevBtn.disabled = true;
        }

        if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.textContent =
                "開始導覽";
        }

        if (resetBtn) {
            resetBtn.disabled = true;
        }

        return;
    }


    // =========================
    // 導覽中
    // =========================

    const step =
        tokamakSteps[
        tokamakCurrentStep
        ];

    number.textContent =
        `STEP ${tokamakCurrentStep + 1} / ${tokamakSteps.length}`;

    title.innerHTML =
        `${step.title}
        <span class="tokamak-title-en">
            ${step.english}
        </span>`;

    description.textContent =
        step.description;

    if (energy) {
        energy.textContent =
            step.energy;
    }

    const allowBackAndReset =
    tokamakCurrentStep >= 1;


if (prevBtn) {

    prevBtn.disabled =
        !allowBackAndReset;
}


if (resetBtn) {

    resetBtn.disabled =
        !allowBackAndReset;
}


    const isLastStep =
        tokamakCurrentStep ===
        tokamakSteps.length - 1;


    if (nextBtn) {

        if (isLastStep) {

            nextBtn.textContent =
                "導覽完成 ✓";

            nextBtn.disabled =
                true;

        } else {

            nextBtn.textContent =
                "下一步";

            nextBtn.disabled =
                false;
        }
    }

    if (resetBtn) {
        resetBtn.disabled = false;
    }
}

// =====================================================
// Tokamak iframe 載入狀態
// =====================================================
function bindTokamakIframeLoad(iframe) {

    bindLearningModelLoad(

        iframe,

        "tokamakModelStatus",

        "Tokamak",

        tokamakReset

    );

}

// =====================================================
// Tokamak 頁面初始化
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const iframe =
            getTokamakIframe();


        if (!iframe) {
            return;
        }


        bindTokamakIframeLoad(
            iframe
        );


        tokamakCurrentStep =
            -1;


        updateTokamakPanel();

    }
);

// =====================================================
// V9 共用學習狀態、答案保存、學習路線、解鎖
// =====================================================

const TRADITIONAL_MODULES = [
    { key: "thermal", label: "火力", href: "thermal.html" },
    { key: "nuclear", label: "核能", href: "nuclear.html" },
    { key: "wind", label: "風力", href: "wind.html" },
    { key: "hydro", label: "水力", href: "hydro.html" },
    { key: "solar", label: "太陽光電", href: "solar.html" }
];

const EMERGING_MODULES = [
    { key: "tokamak", label: "Tokamak", href: "tokamak.html" },
    { key: "challenge", label: "Alpha-E", href: "alpha-e-student-activity.html" }
];

function progressKey(key) { return `energy_progress_${key}`; }
function isDone(key) { return localStorage.getItem(progressKey(key)) === "done"; }
function setDone(key, done) {
    if (done) localStorage.setItem(progressKey(key), "done");
    else localStorage.removeItem(progressKey(key));
}
function countDone(list) { return list.filter(item => isDone(item.key)).length; }
function traditionalComplete() { return countDone(TRADITIONAL_MODULES) === 5; }
function discoverUnlocked() { return traditionalComplete(); }
function emergingUnlocked() { return discoverUnlocked() && isDone("discover"); }
function alphaUnlocked() { return emergingUnlocked() && isDone("tokamak"); }
function finalUnlocked() { return alphaUnlocked() && isDone("challenge"); }

function showLearningToast(message) {
    const old = document.querySelector(".learning-toast");
    if (old) old.remove();
    const toast = document.createElement("div");
    toast.className = "learning-toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
}

function createRouteLink({ href, label, number, subtitle, status, done, locked, subitems }) {
    const wrapper = document.createElement("div");
    wrapper.className = `route-stage${done ? " done" : ""}${locked ? " locked" : ""}`;

    const main = document.createElement(locked ? "button" : "a");
    main.className = "route-stage";
    if (!locked) main.href = href;
    else {
        main.type = "button";
        main.addEventListener("click", () => showLearningToast(status));
    }

    main.innerHTML = `
  <span class="route-stage-main">
    <span class="route-stage-num">${done ? "✓" : number}</span>

    <span class="route-stage-text">
      <strong>${label}</strong>
      ${subtitle ? `<small>${subtitle}</small>` : ""}
    </span>

    <span class="route-stage-status">${status}</span>
  </span>`;

    wrapper.appendChild(main);

    if (subitems?.length) {
        const row = document.createElement("div");
        row.className = "route-subitems";
        subitems.forEach(item => {
            const sub = document.createElement(item.locked ? "button" : "a");
            sub.className = `route-subitem${item.done ? " done" : ""}${item.locked ? " locked" : ""}`;
            sub.innerHTML = `${item.done ? "✓" : item.locked ? "🔒" : "○"} ${item.label}`;
            if (item.locked) {
                sub.type = "button";
                sub.addEventListener("click", () => showLearningToast(item.message || "尚未解鎖"));
            } else {
                sub.href = item.href;
            }
            row.appendChild(sub);
        });
        wrapper.appendChild(row);
    }
    return wrapper;
}

function renderLearningRoute() {

    const hosts =
        document.querySelectorAll(
            "[data-learning-route]"
        );

    if (!hosts.length) return;


    const traditionalCount =
        countDone(TRADITIONAL_MODULES);

    const emergingCount =
        countDone(EMERGING_MODULES);

    const overallStageCount =
        [
            isDone("start"),
            traditionalCount === 5,
            isDone("discover"),
            emergingCount === 2,
            isDone("review")
        ]
            .filter(Boolean)
            .length;


    // =========================
    // 判斷目前是不是首頁
    // =========================

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

    const isHome =
        currentPage === "" ||
        currentPage === "index.html";

    hosts.forEach(host => {

        host.innerHTML = "";


        const route =
            document.createElement("div");

        route.className =
            "learning-route";


        // 首頁展開，其餘頁面預設收起
        if (!isHome) {
            route.classList.add(
                "route-collapsed"
            );
        }


        // =========================
        // 標題列
        // =========================

        const header =
            document.createElement("button");

        header.type =
            "button";

        header.className =
            "learning-route-head route-toggle";


        header.innerHTML = `
            <div>
                <h3>
                    我的學習路線
                </h3>

                <p>
                    點擊查看目前進度與可前往的學習階段
                </p>
            </div>

            <div class="route-head-right">

                <span class="route-overall">
    學習階段 ${overallStageCount}/5
</span>

                ${!isHome ? `
    <span class="route-toggle-icon">
        ＋
    </span>
` : ""}

            </div>
        `;


        route.appendChild(
            header
        );


        // =========================
        // 內容區
        // =========================

        const content =
            document.createElement("div");

        content.className =
            "learning-route-content";


        const list =
            document.createElement("div");

        list.className =
            "route-stage-list";


        list.appendChild(
            createRouteLink({

                href:
                    "index.html#start",

                label:
                    "先想一想",

                number:
                    "1",

                subtitle:
                    "留下原本的想法",

                status:
                    isDone("start")
                        ? "已完成"
                        : "未完成",

                done:
                    isDone("start"),

                locked:
                    false
            })
        );


        list.appendChild(
            createRouteLink({

                href:
                    "index.html#explore",

                label:
                    "臺灣常見發電方式",

                number:
                    "2",

                subtitle: "",

                status:
                    `已完成 ${traditionalCount} / 5`,

                done:
                    traditionalCount === 5,

                locked:
                    false,

                subitems:
                    TRADITIONAL_MODULES.map(
                        item => ({

                            ...item,

                            done:
                                isDone(
                                    item.key
                                ),

                            locked:
                                false

                        })
                    )
            })
        );


        list.appendChild(
            createRouteLink({

                href:
                    "index.html#discover",

                label:
                    "整理發現",

                number:
                    "3",

                subtitle:
                    "比較五種能源與臺灣電力角色",

                status:
                    discoverUnlocked()
                        ? (
                            isDone("discover")
                                ? "已完成"
                                : "已解鎖"
                        )
                        : "完成 5 / 5 後解鎖",

                done:
                    isDone("discover"),

                locked:
                    !discoverUnlocked()
            })
        );


        list.appendChild(
            createRouteLink({

                href:
                    "index.html#emerging",

                label:
                    "新興能源",

                number:
                    "4",

                subtitle: "",

                status:
                    emergingUnlocked()
                        ? `已完成 ${emergingCount} / 2`
                        : "完成整理發現後解鎖",

                done:
                    emergingCount === 2,

                locked:
                    !emergingUnlocked(),

                subitems: [

                    {
                        label:
                            "Tokamak",

                        href:
                            "tokamak.html",

                        done:
                            isDone(
                                "tokamak"
                            ),

                        locked:
                            !emergingUnlocked(),

                        message:
                            "請先完成五種常見發電方式與整理發現。"
                    },

                    {
                        label:
                            "Alpha-E",

                        href:
                            "alpha-e-student-activity.html",

                        done:
                            isDone(
                                "challenge"
                            ),

                        locked:
                            !alphaUnlocked(),

                        message:
                            emergingUnlocked()
                                ? "請先完成 Tokamak，再進入 Alpha-E。"
                                : "請先完成前面的學習階段。"
                    }

                ]
            })
        );


        list.appendChild(
            createRouteLink({

                href:
                    "student-summary.html",

                label:
                    "學習整理",

                number:
                    "5",

                subtitle:
                    "七個模組最終比較與反思",

                status:
                    finalUnlocked()
                        ? (
                            isDone("review")
                                ? "已完成"
                                : "已解鎖"
                        )
                        : "完成新興能源 2 / 2 後解鎖",

                done:
                    isDone("review"),

                locked:
                    !finalUnlocked()
            })
        );


        content.appendChild(
            list
        );

        route.appendChild(
            content
        );

        host.appendChild(
            route
        );


        // =========================
        // 收合功能
        // =========================

        if (!isHome) {

            header.addEventListener(
                "click",
                () => {

                    route.classList.toggle(
                        "route-collapsed"
                    );

                    const icon =
                        header.querySelector(
                            ".route-toggle-icon"
                        );

                    if (icon) {

                        icon.textContent =
                            route.classList.contains(
                                "route-collapsed"
                            )
                                ? "＋"
                                : "－";
                    }

                }
            );
        };

    });

}

function refreshModuleCards() {
    document.querySelectorAll("[data-module-card]").forEach(card => {
        const key = card.dataset.moduleCard;
        const status = card.querySelector(".module-card-status");
        card.classList.toggle("done", isDone(key));
        if (status && isDone(key)) status.textContent = "已完成 ✓";
    });

    const t = document.getElementById("traditionalProgressText");
    if (t) t.textContent = `已完成 ${countDone(TRADITIONAL_MODULES)} / 5`;

    const e = document.getElementById("emergingProgressText");
    if (e) e.textContent = `已完成 ${countDone(EMERGING_MODULES)} / 2`;
}

function blockAlphaClick(event) {
    if (!alphaUnlocked()) {
        event.preventDefault();
        showLearningToast("請先完成 Tokamak，再進入 Alpha-E。");
    }
}

function refreshGates() {
    const discover = document.querySelector('[data-gate="discover"]');
    if (discover) discover.classList.toggle("is-locked", !discoverUnlocked());

    const emerging = document.querySelector('[data-gate="emerging"]');
    if (emerging) emerging.classList.toggle("is-locked", !emergingUnlocked());

    const finalGate = document.querySelector('[data-gate="final"]');
    if (finalGate) finalGate.classList.toggle("is-locked", !finalUnlocked());

    document.querySelectorAll('[data-link-requires="alpha"]').forEach(link => {
        const locked = !alphaUnlocked();
        link.classList.toggle("locked", locked);
        const status = link.querySelector(".module-card-status");
        if (locked) {
            link.addEventListener("click", blockAlphaClick);
            if (status && !isDone("challenge")) status.textContent = "完成 Tokamak 後解鎖";
        } else {
            link.removeEventListener("click", blockAlphaClick);
            if (status && !isDone("challenge")) status.textContent = "開始探索 →";
        }
    });
}

function refreshAllLearningUI() {

    renderLearningRoute();

    refreshHomeRoute();

    refreshModuleCards();

    refreshGates();
}

function updateCompletionButton(
    button,
    key,
    done
) {

    const defaultLabel =
        button.dataset.defaultLabel ||
        "完成這一段";

    button.classList.toggle(
        "done",
        done
    );

    button.textContent = done

        ? (
            key === "review"

                ? "已送出請求 ✓"

                : "已完成 ✓"
        )

        : defaultLabel;


    /*
     * 完成後鎖定完成按鈕，
     * 避免學生意外取消進度。
     */

    button.disabled = done;

}

/* =========================================================
   完成按鈕：檢查學習條件
========================================================= */
/* =========================================================
   B5：定位尚未完成的作答區域
========================================================= */

function scrollToAnswerArea(key) {

    const targetMap = {

        start:
            "#startSaveBtn",

        discover:
            "#discoverSaveBtn",

        thermal:
            '[data-quiz-key="thermal_quiz_1"]',

        nuclear:
            '[data-quiz-key="nuclear_quiz_1"]',

        wind:
            '[data-quiz-key="wind_quiz_1"]',

        hydro:
            '[data-quiz-key="hydro_quiz_1"]',

        solar:
            '[data-quiz-key="solar_quiz_1"]',

        tokamak:
            '[data-quiz-key="tokamak_quiz_1"]',

        review:
            "#reviewSaveBtn"

    };


    let selector =
        targetMap[key];


    /* Alpha-E：優先返回尚未儲存的挑戰 */

    if (key === "challenge") {

        const firstSaved =
            localStorage.getItem(
                "energy_answer_saved_alpha_challenge_1"
            ) === "yes";

        selector = firstSaved

            ? "#challenge2SaveBtn"

            : "#challenge1SaveBtn";

    }


    if (!selector) return;


    const target =
        document.querySelector(selector);

    if (!target) return;


    const section =
        target.closest(
            ".alpha-vacuum-challenge, " +
            ".alpha-fusion-challenge, " +
            ".mini-quiz-card, " +
            "section"
        ) || target;


    section.scrollIntoView({

        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

            ? "auto"

            : "smooth",

        block: "start"

    });

}

function getCompletionRequirement(key) {

    // =========================
    // 首頁：先想一想
    // =========================
    if (key === "start") {

        const q1 =
            document.querySelector(
                '[data-radio-group="start_q1"] input[type="radio"]:checked'
            );

        const q2 =
            document.querySelector(
                'textarea[data-save="start_q2"]'
            );

        const saved =
            localStorage.getItem(
                "energy_answer_saved_start"
            ) === "yes";


        if (!q1 || !q2 || !q2.value.trim()) {

            return {
                ok: false,
                message: "請先完成「先想一想」的兩個問題"
            };
        }


        if (!saved) {

            return {
                ok: false,
                message: "答案尚未儲存，請先按「儲存答案」"
            };
        }


        return {
            ok: true
        };
    }


    // =========================
    // 首頁：能源整合比較
    // =========================
    if (key === "discover") {

        const textarea =
            document.getElementById(
                "discoverReflection"
            );

        const saved =
            localStorage.getItem(
                "energy_answer_saved_discover_reflection"
            ) === "yes";


        if (
            !textarea ||
            !textarea.value.trim()
        ) {

            return {
                ok: false,
                message: "請先完成能源整合比較的反思問題"
            };
        }


        if (!saved) {

            return {
                ok: false,
                message: "答案尚未儲存，請先按「儲存答案」"
            };
        }


        return {
            ok: true
        };
    }

    // =========================
// 火力發電
// =========================
if (key === "thermal") {

    const selected =
        document.querySelector(
            'input[name="thermal_quiz_1"]:checked'
        );

    const answerSaved =
        localStorage.getItem(
            "energy_quiz_saved_thermal_quiz_1"
        ) === "yes";


    if (!selected) {

        return {
            ok: false,
            message: "請先完成火力發電的「小試身手」"
        };
    }


    if (!answerSaved) {

        return {
            ok: false,
            message: "答案尚未儲存，請先按「儲存答案」"
        };
    }


    return {
        ok: true
    };
}


// =========================
// 核能發電
// =========================
if (key === "nuclear") {

    const selected =
        document.querySelector(
            'input[name="nuclear_quiz_1"]:checked'
        );

    const answerSaved =
        localStorage.getItem(
            "energy_quiz_saved_nuclear_quiz_1"
        ) === "yes";


    if (!selected) {

        return {
            ok: false,
            message: "請先完成核能發電的「小試身手」"
        };
    }


    if (!answerSaved) {

        return {
            ok: false,
            message: "答案尚未儲存，請先按「儲存答案」"
        };
    }


    return {
        ok: true
    };
}


// =========================
// 風力發電
// =========================
if (key === "wind") {

    const selected =
        document.querySelector(
            'input[name="wind_quiz_1"]:checked'
        );

    const answerSaved =
        localStorage.getItem(
            "energy_quiz_saved_wind_quiz_1"
        ) === "yes";


    if (!selected) {

        return {
            ok: false,
            message: "請先完成風力發電的「小試身手」"
        };
    }


    if (!answerSaved) {

        return {
            ok: false,
            message: "答案尚未儲存，請先按「儲存答案」"
        };
    }


    return {
        ok: true
    };
}

// =========================
// 水力發電
// =========================
if (key === "hydro") {

    const selected =
        document.querySelector(
            'input[name="hydro_quiz_1"]:checked'
        );

    const answerSaved =
        localStorage.getItem(
            "energy_quiz_saved_hydro_quiz_1"
        ) === "yes";


    if (!selected) {

        return {
            ok: false,
            message: "請先完成水力發電的「小試身手」"
        };
    }


    if (!answerSaved) {

        return {
            ok: false,
            message: "答案尚未儲存，請先按「儲存答案」"
        };
    }


    return {
        ok: true
    };
}


// =========================
// 太陽光電
// =========================
if (key === "solar") {

    const selected =
        document.querySelector(
            'input[name="solar_quiz_1"]:checked'
        );

    const answerSaved =
        localStorage.getItem(
            "energy_quiz_saved_solar_quiz_1"
        ) === "yes";


    if (!selected) {

        return {
            ok: false,
            message: "請先完成太陽光電的「小試身手」"
        };
    }


    if (!answerSaved) {

        return {
            ok: false,
            message: "答案尚未儲存，請先按「儲存答案」"
        };
    }


    return {
        ok: true
    };
}

// =========================
// Tokamak
// =========================
if (key === "tokamak") {

    const selected =
        document.querySelector(
            'input[name="tokamak_quiz_1"]:checked'
        );

    const answerSaved =
        localStorage.getItem(
            "energy_quiz_saved_tokamak_quiz_1"
        ) === "yes";


    if (!selected) {

        return {
            ok: false,
            message: "請先完成 Tokamak 的「小試身手」"
        };
    }


    if (!answerSaved) {

        return {
            ok: false,
            message: "答案尚未儲存，請先按「儲存答案」"
        };
    }


    return {
        ok: true
    };
}

// =========================
// Alpha-E 挑戰
// =========================
    // =========================
    // Alpha-E 挑戰
    // =========================

    if (key === "challenge") {

        // CHALLENGE 01：預測、觀察、解釋

        const vacuumPredict =
            document.querySelector(
                'input[name="vacuum_predict"]:checked'
            );

        const vacuumObserve =
            document.querySelector(
                'input[name="vacuum_observe"]:checked'
            );

        const vacuumExplain =
            document.querySelector(
                'textarea[data-save="vacuum_explain"]'
            );


        // CHALLENGE 02：預測、觀察、解釋

        const fuelPredict =
            document.querySelector(
                'input[name="fuel_predict"]:checked'
            );

        const fuelObserve =
            document.querySelector(
                'input[name="fuel_observe"]:checked'
            );

        const fuelExplain =
            document.querySelector(
                'textarea[data-save="fuel_explain"]'
            );

        // 檢查 CHALLENGE 01 三道題目

        const challenge1Complete =
            !!(
                vacuumPredict &&
                vacuumObserve &&
                vacuumExplain?.value.trim()
            );


        // 檢查 CHALLENGE 02 三道題目

        const challenge2Complete =
            !!(
                fuelPredict &&
                fuelObserve &&
                fuelExplain?.value.trim()
            );

        if (!challenge1Complete) {

            return {

                ok: false,

                message:
                    "請先完成 CHALLENGE 01 的三個步驟"

            };

        }


        if (
            localStorage.getItem(
                "energy_answer_saved_alpha_challenge_1"
            ) !== "yes"
        ) {

            return {

                ok: false,

                message:
                    "請先儲存 CHALLENGE 01 的答案"

            };

        }


        if (!challenge2Complete) {

            return {

                ok: false,

                message:
                    "請先完成 CHALLENGE 02 的所有回答"

            };

        }


        if (
            localStorage.getItem(
                "energy_answer_saved_alpha_challenge_2"
            ) !== "yes"
        ) {

            return {

                ok: false,

                message:
                    "請先儲存 CHALLENGE 02 的答案"

            };

        }


        return {

            ok: true

        };

    }

// =========================
// 最後學習整理
// =========================
if (key === "review") {

    const q1 =
        document.querySelector(
            'textarea[data-save="review_q1"]'
        );

    const q2 =
        document.querySelector(
            'textarea[data-save="review_q2"]'
        );

    const q3 =
        document.querySelector(
            'textarea[data-save="review_q3"]'
        );


    const allComplete =
        !!(
            q1?.value.trim() &&
            q2?.value.trim() &&
            q3?.value.trim()
        );


    if (!allComplete) {

        return {
            ok: false,
            message: "請先完成最後的三個問題"
        };
    }


    const answersSaved =
        localStorage.getItem(
            "energy_answer_saved_review"
        ) === "yes";


    if (!answersSaved) {

        return {
            ok: false,
            message: "答案尚未儲存，請先按「儲存三題答案」"
        };
    }


    return {
        ok: true
    };
}
    
    /*
     * 其他還沒改成新機制的頁面，
     * 暫時不額外限制。
     */
    return {
        ok: true
    };
}

document.addEventListener("DOMContentLoaded", () => {

    const moduleQuizMap = {

    thermal: {
        quizName: "thermal_quiz_1",
        buttonId: "thermalCompleteBtn"
    },

    nuclear: {
        quizName: "nuclear_quiz_1",
        buttonId: "nuclearCompleteBtn"
    },

    wind: {
        quizName: "wind_quiz_1",
        buttonId: "windCompleteBtn"
    },

    hydro: {
        quizName: "hydro_quiz_1",
        buttonId: "hydroCompleteBtn"
    },

    solar: {
        quizName: "solar_quiz_1",
        buttonId: "solarCompleteBtn"
    },

    tokamak: {
    quizName: "tokamak_quiz_1",
    buttonId: "tokamakCompleteBtn"
}

};


    Object.entries(moduleQuizMap)
        .forEach(([moduleKey, config]) => {

            document
                .querySelectorAll(
                    `input[name="${config.quizName}"]`
                )
                .forEach(radio => {

                    radio.addEventListener(
                        "change",
                        () => {

                            if (!isDone(moduleKey)) {
                                return;
                            }


                            setDone(
                                moduleKey,
                                false
                            );


                            const button =
                                document.getElementById(
                                    config.buttonId
                                );


                            if (button) {

                                updateCompletionButton(
                                    button,
                                    moduleKey,
                                    false
                                );

                            }


                            refreshAllLearningUI();

                        }
                    );

                });

        });

});

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".complete-phase-btn[data-complete-section]").forEach(button => {
        const key = button.dataset.completeSection;
        updateCompletionButton(button, key, isDone(key));
        button.addEventListener("click", async () => {

            /*
         * B5：已完成的學習單元
         * 不再允許學生取消完成。
         */

            if (isDone(key)) {

                updateCompletionButton(

                    button,

                    key,

                    true

                );

                return;

            }

    /*
     * 尚未完成：
     * 先檢查是否符合完成條件。
     */
    const requirement =
        getCompletionRequirement(key);

            if (!requirement.ok) {

                showLearningToast(

                    requirement.message

                );

                scrollToAnswerArea(key);

                return;

            }

    /*
 * 最後整理頁：
 * 先把答案送到 Google Sheets。
 */
if (key === "review") {

    const validation =
        validateResearchAnswers();


    if (!validation.ok) {

        window.alert(

            "以下學習區域尚未完成正式儲存：\n\n" +

            validation.missing.join("\n") +

            "\n\n請返回相關單元確認答案，" +
            "若無法處理，請通知研究人員。"

        );

        return;

    }
    /*
     * 最後真正送出前，
     * 先要求輸入學號與性別。
     */
    const participantInfo =
        await requestSubmissionInfo();


    /*
     * 學生按「返回修改」
     * 就不送出，也不標記完成。
     */
    if (!participantInfo) {

        return;

    }


    try {

        button.disabled = true;

        button.textContent =
            "正在送出答案…";


        await submitEnergyAnswers(
            participantInfo
        );

        showLearningToast(

            "已完成資料送出請求，請由研究人員確認收件。"

        );


    } catch (error) {

        console.error(
            "送出答案失敗：",
            error
        );


        showLearningToast(
            "未能確認資料送出狀態，請通知研究人員。"
        );


        button.disabled = false;


        updateCompletionButton(
            button,
            key,
            false
        );


        return;

    }


    button.disabled = false;

}

    /*
     * 條件符合，才真正完成。
     */
    setDone(
        key,
        true
    );

    updateCompletionButton(
        button,
        key,
        true
    );


    if (key === "review") {

        const completeCard =
            document.getElementById(
                "lessonComplete"
            );

        if (completeCard) {
            completeCard.hidden = false;
        }
    }


    refreshAllLearningUI();
            const completionMessages = {

                start:
                    "已完成先想一想，可以開始探索發電方式。",

                thermal:
                    "火力發電已完成，可以進入核能發電。",

                nuclear:
                    "核能發電已完成，可以進入風力發電。",

                wind:
                    "風力發電已完成，可以進入水力發電。",

                hydro:
                    "水力發電已完成，可以進入太陽光電。",

                solar:
                    "太陽光電已完成，可以返回首頁整理發現。",

                discover:
                    "能源整合已完成，可以進入新興能源探索。",

                tokamak:
                    "Tokamak 已完成，可以進入 Alpha-E 挑戰。",

                challenge:
                    "Alpha-E 挑戰已完成，可以進入最後學習整理。"

            };


            if (key !== "review" &&
                completionMessages[key]) {

                showLearningToast(

                    completionMessages[key]

                );

            }
});
    });

    const completeCard = document.getElementById("lessonComplete");
    if (completeCard) completeCard.hidden = !isDone("review");

    document
        .querySelectorAll(
            "textarea[data-save], input[data-save]"
        )
        .forEach(field => {

            const saveName =
                field.dataset.save;

            if (!saveName) return;


            const key =
                `energy_answer_${saveName}`;


            const saved =
                localStorage.getItem(key);


            if (saved !== null) {

                field.value = saved;

            }


            const save = () => {

                const savedKey =
                    getAnswerSavedKey(saveName);


                if (

                    savedKey &&

                    localStorage.getItem(savedKey)
                    === "yes"

                ) {

                    return;

                }


                localStorage.setItem(

                    key,

                    field.value

                );

            };


            field.addEventListener(

                "input",

                save

            );

            field.addEventListener(

                "change",

                save

            );

        });

    document
        .querySelectorAll("[data-radio-group]")
        .forEach(group => {

            const groupName =
                group.dataset.radioGroup;

            if (!groupName) return;


            const key =
                `energy_answer_${groupName}`;


            const radios =
                group.querySelectorAll(
                    'input[type="radio"]'
                );


            const saved =
                localStorage.getItem(key);


            if (saved !== null) {

                radios.forEach(radio => {

                    radio.checked =
                        radio.value === saved;

                });

            }


            radios.forEach(radio => {

                radio.addEventListener(

                    "change",

                    () => {

                        const savedKey =
                            getAnswerSavedKey(groupName);


                        if (

                            savedKey &&

                            localStorage.getItem(savedKey)
                            === "yes"

                        ) {

                            return;

                        }


                        if (radio.checked) {

                            localStorage.setItem(

                                key,

                                radio.value

                            );

                        }

                    }

                );

            });

        });

    refreshAllLearningUI();

    const requirement = document.body.dataset.pageRequires;
    if (requirement === "emerging" && !emergingUnlocked()) {
        showPageLock(
            "Tokamak 尚未解鎖",
            "請先完成五種常見發電方式與「整理發現」。",
            "index.html#discover"
        );
    }
    if (requirement === "alpha" && !alphaUnlocked()) {
        showPageLock("Alpha-E 尚未解鎖","請先完成 Tokamak，再進入 Alpha-E 挑戰。","index.html#emerging");
    }
    if (requirement === "final" && !finalUnlocked()) {
        showPageLock("學習整理尚未解鎖","請先完成 Tokamak 與 Alpha-E 兩個新興能源模組。","index.html#emerging");
    }
});

function showPageLock(title, message, backHref) {
    const overlay = document.createElement("div");
    overlay.className = "page-lock-overlay";
    overlay.innerHTML = `
      <div class="page-lock-card">
        <div style="font-size:1.5rem;">🔒</div>
        <h2>${title}</h2>
        <p>${message}</p>
        <a class="btn btn-dark" href="${backHref}">回到學習路線</a>
      </div>`;
    document.body.appendChild(overlay);
}

function refreshHomeRoute() {

    const start =
        document.querySelector(
            '[data-home-route="start"]'
        );

    const traditional =
        document.querySelector(
            '[data-home-route="traditional"]'
        );

    const discover =
        document.querySelector(
            '[data-home-route="discover"]'
        );

    const emerging =
        document.querySelector(
            '[data-home-route="emerging"]'
        );

    const summary =
        document.querySelector(
            '[data-home-route="summary"]'
        );


    const traditionalCount =
        countDone(
            TRADITIONAL_MODULES
        );

    const emergingCount =
        countDone(
            EMERGING_MODULES
        );


    // 1 先想一想
    if (start) {

        const status =
            start.querySelector(
                ".phase-status"
            );

        start.classList.toggle(
            "done",
            isDone("start")
        );

        if (status) {
            status.textContent =
                isDone("start")
                    ? "已完成"
                    : "未完成";
        }
    }


    // 2 臺灣常見發電方式
    if (traditional) {

        const status =
            traditional.querySelector(
                ".phase-status"
            );

        traditional.classList.toggle(
            "done",
            traditionalCount === 5
        );

        if (status) {
            status.textContent =
                `已完成 ${traditionalCount} / 5`;
        }
    }


    // 3 整理發現
    if (discover) {

        const status =
            discover.querySelector(
                ".phase-status"
            );

        const unlocked =
            discoverUnlocked();

        discover.classList.toggle(
            "done",
            isDone("discover")
        );

        discover.classList.toggle(
            "locked",
            !unlocked
        );

        if (status) {

            status.textContent =
                !unlocked
                    ? "尚未解鎖"
                    : isDone("discover")
                        ? "已完成"
                        : "已解鎖";
        }

        discover.onclick =
            unlocked
                ? null
                : (event) => {

                    event.preventDefault();

                    showLearningToast(
                        "請先完成五種常見發電方式。"
                    );
                };
    }


    // 4 新興能源
    if (emerging) {

        const status =
            emerging.querySelector(
                ".phase-status"
            );

        const unlocked =
            emergingUnlocked();

        emerging.classList.toggle(
            "done",
            emergingCount === 2
        );

        emerging.classList.toggle(
            "locked",
            !unlocked
        );

        if (status) {

            status.textContent =
                unlocked
                    ? `已完成 ${emergingCount} / 2`
                    : "尚未解鎖";
        }

        emerging.onclick =
            unlocked
                ? null
                : (event) => {

                    event.preventDefault();

                    showLearningToast(
                        "請先完成「整理發現」。"
                    );
                };
    }


    // 5 最終整理
    if (summary) {

        const status =
            summary.querySelector(
                ".phase-status"
            );

        const unlocked =
            finalUnlocked();

        summary.classList.toggle(
            "done",
            isDone("review")
        );

        summary.classList.toggle(
            "locked",
            !unlocked
        );

        if (status) {

            status.textContent =
                !unlocked
                    ? "尚未解鎖"
                    : isDone("review")
                        ? "已完成"
                        : "已解鎖";
        }

        summary.onclick =
            unlocked
                ? null
                : (event) => {

                    event.preventDefault();

                    showLearningToast(
                        "請先完成 Tokamak 與 Alpha-E。"
                    );
                };
    }
}

/* =========================================================
   B5：小試身手作答、暫存與正式鎖定
========================================================= */

function initMiniQuizzes() {

    document
        .querySelectorAll("[data-mini-quiz]")
        .forEach(card => {

            /* 避免同一張卡片重複初始化 */

            if (card.dataset.b5Initialized === "yes") {

                return;

            }

            const quizKey =
                card.dataset.quizKey;

            if (!quizKey) return;


            const radios = Array.from(

                card.querySelectorAll(
                    `input[name="${quizKey}"]`
                )

            );

            const saveBtn =
                card.querySelector(
                    ".quiz-save-btn"
                );

            const status =
                card.querySelector(
                    ".quiz-save-status"
                );

            if (!radios.length || !saveBtn || !status) {

                return;

            }

            card.dataset.b5Initialized = "yes";


            /* 保留原本的資料儲存欄位 */

            const answerKey =
                `energy_quiz_${quizKey}`;

            const savedKey =
                `energy_quiz_saved_${quizKey}`;

            const draftKey =
                `energy_quiz_draft_${quizKey}`;


            function getSelected() {

                return radios.find(
                    radio => radio.checked
                );

            }


            /* 更新目前的作答提示 */

            function updateQuizHint() {

                const saved =
                    localStorage.getItem(savedKey)
                    === "yes";

                const selected =
                    getSelected();

                updateAnswerProgress(

                    status,

                    saveBtn,

                    [
                        {
                            label: "小試身手",

                            done: !!selected
                        }
                    ],

                    saved

                );

            }


            /* 還原正式答案並鎖定 */

            function restoreLockedQuiz() {

                const savedAnswer =
                    localStorage.getItem(answerKey);

                const saved =
                    localStorage.getItem(savedKey)
                    === "yes";

                const validAnswer =
                    radios.some(
                        radio => radio.value === savedAnswer
                    );

                if (!saved || !validAnswer) {

                    return false;

                }


                radios.forEach(radio => {

                    radio.checked =
                        radio.value === savedAnswer;

                });


                lockAnswerFields(

                    radios,

                    saveBtn,

                    status

                );

                card.classList.add(
                    "quiz-locked"
                );

                return true;

            }


            /* 初始化：優先還原正式答案 */

            if (restoreLockedQuiz()) {

                return;

            }


            /* 尚未正式儲存時，還原暫存答案 */

            const draft =
                localStorage.getItem(draftKey);

            if (draft !== null) {

                radios.forEach(radio => {

                    radio.checked =
                        radio.value === draft;

                });

            }


            /* 學生選擇答案 */

            radios.forEach(radio => {

                radio.addEventListener(
                    "change",
                    () => {

                        /*
                         * 如果其他分頁已正式儲存，
                         * 不允許目前分頁再修改答案。
                         */

                        if (restoreLockedQuiz()) {

                            return;

                        }


                        const selected =
                            getSelected();

                        if (selected) {

                            localStorage.setItem(

                                draftKey,

                                selected.value

                            );

                        }

                        updateQuizHint();

                    }
                );

            });


            /* 正式儲存 */

            saveBtn.addEventListener(
                "click",
                () => {

                    if (restoreLockedQuiz()) {

                        return;

                    }

                    const selected =
                        getSelected();

                    if (!selected) {

                        updateQuizHint();

                        return;

                    }


                    try {

                        localStorage.setItem(

                            answerKey,

                            selected.value

                        );

                        localStorage.setItem(

                            savedKey,

                            "yes"

                        );

                        localStorage.removeItem(
                            draftKey
                        );

                    } catch (error) {

                        console.error(
                            "小試身手儲存失敗：",
                            error
                        );

                        status.textContent =
                            "答案儲存失敗，請通知老師或研究人員。";

                        return;

                    }


                    restoreLockedQuiz();

                    refreshAllLearningUI();

                }
            );


            /* 其他分頁正式儲存時，同步鎖定 */

            window.addEventListener(
                "storage",
                event => {

                    if (

                        event.key === savedKey ||

                        event.key === answerKey

                    ) {

                        if (!restoreLockedQuiz()) {

                            updateQuizHint();

                        }

                    }

                }
            );


            updateQuizHint();

        });

}

document.addEventListener(
    "DOMContentLoaded",
    initMiniQuizzes
);

/* =========================================================
   B5：能源整合比較作答與儲存
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const textarea =
        document.getElementById(
            "discoverReflection"
        );

    const saveBtn =
        document.getElementById(
            "discoverSaveBtn"
        );

    const status =
        document.getElementById(
            "discoverAnswerStatus"
        );

    const completeBtn =
        document.getElementById(
            "discoverCompleteBtn"
        );


    if (
        !textarea ||
        !saveBtn ||
        !status ||
        !completeBtn
    ) return;


    const answerKey =
        "energy_answer_discover_reflection";

    const savedKey =
        "energy_answer_saved_discover_reflection";


    /* 還原暫存答案 */

    const savedAnswer =
        localStorage.getItem(answerKey);

    if (savedAnswer !== null) {

        textarea.value = savedAnswer;

    }


    /* 更新目前作答狀態 */

    function updateDiscoverHint() {

        const saved =
            localStorage.getItem(savedKey)
            === "yes";

        updateAnswerProgress(

            status,

            saveBtn,

            [
                {
                    label: "整理發現",

                    done: textarea.value.trim().length > 0
                }
            ],

            saved

        );

    }


    /* 已正式儲存時，立即鎖定 */

    if (
        localStorage.getItem(savedKey) === "yes" &&
        textarea.value.trim()
    ) {

        lockAnswerFields(

            [textarea],

            saveBtn,

            status

        );

    } else {

        updateDiscoverHint();

    }


    /* 輸入文字時自動暫存 */

    textarea.addEventListener(
        "input",
        () => {

            if (
                localStorage.getItem(savedKey)
                === "yes"
            ) {

                window.location.reload();

                return;

            }


            localStorage.setItem(

                answerKey,

                textarea.value

            );

            updateDiscoverHint();

        }
    );


    /* 正式儲存 */

    saveBtn.addEventListener(
        "click",
        () => {

            if (
                localStorage.getItem(savedKey)
                === "yes"
            ) {

                window.location.reload();

                return;

            }


            if (!textarea.value.trim()) {

                updateDiscoverHint();

                return;

            }


            localStorage.setItem(

                answerKey,

                textarea.value

            );

            localStorage.setItem(

                savedKey,

                "yes"

            );


            lockAnswerFields(

                [textarea],

                saveBtn,

                status

            );

        }
    );

});

/* =========================================================
   共用：正式儲存後鎖定作答區
========================================================= */
/* =========================================================
   B5：共用作答進度與儲存提示
========================================================= */

function updateAnswerProgress(
    status,
    saveBtn,
    answers,
    saved = false
) {

    if (!status || !saveBtn) return;

    const total = answers.length;

    const answered = answers.filter(
        item => item.done
    ).length;

    const missing = answers
        .filter(item => !item.done)
        .map(item => item.label);

    const complete =
        answered === total;


    status.setAttribute(
        "role",
        "status"
    );

    status.setAttribute(
        "aria-live",
        "polite"
    );


    status.classList.toggle(
        "pending",
        !saved
    );

    status.classList.toggle(
        "answer-status-saved",
        saved && complete
    );

    status.classList.toggle(
        "answer-status-ready",
        !saved && complete
    );

    status.classList.toggle(
        "answer-status-incomplete",
        !complete
    );


    /* 已正式儲存 */

    if (saved && complete) {

        status.textContent =
            `已完成 ${answered} / ${total} 題，答案已儲存並鎖定 ✓`;

        saveBtn.disabled = true;

        return;

    }


    /* 已全部回答，但尚未正式儲存 */

    if (complete) {

        status.textContent =
            `已完成 ${answered} / ${total} 題，請確認答案後儲存。`;

        saveBtn.disabled = false;

        return;

    }


    /* 尚有題目未回答 */

    status.textContent =
        `已完成 ${answered} / ${total} 題，尚未回答：${missing.join("、")}`;

    saveBtn.disabled = true;

}


/* 正式儲存前的共用確認 */

function confirmAnswerSave() {

    return window.confirm(
        "請確認目前的答案。\n\n" +
        "正式儲存後，答案將被鎖定，無法再次修改。\n\n" +
        "確定要儲存嗎？"
    );

}

function lockAnswerFields(
    fields,
    saveBtn,
    status,
    buttonText = "答案已鎖定"
) {

    fields.forEach(field => {

        if (field) {

            field.disabled = true;

        }

    });


    if (saveBtn) {

        saveBtn.disabled = true;

        saveBtn.textContent =
            buttonText;

    }


    if (status) {

        status.textContent =
            "答案已儲存於此瀏覽器，並已鎖定 ✓";

        status.classList.remove(
            "pending",
            "answer-status-ready",
            "answer-status-incomplete"
        );

        status.classList.add(
            "answer-status-saved"
        );

        status.setAttribute(
            "role",
            "status"
        );

    }

}

/* =========================================================
   開始學習：兩題都完成並儲存後才可完成
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const radioGroup =
        document.querySelector(
            '[data-radio-group="start_q1"]'
        );

    const textarea =
        document.querySelector(
            'textarea[data-save="start_q2"]'
        );

    const saveBtn =
        document.getElementById("startSaveBtn");

    const status =
        document.getElementById("startAnswerStatus");

    const completeBtn =
        document.getElementById("startCompleteBtn");

    if (
        !radioGroup ||
        !textarea ||
        !saveBtn ||
        !status ||
        !completeBtn
    ) return;


    const radioKey =
        "energy_answer_start_q1";

    const textKey =
        "energy_answer_start_q2";

    const savedKey =
        "energy_answer_saved_start";

    const startRadios =
        Array.from(
            radioGroup.querySelectorAll(
                'input[type="radio"]'
            )
        );

    const startFields = [
        ...startRadios,
        textarea
    ];


    // =========================
    // 取得目前作答
    // =========================

    function getSelectedRadio() {

        return radioGroup.querySelector(
            'input[type="radio"]:checked'
        );

    }


    function hasCompleteAnswers() {

        const selected =
            getSelectedRadio();

        const hasText =
            textarea.value.trim().length > 0;

        return !!selected && hasText;

    }

    function updateStartAnswerHint() {

        const answersSaved =
            localStorage.getItem(savedKey)
            === "yes";

        updateAnswerProgress(

            status,

            saveBtn,

            [
                {
                    label: "問題 1",

                    done: !!getSelectedRadio()
                },

                {
                    label: "問題 2",

                    done: textarea.value.trim().length > 0
                }
            ],

            answersSaved

        );

    }

    // =========================
    // 載入時還原「已儲存」狀態
    // =========================
    updateStartAnswerHint();

    if (
        localStorage.getItem(
            savedKey
        ) === "yes"
    ) {

        lockAnswerFields(
            startFields,
            saveBtn,
            status
        );
    }
   
    // =========================
    // 尚未正式儲存前，可自由修改單選題
    // =========================
    radioGroup
        .querySelectorAll('input[type="radio"]')
        .forEach(radio => {

            radio.addEventListener(
                "change",
                () => {

                    if (radio.checked) {

                        localStorage.setItem(
                            radioKey,
                            radio.value
                        );
                    }

                    updateStartAnswerHint();
                }
            );
        });

    // =========================
    // 尚未正式儲存前，可自由修改文字答案
    // =========================
    textarea.addEventListener(
        "input",
        () => {

            localStorage.setItem(
                textKey,
                textarea.value
            );

            updateStartAnswerHint();
        }
    );

    // =========================
    // 儲存答案
    // =========================

    saveBtn.addEventListener("click", () => {

        const selected =
            getSelectedRadio();

        const answer =
            textarea.value.trim();


        if (!selected || !answer) {
            status.textContent =
            '請先完成兩個問題，再按「儲存答案」';
            status.classList.add("pending");

            return;
        }

        /* B5：正式儲存確認 */

        if (!confirmAnswerSave()) {

            return;

        }

        /* B5：防止重複正式儲存 */

        if (localStorage.getItem(savedKey) === "yes") {

            window.location.reload();

            return;

        }

        localStorage.setItem(
            radioKey,
            selected.value
        );

        localStorage.setItem(
            textKey,
            textarea.value
        );

        localStorage.setItem(
            savedKey,
            "yes"
        );

        lockAnswerFields(
            startFields,
            saveBtn,
            status
        );

        status.classList.remove("pending");

    });
});

document.addEventListener("DOMContentLoaded", () => {

    document
        .querySelectorAll(".inline-term")
        .forEach(button => {

            button.addEventListener(
    "click",
    async () => {

                const term =
                    button.dataset.term;

                const popover =
                    document.getElementById(
                        `term-${term}`
                    );

                if (!popover) return;

                const willOpen =
                    popover.hidden;

                popover.hidden =
                    !popover.hidden;

                button.setAttribute(
                    "aria-expanded",
                    String(willOpen)
                );

            });

        });

});

/* =========================================================
   Alpha-E Challenge：新版 CHALLENGE 01
   三個步驟完成並儲存後鎖定
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    // =========================================
    // 取得頁面元件
    // =========================================

    const challenge1SaveBtn =
        document.getElementById(
            "challenge1SaveBtn"
        );

    const challenge1Status =
        document.getElementById(
            "challenge1SaveStatus"
        );

    const challenge1Review =
        document.getElementById(
            "challenge1Review"
        );

    const challenge2Review =
        document.getElementById(
            "challenge2Review"
        );

    const alphaQuickReviewContent =
        document.getElementById(
            "alphaQuickReviewContent"
        );

    const challenge2SaveBtn =
        document.getElementById(
            "challenge2SaveBtn"
        );

    const challenge2Status =
        document.getElementById(
            "challenge2SaveStatus"
        );

    const completeBtn =
        document.getElementById(
            "alphaChallengeCompleteBtn"
        );


    // 不是 Alpha-E Challenge 頁面就離開

    if (
        !challenge1SaveBtn ||
        !challenge1Status ||
        !challenge2SaveBtn ||
        !challenge2Status ||
        !completeBtn
    ) {

        return;

    }


    // =========================================
    // localStorage 儲存狀態
    // =========================================

    const challenge1SavedKey =
        "energy_answer_saved_alpha_challenge_1";

    const challenge2SavedKey =
        "energy_answer_saved_alpha_challenge_2";


    // =========================================
    // CHALLENGE 01：新版三題作答欄位
    // =========================================

    const challenge1Fields =
        Array.from(
            document.querySelectorAll(`

                input[name="vacuum_predict"],
                input[name="vacuum_observe"],
                textarea[data-save="vacuum_explain"]

            `)
        );

    // =========================================
    // CHALLENGE 02：新版三題作答欄位
    // =========================================

    const challenge2Fields =
        Array.from(
            document.querySelectorAll(`

            input[name="fuel_predict"],
            input[name="fuel_observe"],
            textarea[data-save="fuel_explain"]

        `)
        );

    // =========================================
    // 取得 CHALLENGE 01 的答案
    // =========================================

    function getChallenge1Answers() {

        const predict =
            document.querySelector(
                'input[name="vacuum_predict"]:checked'
            );

        const observe =
            document.querySelector(
                'input[name="vacuum_observe"]:checked'
            );

        const explain =
            document.querySelector(
                'textarea[data-save="vacuum_explain"]'
            );


        return {

            predict:
                predict?.value || "",

            observe:
                observe?.value || "",

            explain:
                explain?.value.trim() || ""

        };

    }


    // =========================================
    // CHALLENGE 01 是否完成三題
    // =========================================

    function challenge1Complete() {

        const answers =
            getChallenge1Answers();

        return !!(

            answers.predict &&
            answers.observe &&
            answers.explain

        );

    }

    // =========================================
    // 取得 CHALLENGE 02 的答案
    // =========================================

    function getChallenge2Answers() {

        const predict =
            document.querySelector(
                'input[name="fuel_predict"]:checked'
            );

        const observe =
            document.querySelector(
                'input[name="fuel_observe"]:checked'
            );

        const explain =
            document.querySelector(
                'textarea[data-save="fuel_explain"]'
            );


        return {

            predict:
                predict?.value || "",

            observe:
                observe?.value || "",

            explain:
                explain?.value.trim() || ""

        };

    }


    // =========================================
    // CHALLENGE 02 是否完成三題
    // =========================================

    function challenge2Complete() {

        const answers =
            getChallenge2Answers();

        return !!(

            answers.predict &&
            answers.observe &&
            answers.explain

        );

    }

    // =========================================
    // 兩項挑戰完成後才顯示 QUICK REVIEW
    // =========================================

    function updateAlphaQuickReview() {

        if (!alphaQuickReviewContent) {

            return;

        }


        const challenge1Saved =
            localStorage.getItem(
                challenge1SavedKey
            ) === "yes";

        const challenge2Saved =
            localStorage.getItem(
                challenge2SavedKey
            ) === "yes";


        const bothComplete =
            challenge1Saved &&
            challenge2Saved &&
            challenge1Complete() &&
            challenge2Complete();


        alphaQuickReviewContent.hidden =
            !bothComplete;

    }

    // =========================================
    // CHALLENGE 01 顯示狀態
    // =========================================
    function updateChallenge1Hint() {

        const saved =
            localStorage.getItem(
                challenge1SavedKey
            ) === "yes";

        const answers =
            getChallenge1Answers();


        /* 已正式儲存 */

        if (saved && challenge1Complete()) {

            lockAnswerFields(

                challenge1Fields,

                challenge1SaveBtn,

                challenge1Status,

                "CHALLENGE 01 已鎖定"

            );


            if (challenge1Review) {

                challenge1Review.hidden = false;

            }

            updateAlphaQuickReview();

            return;

        }


        /* 尚未儲存：隱藏概念整理 */

        if (challenge1Review) {

            challenge1Review.hidden = true;

        }


        /* 更新作答進度 */

        updateAnswerProgress(

            challenge1Status,

            challenge1SaveBtn,

            [
                {
                    label: "STEP 1 預測",

                    done: !!answers.predict
                },

                {
                    label: "STEP 2 觀察",

                    done: !!answers.observe
                },

                {
                    label: "STEP 3 解釋",

                    done: !!answers.explain
                }
            ],

            false

        );


        updateAlphaQuickReview();

    }

    // =========================================
    // CHALLENGE 02 顯示狀態
    // =========================================
    function updateChallenge2Hint() {

        const saved =
            localStorage.getItem(
                challenge2SavedKey
            ) === "yes";

        const answers =
            getChallenge2Answers();


        /* 已正式儲存 */

        if (saved && challenge2Complete()) {

            lockAnswerFields(

                challenge2Fields,

                challenge2SaveBtn,

                challenge2Status,

                "CHALLENGE 02 已鎖定"

            );


            if (challenge2Review) {

                challenge2Review.hidden = false;

            }


            updateAlphaQuickReview();

            return;

        }


        /* 尚未儲存：隱藏概念整理 */

        if (challenge2Review) {

            challenge2Review.hidden = true;

        }


        /* 更新作答進度 */

        updateAnswerProgress(

            challenge2Status,

            challenge2SaveBtn,

            [
                {
                    label: "STEP 1 預測",

                    done: !!answers.predict
                },

                {
                    label: "STEP 2 觀察",

                    done: !!answers.observe
                },

                {
                    label: "STEP 3 解釋",

                    done: !!answers.explain
                }
            ],

            false

        );


        updateAlphaQuickReview();

    }

    // =========================================
    // CHALLENGE 01 作答時更新狀態
    // =========================================

    challenge1Fields.forEach(field => {

        field.addEventListener(
            "change",
            updateChallenge1Hint
        );

        field.addEventListener(
            "input",
            updateChallenge1Hint
        );

    });


    // =========================================
    // CHALLENGE 02 作答時更新狀態
    // =========================================
    challenge2Fields.forEach(field => {

        field.addEventListener(
            "change",
            updateChallenge2Hint
        );

        field.addEventListener(
            "input",
            updateChallenge2Hint
        );

    });

    // =========================================
    // CHALLENGE 01 正式儲存
    // =========================================

    challenge1SaveBtn.addEventListener(

        "click",

        () => {


            // 避免同一組答案重複儲存

            if (
                localStorage.getItem(
                    challenge1SavedKey
                ) === "yes" &&
                challenge1Complete()
            ) {

                updateChallenge1Hint();

                return;

            }


            // 檢查三題是否都有回答

            if (!challenge1Complete()) {

                challenge1Status.textContent =
                    "請先完成三個步驟再儲存";

                challenge1Status.classList.add(
                    "pending"
                );

                return;

            }

            if (!confirmAnswerSave()) {

                return;

            }

            if (
                localStorage.getItem(challenge1SavedKey)
                === "yes"
            ) {

                window.location.reload();

                return;

            }

            const answers =
                getChallenge1Answers();


            // 正式寫入三道題目的答案

            localStorage.setItem(

                "energy_answer_vacuum_predict",

                answers.predict

            );


            localStorage.setItem(

                "energy_answer_vacuum_observe",

                answers.observe

            );


            localStorage.setItem(

                "energy_answer_vacuum_explain",

                answers.explain

            );


            // 標記為正式儲存完成

            localStorage.setItem(

                challenge1SavedKey,

                "yes"

            );


            // 鎖定答案並顯示挑戰後整理

            updateChallenge1Hint();

        }

    );

    // =========================================
    // CHALLENGE 02 正式儲存
    // =========================================

    challenge2SaveBtn.addEventListener(

        "click",

        () => {


            // 避免同一組答案重複儲存

            if (
                localStorage.getItem(
                    challenge2SavedKey
                ) === "yes" &&
                challenge2Complete()
            ) {

                updateChallenge2Hint();

                return;

            }


            // 檢查三題是否完成

            if (!challenge2Complete()) {

                challenge2Status.textContent =
                    "請先完成三個步驟再儲存";

                challenge2Status.classList.add(
                    "pending"
                );

                return;

            }

            if (!confirmAnswerSave()) {

                return;

            }

            if (
                localStorage.getItem(challenge2SavedKey)
                === "yes"
            ) {

                window.location.reload();

                return;

            }

            const answers =
                getChallenge2Answers();


            // 正式儲存預測題

            localStorage.setItem(

                "energy_answer_fuel_predict",

                answers.predict

            );


            // 正式儲存觀察題

            localStorage.setItem(

                "energy_answer_fuel_observe",

                answers.observe

            );


            // 正式儲存解釋題

            localStorage.setItem(

                "energy_answer_fuel_explain",

                answers.explain

            );


            // 標記正式儲存完成

            localStorage.setItem(

                challenge2SavedKey,

                "yes"

            );


            // 鎖定答案並顯示挑戰後整理

            updateChallenge2Hint();

        }

    );

    // =========================================
    // 頁面載入時還原儲存與鎖定狀態
    // =========================================

    updateChallenge1Hint();

    updateChallenge2Hint();

});
/* =========================================================
   最後學習整理：三題一次正式提交
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const q1 =
            document.querySelector(
                'textarea[data-save="review_q1"]'
            );

        const q2 =
            document.querySelector(
                'textarea[data-save="review_q2"]'
            );

        const q3 =
            document.querySelector(
                'textarea[data-save="review_q3"]'
            );

        const saveBtn =
            document.getElementById(
                "reviewSaveBtn"
            );

        const status =
            document.getElementById(
                "reviewSaveStatus"
            );

        const completeBtn =
            document.getElementById(
                "finishLesson"
            );


        /*
         * 不是學習整理頁就停止。
         */
        if (
            !q1 ||
            !q2 ||
            !q3 ||
            !saveBtn ||
            !status ||
            !completeBtn
        ) {
            return;
        }


        const savedKey =
            "energy_answer_saved_review";


        /*
         * 三題視為同一組。
         */
        const reviewFields = [
            q1,
            q2,
            q3
        ];


        /*
         * 檢查三題是否都有回答。
         */
        function allAnswered() {

            return !!(
                q1.value.trim() &&
                q2.value.trim() &&
                q3.value.trim()
            );
        }


        /*
         * 如果之前已正式儲存，
         * 重新進入頁面時直接鎖定。
         */
        if (
            localStorage.getItem(
                savedKey
            ) === "yes"
        ) {

            lockAnswerFields(
                reviewFields,
                saveBtn,
                status,
                "三題答案已鎖定"
            );

            return;
        }


        /*
         * 尚未儲存時的提示。
         */
        function updateReviewHint() {

            const saved =
                localStorage.getItem(savedKey)
                === "yes";


            updateAnswerProgress(

                status,

                saveBtn,

                [
                    {
                        label: "問題 1：能量來源",

                        done: q1.value.trim().length > 0
                    },

                    {
                        label: "問題 2：能量轉換",

                        done: q2.value.trim().length > 0
                    },

                    {
                        label: "問題 3：核融合與發電",

                        done: q3.value.trim().length > 0
                    }
                ],

                saved

            );

        }

        /*
         * 儲存前仍可自由修改。
         */
        reviewFields.forEach(
            field => {

                field.addEventListener(
                    "input",
                    updateReviewHint
                );
            }
        );


        /*
         * 正式儲存。
         */
        saveBtn.addEventListener(

            "click",

            () => {

                if (!allAnswered()) {

                    updateReviewHint();

                    return;

                }


                if (!confirmAnswerSave()) {

                    return;

                }


                if (
                    localStorage.getItem(savedKey)
                    === "yes"
                ) {

                    window.location.reload();

                    return;

                }


                /*
                 * 再次寫入三題，
                 * 確保正式儲存的內容
                 * 是目前畫面上的答案。
                 */

                localStorage.setItem(

                    "energy_answer_review_q1",

                    q1.value

                );

                localStorage.setItem(

                    "energy_answer_review_q2",

                    q2.value

                );

                localStorage.setItem(

                    "energy_answer_review_q3",

                    q3.value

                );


                localStorage.setItem(

                    savedKey,

                    "yes"

                );


                lockAnswerFields(

                    reviewFields,

                    saveBtn,

                    status,

                    "三題答案已鎖定"

                );

            }

        );

        /*
         * 第一次進入頁面的提示。
         */
        updateReviewHint();

    }
);

/* =========================================================
   最後學習整理：小試身手回顧
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const container =
            document.getElementById(
                "quizReviewGrid"
            );

        /*
         * 只有 student-summary.html
         * 才有這個容器。
         */
        if (!container) {
            return;
        }


        const quizReviewData = [

            {
                key: "thermal_quiz_1",

                module: "火力發電",

                question:
                    "當天然氣輸入量增加時，在其他條件相近的情況下，哪一項判斷最合理？",

                correct: "C",

                options: {
                    A:
                        "天然氣輸入量只影響儲槽中的燃料量，不會影響後續能量轉換。",

                    B:
                        "天然氣輸入越多，發電機就一定能無限制產生更多電力。",

                    C:
                        "天然氣輸入增加時，可供系統利用的能量通常也會增加，但實際發電仍受設備容量、效率與需求限制。",

                    D:
                        "天然氣輸入增加後，化學能會直接轉換成電能。"
                },

                explanation:
                    "天然氣中的化學能是系統最初的能量來源。增加燃料輸入通常代表可供系統利用的能量增加，但實際發電量仍受到設備容量、轉換效率與系統需求限制，因此不會無限制增加。"
            },


            {
                key: "nuclear_quiz_1",

                module: "核能發電",

                question:
                    "在壓水式核能發電系統中，「穩壓器」主要負責什麼工作？",

                correct: "B",

                options: {
                    A:
                        "讓蒸氣直接轉換成電能。",

                    B:
                        "協助控制反應爐冷卻系統的壓力，維持適當的運轉條件。",

                    C:
                        "將使用過的蒸氣冷卻成水。",

                    D:
                        "儲存發電機產生的電能，以供後續使用。"
                },

                explanation:
                    "穩壓器是壓水式核能發電系統中的重要設備，主要協助控制反應爐冷卻系統的壓力，讓系統維持適當的運轉條件。"
            },


            {
                key: "wind_quiz_1",

                module: "風力發電",

                question:
                    "風力發電機在運作時，除了風速之外，為什麼還需要注意風向？",

                correct: "A",

                options: {
                    A:
                        "因為風向會影響轉子與來風方向的配合，進而影響葉片取得的風能。",

                    B:
                        "因為風向決定空氣中是否具有動能。",

                    C:
                        "因為風向改變時，發電機會自動停止產生電能。",

                    D:
                        "因為只有固定方向的風才能推動風力發電機的葉片。"
                },

                explanation:
                    "風向會影響轉子面對來風的方向。風力機可以透過風向標偵測風向，再利用偏航系統調整機艙方向，使葉片更有效地取得風能。"
            },


            {
                key: "hydro_quiz_1",

                module: "水力發電",

                question:
                    "水力發電中常提到「水頭」與「流量」，下列哪一項說明最符合這兩個概念？",

                correct: "D",

                options: {
                    A:
                        "水頭代表水的溫度，流量代表水流的速度。",

                    B:
                        "水頭代表水庫的總水量，流量代表水庫的深度。",

                    C:
                        "水頭代表水輪機的轉速，流量代表發電機的輸出電壓。",

                    D:
                        "水頭可理解為可利用的高度差，流量則表示單位時間內通過的水量。"
                },

                explanation:
                    "水頭可以理解成水源與水輪機之間可利用的高度差；流量代表單位時間內通過水輪機的水量。兩者都是影響水力發電的重要因素。"
            },


            {
                key: "solar_quiz_1",

                module: "太陽光電",

                question:
                    "太陽光電板在運作時，如果面板溫度過高，可能會產生什麼影響？",

                correct: "C",

                options: {
                    A:
                        "面板會自動將多餘的熱能轉換成電能。",

                    B:
                        "面板溫度越高，發電效率一定越高。",

                    C:
                        "太陽能電池的發電效率可能下降。",

                    D:
                        "面板會停止接收陽光，改由逆變器直接產生電能。"
                },

                explanation:
                    "太陽能電池的發電效率會受到溫度影響。即使日照充足，當面板溫度過高時，發電效率仍可能下降。因此，陽光強不代表溫度越高就越有利於發電。"
            },


            {
                key: "tokamak_quiz_1",

                module: "Tokamak",

                question:
                    "Tokamak 中的高溫電漿需要被限制在特定區域，避免直接接觸器壁。主要是利用什麼方式控制電漿？",

                correct: "C",

                options: {

                    A:
                        "利用真空把電漿吸到中央。",

                    B:
                        "利用高壓氣體固定電漿的位置。",

                    C:
                        "利用磁場影響帶電粒子的運動，約束電漿。",

                    D:
                        "讓電漿接觸金屬器壁，以限制粒子移動。"
                },

                explanation:
                    "電漿中含有帶電粒子，而帶電粒子的運動會受到磁場影響。Tokamak 因此利用磁場控制並約束高溫電漿，降低電漿直接接觸器壁的機會，協助維持核融合研究所需的環境。"
            }

        ];


        quizReviewData.forEach(
            quiz => {

                const answer =
                    localStorage.getItem(
                        `energy_quiz_${quiz.key}`
                    ) || "";

                const isCorrect =
                    answer === quiz.correct;

                const card =
                    document.createElement(
                        "article"
                    );

                card.className =
                    "quiz-review-card";

                if (answer) {

                    card.classList.add(
                        isCorrect
                            ? "correct"
                            : "incorrect"
                    );

                } else {

                    card.classList.add(
                        "unanswered"
                    );
                }


                const studentAnswerText =
                    answer &&
                        quiz.options[answer]
                        ? quiz.options[answer]
                        : "沒有找到已儲存的答案";


                card.innerHTML = `

                    <div class="quiz-review-head">

                        <span>
                            小試身手回顧
                        </span>

                        <strong>
                            ${quiz.module}
                        </strong>

                    </div>


                    <p class="quiz-review-question">
                        ${quiz.question}
                    </p>


                    <div class="quiz-review-answer
                                student-answer">

                        <span>
                            你的答案
                        </span>

                        <strong>
                            ${answer
                        ? `${answer}. ${studentAnswerText}`
                        : studentAnswerText
                    }
                        </strong>

                    </div>


                    <div class="quiz-review-answer
                                correct-answer">

                        <span>
                            正確答案
                        </span>

                        <strong>
                            ${quiz.correct}.
                            ${quiz.options[quiz.correct]}
                        </strong>

                    </div>


                    <div class="quiz-review-explanation">

                        <strong>
                            為什麼？
                        </strong>

                        <p>
                            ${quiz.explanation}
                        </p>

                    </div>


                    <div class="quiz-review-result">

                        ${!answer
                        ? "尚未找到作答紀錄"
                        : isCorrect
                            ? "原本作答正確 ✓"
                            : "可以再確認這個概念"
                    }

                    </div>
                `;


                container.appendChild(
                    card
                );
            }
        );

    }
);

/* =========================================================
   B5：各作答欄位對應的正式儲存標記
========================================================= */

function getAnswerSavedKey(answerName) {

    const answerGroups = {

        start_q1:
            "energy_answer_saved_start",

        start_q2:
            "energy_answer_saved_start",

        discover_reflection:
            "energy_answer_saved_discover_reflection",

        vacuum_predict:
            "energy_answer_saved_alpha_challenge_1",

        vacuum_observe:
            "energy_answer_saved_alpha_challenge_1",

        vacuum_explain:
            "energy_answer_saved_alpha_challenge_1",

        fuel_predict:
            "energy_answer_saved_alpha_challenge_2",

        fuel_observe:
            "energy_answer_saved_alpha_challenge_2",

        fuel_explain:
            "energy_answer_saved_alpha_challenge_2",

        review_q1:
            "energy_answer_saved_review",

        review_q2:
            "energy_answer_saved_review",

        review_q3:
            "energy_answer_saved_review"

    };


    return answerGroups[answerName] || null;

}

/* =========================================================
   B5：保護已正式儲存的答案
========================================================= */

function protectLockedAnswer(event) {

    const field =
        event.target;

    if (!(field instanceof Element)) {

        return;

    }


    const group =
        field.closest("[data-radio-group]");


    const answerName =

        field.dataset.save ||

        group?.dataset.radioGroup ||

        "";


    const savedKey =
        getAnswerSavedKey(answerName);


    let alreadySaved = false;


    if (savedKey) {

        alreadySaved =
            localStorage.getItem(savedKey)
            === "yes";

    }


    /* 六道小試身手 */

    const quiz =
        field.closest("[data-mini-quiz]");

    if (quiz && quiz.dataset.quizKey) {

        alreadySaved =

            localStorage.getItem(

                `energy_quiz_saved_${quiz.dataset.quizKey}`

            ) === "yes";

    }


    if (!alreadySaved) {

        return;

    }


    /*
     * 攔截舊分頁產生的輸入事件，
     * 避免後續的暫存事件覆蓋正式答案。
     */

    event.preventDefault();

    event.stopImmediatePropagation();

    window.location.reload();

}


/*
 * 使用捕獲階段，
 * 在原本的欄位暫存事件執行前檢查。
 */

document.addEventListener(

    "beforeinput",

    protectLockedAnswer,

    true

);

document.addEventListener(

    "input",

    protectLockedAnswer,

    true

);

document.addEventListener(

    "change",

    protectLockedAnswer,

    true

);

/* =========================================================
   B5：其他分頁完成儲存時同步畫面
========================================================= */

window.addEventListener(
    "storage",
    event => {

        if (!event.key) return;


        const isAnswerSaved =

            event.key.startsWith(
                "energy_answer_saved_"
            ) ||

            event.key.startsWith(
                "energy_quiz_saved_"
            );


        if (!isAnswerSaved ||
            event.newValue !== "yes") {

            return;

        }


        /*
         * 只在目前頁面也包含該組作答欄位時，
         * 才重新載入。
         */

        const fields =
            document.querySelectorAll(

                "[data-save], " +
                "[data-radio-group]"

            );


        const containsGroup =
            Array.from(fields).some(field => {

                const name =

                    field.dataset.save ||

                    field.dataset.radioGroup;

                return getAnswerSavedKey(name)
                    === event.key;

            });


        if (containsGroup) {

            window.location.reload();

        }

    }
);

/* =========================================================
   B5：跨分頁學習進度同步
========================================================= */

window.addEventListener("storage", event => {

    if (
        !event.key ||
        !event.key.startsWith("energy_progress_")
    ) {

        return;

    }

    refreshAllLearningUI();

    document
        .querySelectorAll(
            ".complete-phase-btn[data-complete-section]"
        )
        .forEach(button => {

            const key =
                button.dataset.completeSection;

            updateCompletionButton(
                button,
                key,
                isDone(key)
            );

        });

    const completeCard =
        document.getElementById("lessonComplete");

    if (completeCard) {

        completeCard.hidden =
            !isDone("review");

    }

});
