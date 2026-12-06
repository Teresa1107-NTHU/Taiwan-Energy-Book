/* Alpha-E 仿真面板：控制數值、互鎖、圖表與 Unity 訊息。 */
const UNITY_WEBGL_URL = "https://teresa1107-nthu.github.io/Alpha-E/";

/*
 * p–11B Fusion Unity WebGL 網址。
 */
const FUSION_WEBGL_URL =
    "https://teresa1107-nthu.github.io/Unity_Nuclear-Fusion_Project/";

const ALPHA_UNITY_ORIGIN =
    new URL(
        UNITY_WEBGL_URL
    ).origin;

const FUSION_UNITY_ORIGIN =
    new URL(
        FUSION_WEBGL_URL
    ).origin;

/* =========================================================
   Language System
   zh = 中文
   en = English
========================================================= */

let currentLanguage =
    localStorage.getItem("alphaLanguage")
    || "zh";

const translations = {

    zh: {
        /* Navigation */
        nav_thermal: "火力",
        nav_wind: "風力",
        nav_hydro: "水力",
        nav_solar: "太陽能",
        nav_nuclear: "核能",
        nav_fusion: "核融合",

        /* Hero */
        hero_eyebrow: "互動式核融合學習模組",

        hero_title: "Alpha-E 互動教學系統",

        /* Alpha-E Experiment */
        alpha_experiment_title:
            "Alpha-E 互動實驗",

        /* Flow */
        flow_title: "Alpha-E 實驗流程",

        flow_power: "Power｜電源",
        flow_power_desc: "系統啟動",

        flow_vacuum: "Vacuum｜真空",
        flow_vacuum_desc: "建立真空",

        flow_gas: "Gas｜氣體",
        flow_gas_desc: "氣體注入",

        flow_cooling: "Cooling｜冷卻",
        flow_cooling_desc: "冷卻系統",

        flow_hv: "High Voltage｜高壓",
        flow_hv_desc: "粒子加速",

        flow_plasma: "Plasma｜電漿",
        flow_plasma_desc:
            "電漿形成與維持",

        flow_beam: "Beam｜粒子束",
        flow_beam_desc: "建立粒子束",

        flow_fusion: "Fusion｜核融合",
        flow_fusion_desc: "核融合反應",

        /* Selected equipment */
        selected_equipment: "SELECTED EQUIPMENT",
        select_equipment_hint: "請點擊面板設備",

        function: "功能",
        principle: "運作原理",
        current_status: "目前狀態",

        function_hint:
            "點擊設備後顯示用途。",

        principle_hint:
            "點擊設備後顯示原理。",

        status_hint:
            "尚未選取設備。",

        standby: "待機",

        /* Alpha-E Panel */
        panel_location:
            "Alpha-E 互動模擬操作面板",

        panel_off:
            "關閉",

        panel_on:
            "開啟",

        panel_power_on:
            "電源開啟",

        panel_rough_pump:
            "前級真空泵",

        panel_turbo_pump:
            "渦輪分子泵",

        panel_rotation_speed:
            "轉速",

        panel_temperature:
            "溫度",

        panel_current:
            "電流",

        panel_high_voltage:
            "高壓系統",

        panel_voltage:
            "電壓",

        panel_microwave:
            "微波系統",

        panel_duty_cycle:
            "工作週期",

        panel_pulse_frequency:
            "脈衝頻率",

        panel_rf_frequency:
            "RF 頻率",

        panel_rf_attenuation:
            "RF 衰減",

        panel_mfc:
            "MFC｜質量流量控制器",

        panel_flowrate:
            "流量設定",

        panel_measured:
            "量測值",

        panel_gas_can:
            "氣體供應",

        panel_setup_gas:
            "設定氣體",

        panel_cooler:
            "冷卻系統",

        panel_flow:
            "流量",

        panel_plasma:
            "電漿",

        panel_pressure:
            "壓力",

        panel_pn_detector:
            "PN 偵測器訊號",

        panel_psd_dataset:
            "PSD 散佈資料",

        panel_pressurization:
            "真空系統狀態",

        panel_time_under_vacuum:
            "真空運轉時間",

        panel_experiment_setup:
            "實驗設定",

        panel_gas_injection:
            "氣體注入",

        panel_beam_on:
            "粒子束開啟",

        panel_beam_off:
            "粒子束關閉",

        gas_deuterium:
            "氘",

        gas_hydrogen:
            "氫",

        panel_vent:
            "洩氣",

        status_on_short:
            "開",

        status_off_short:
            "關",

        /* Alpha-E Dynamic Status */
        vacuum_ready:
            "真空已就緒",

        vacuum_not_ready:
            "尚未就緒",

        vacuum_wait_next:
            "請等待真空完成，再進入下一步。",

        current_gas:
            "目前氣體",

        not_configured:
            "尚未設定",

        high_voltage_on:
            "高壓已啟動",

        ready_to_start:
            "可以啟動",

        prerequisites_incomplete:
            "前置步驟未完成",

        microwave_plasma_on:
            "微波已啟動 / 電漿已形成",

        status_beam_on:
            "粒子束已開啟",

        status_plasma_generated:
            "電漿已形成",

        status_power_on:
            "電源已開啟",

        live_running:
            "運轉",

        live_stopped:
            "停止",

        live_vacuum_progress:
            "真空進度",

        live_rotation_speed:
            "轉速",

        live_gas_configured:
            "已完成設定",

        live_gas_setting:
            "氣體模擬設定值",

        live_setpoint:
            "設定",

        live_measured:
            "量測",

        live_flow:
            "流量",

        live_temperature:
            "溫度",

        live_plasma_not_generated:
            "電漿尚未形成",

        gas_supply_not_configured:
            "氣體供應尚未設定。",

        gas_hydrogen_reaction:
            "對應本模組後續的 p–¹¹B 反應",

        gas_deuterium_reaction:
            "可用於說明 D–D 等融合反應，目前不對應下方 p–¹¹B 動畫",

        simulation_setpoint:
            "模擬設定值",

        /* Unity */
        alpha_model:
            "Alpha-E 互動式 3D 模型",

        alpha_model_paused_title:
            "Alpha-E 3D 模型已暫停",

        alpha_model_paused_desc:
            "目前正在進行下方的 p–¹¹B 核融合反應。完成反應後，請按下「返回 Alpha-E」以重新啟動模型。",

        alpha_model_status:
            "系統待機",

        camera_controls_desktop:
            "電腦：左鍵拖曳旋轉 ｜ 右鍵拖曳平移 ｜ 滾輪縮放 ｜ R 重設",

        camera_controls_tablet:
            "平板：單指旋轉 ｜ 雙指縮放",

        reset_view_btn:
            "返回視角",

        /* Fusion */
        fusion_title:
            "p–¹¹B 核融合反應",

        fusion_locked_hint:
            "完成 Alpha-E 操作並啟動 Beam On 後解鎖。",

        reaction_status:
            "反應狀態",

        energy_released:
            "釋放能量",

        start_reaction:
            "開始反應",

        pause:
            "暫停",

        resume:
            "繼續",

        restart:
            "重新開始",

        fusion_locked:
            "核融合反應尚未解鎖",

        fusion_wait_beam:
            "完成 Beam On 後即可進行核融合反應",

        fusion_deuterium_hint:
            "目前已建立氘離子束；下方模組呈現 p–¹¹B 核融合反應，請改用氫並重新設定氣體。",

        fusion_complete:
            "核融合完成",

        total_energy:
            "總釋放能量",

        reaction_products:
            "反應產物",

        fusion_result_desc:
            "質子與硼-11 發生核融合反應後，最終產生三個 α 粒子並釋放能量。",

        replay:
            "重新播放反應",

        return_alpha:
            "返回 Alpha-E",

        fusion_loading:
            "正在載入 Fusion 模型...",

        fusion_model_ready:
            "模型已就緒 ✓",

        fusion_model_ready_hint:
            "模型已載入完成，完成 Beam On 後即可進行核融合反應。",

        fusion_ready_hint:
            "Beam 已建立，可進行 p–¹¹B 核融合反應示意。",

        fusion_loading_hint:
            "Beam 已建立，Fusion 模型仍在載入中...",

        fusion_status_ready:
            "就緒",

        fusion_status_loading:
            "正在載入 Unity...",

        fusion_status_running:
            "反應進行中",

        fusion_status_paused:
            "已暫停",

        fusion_stage_approach:
            "質子接近硼-11",

        fusion_stage_capture:
            "質子被硼-11 捕獲",

        fusion_stage_c12_excited:
            "碳-12* 激發態",

        fusion_stage_c12_break:
            "碳-12 → 氦-4 + 鈹-8",

        fusion_stage_be8_unstable:
            "鈹-8 處於不穩定狀態",

        fusion_stage_be8_break:
            "鈹-8 → 氦-4 + 氦-4",

        fusion_stage_complete:
            "核融合完成",

        reaction_complete_eyebrow:
            "反應完成",

        alpha_particles:
            "3 × α 粒子",

        fusion_status_locked:
            "尚未解鎖",

        /* Beam Transition */
        beam_transition_eyebrow:
            "反應條件已建立",

        beam_transition_title:
            "離子束已建立",

        beam_transition_desc:
            "Alpha-E 實驗條件已完成，高能粒子束已建立。",

        beam_transition_next:
            "即將進入 p–¹¹B 核融合反應示意",

        /* Alpha-E Alerts */
        alert_power_first:
            "請先開啟系統電源。",

        alert_rough_first:
            "請先啟動前級真空泵。",

        alert_setup_gas_first:
            "請先完成氣體設定。",

        alert_hv_prerequisites:
            "需先完成高真空、氣體設定、MFC 供氣與冷卻。",

        alert_mw_prerequisites:
            "需先完成高真空、氣體設定、MFC 供氣、冷卻與高壓系統。",

        alert_turbo_first:
            "請先啟動渦輪分子泵。",

        alert_beam_prerequisites:
            "粒子束啟動前需先完成真空、供氣、冷卻、高壓與微波步驟。",

        alert_hydrogen_required:
            "目前已建立氘離子束，但本模組後續呈現的是 p–¹¹B 核融合反應。請將燃料改為氫（Hydrogen）後重新設定氣體，才能進入 p–¹¹B 反應示意。",

        alert_vacuum_first:
            "請先完成高真空建立。",
            
        /* Final UI */
        operation_process:
            "操作流程",

        flow_step:
            "步驟",

        footer_title:
            "互動式潔淨能源教學系統 © 2026",

        footer_desc:
            "本網站為教育與學術用途開發。",

        page_title:
            "Alpha-E 互動教學系統｜互動式潔淨能源教學系統",

        alpha_panel_alt:
            "Alpha-E 操作面板底圖",

        alpha_unity_title:
            "Alpha-E 3D 模型",

        fusion_unity_title:
            "p–¹¹B 核融合反應模型",
    },

    en: {
        /* Navigation */
        nav_thermal: "Thermal",
        nav_wind: "Wind",
        nav_hydro: "Hydro",
        nav_solar: "Solar",
        nav_nuclear: "Nuclear",
        nav_fusion: "Fusion",

        /* Hero */
        hero_eyebrow: "INTERACTIVE FUSION LEARNING MODULE",

        hero_title: "Alpha-E Interactive Learning System",

        /* Alpha-E Experiment */
        alpha_experiment_title:
            "Alpha-E Interactive Experiment",

        /* Flow */
        flow_title:
            "Alpha-E Experimental Procedure",

        flow_power:
            "Power",

        flow_power_desc:
            "System Startup",

        flow_vacuum:
            "Vacuum",

        flow_vacuum_desc:
            "Establish Vacuum",

        flow_gas:
            "Gas",

        flow_gas_desc:
            "Gas Injection",

        flow_cooling:
            "Cooling",

        flow_cooling_desc:
            "Cooling System",

        flow_hv:
            "High Voltage",

        flow_hv_desc:
            "Particle Acceleration",

        flow_plasma:
            "Plasma",

        flow_plasma_desc:
            "Plasma Formation & Sustainment",

        flow_beam:
            "Beam",

        flow_beam_desc:
            "Ion Beam Formation",

        flow_fusion:
            "Fusion",

        flow_fusion_desc:
            "Fusion Reaction",

        /* Selected Equipment */
        selected_equipment:
            "SELECTED EQUIPMENT",

        select_equipment_hint:
            "Select an equipment item",

        function:
            "Function",

        principle:
            "Operating Principle",

        current_status:
            "Current Status",

        function_hint:
            "Select a device to view its function.",

        principle_hint:
            "Select a device to view its operating principle.",

        status_hint:
            "No equipment selected.",

        standby:
            "Standby",

        /* Alpha-E Panel */
        panel_location:
            "Alpha-E Interactive Simulation Panel",

        panel_off:
            "Off",

        panel_on:
            "On",

        panel_power_on:
            "Power On",

        panel_rough_pump:
            "Rough Pump",

        panel_turbo_pump:
            "Turbo Pump",

        panel_rotation_speed:
            "Rotation Speed",

        panel_temperature:
            "Temp",

        panel_current:
            "Current",

        panel_high_voltage:
            "High Voltage",

        panel_voltage:
            "Voltage",

        panel_microwave:
            "Microwave",

        panel_duty_cycle:
            "Duty Cycle",

        panel_pulse_frequency:
            "Pulse Frequency",

        panel_rf_frequency:
            "RF Frequency",

        panel_rf_attenuation:
            "RF Attenuation",

        panel_mfc:
            "MFC",

        panel_flowrate:
            "Flowrate",

        panel_measured:
            "Measured",

        panel_gas_can:
            "Gas Can",

        panel_setup_gas:
            "Set Up Gas",

        panel_cooler:
            "Cooler",

        panel_flow:
            "Flow",

        panel_plasma:
            "Plasma",

        panel_pressure:
            "Pressure",

        panel_pn_detector:
            "PN Detector Signal",

        panel_psd_dataset:
            "PSD Scatter Dataset",

        panel_pressurization:
            "Vacuum System Status",

        panel_time_under_vacuum:
            "Time Under Vacuum",

        panel_experiment_setup:
            "Experiment Setup",

        panel_gas_injection:
            "Gas Injection",

        panel_beam_on:
            "Beam On",

        panel_beam_off:
            "Beam Off",

        gas_deuterium:
            "Deuterium",

        gas_hydrogen:
            "Hydrogen",

        panel_vent:
            "Vent",

        status_on_short:
            "On",

        status_off_short:
            "Off",

        /* Alpha-E Dynamic Status */
        vacuum_ready:
            "Vacuum Ready",

        vacuum_not_ready:
            "Not Ready",

        vacuum_wait_next:
            "Please wait until the vacuum is ready before proceeding to the next step.",

        current_gas:
            "Current Gas",

        not_configured:
            "Not configured",

        high_voltage_on:
            "High Voltage On",

        ready_to_start:
            "Ready",

        prerequisites_incomplete:
            "Prerequisites incomplete",

        microwave_plasma_on:
            "Microwave On / Plasma Generated",

        status_beam_on:
            "Beam On",

        status_plasma_generated:
            "Plasma Generated",

        status_power_on:
            "Power On",

        live_running:
            "Running",

        live_stopped:
            "Stopped",

        live_vacuum_progress:
            "Vacuum Progress",

        live_rotation_speed:
            "Rotation Speed",

        live_gas_configured:
            "configured",

        live_gas_setting:
            "Gas simulation setting",

        live_setpoint:
            "Setpoint",

        live_measured:
            "Measured",

        live_flow:
            "Flow",

        live_temperature:
            "Temperature",

        live_plasma_not_generated:
            "Plasma not generated",

        gas_supply_not_configured:
            "Gas supply is not configured.",

        gas_hydrogen_reaction:
            "corresponds to the p–¹¹B reaction demonstrated in the next module",

        gas_deuterium_reaction:
            "can be used to illustrate reactions such as D–D fusion and does not correspond to the p–¹¹B animation below",

        simulation_setpoint:
            "Simulation setpoint",

        /* Unity */
        alpha_model:
            "Alpha-E Interactive 3D Model",

        alpha_model_paused_title:
            "Alpha-E 3D Model Paused",

        alpha_model_paused_desc:
            "The fusion model below is currently active. After completing the reaction, select “Return to Alpha-E” to reload the Alpha-E model.",

        alpha_model_status:
            "System Standby",

        camera_controls_desktop:
            "Desktop: Left drag rotate ｜ Right drag pan ｜ Scroll zoom ｜ R reset",

        camera_controls_tablet:
            "Tablet: One-finger rotate ｜ Pinch zoom",

        reset_view_btn:
            "Reset View",

        /* Fusion */
        fusion_title:
            "p–¹¹B Fusion Reaction",

        fusion_locked_hint:
            "Complete the Alpha-E procedure and activate Beam On to unlock.",

        reaction_status:
            "Reaction Status",

        energy_released:
            "Energy Released",

        start_reaction:
            "Start Reaction",

        pause:
            "Pause",

        resume:
            "Resume",

        restart:
            "Restart",

        fusion_locked:
            "Fusion Reaction Locked",

        fusion_wait_beam:
            "Complete Beam On to begin the fusion reaction.",

        fusion_deuterium_hint:
            "A deuterium ion beam is established. The module below demonstrates the p–¹¹B fusion reaction; select Hydrogen and set up the gas again to continue.",

        fusion_complete:
            "Fusion Complete",

        total_energy:
            "Total Energy Released",

        reaction_products:
            "Reaction Products",

        fusion_result_desc:
            "After a proton fuses with boron-11, the reaction ultimately produces three alpha particles and releases energy.",

        replay:
            "Replay Reaction",

        return_alpha:
            "Return to Alpha-E",

        fusion_loading:
            "Loading Fusion Model...",

        fusion_model_ready:
            "Model Ready ✓",

        fusion_model_ready_hint:
            "The model is ready. Complete Beam On to begin the fusion reaction.",

        fusion_ready_hint:
            "The beam has been established. You can now proceed with the p–¹¹B fusion reaction demonstration.",

        fusion_loading_hint:
            "The beam has been established, but the Fusion model is still loading...",

        fusion_status_ready:
            "Ready",

        fusion_status_loading:
            "Loading Unity...",

        fusion_status_running:
            "Running",

        fusion_status_paused:
            "Paused",

        fusion_stage_approach:
            "Proton approaching B-11",

        fusion_stage_capture:
            "Proton captured by B-11",

        fusion_stage_c12_excited:
            "C-12* excited state",

        fusion_stage_c12_break:
            "C-12 → He-4 + Be-8",

        fusion_stage_be8_unstable:
            "Be-8 unstable",

        fusion_stage_be8_break:
            "Be-8 → He-4 + He-4",

        fusion_stage_complete:
            "Fusion Complete",

        reaction_complete_eyebrow:
            "REACTION COMPLETE",

        alpha_particles:
            "3 × α particles",

        fusion_status_locked:
            "Locked",

        /* Beam Transition */
        beam_transition_eyebrow:
            "REACTION CONDITIONS ESTABLISHED",

        beam_transition_title:
            "Ion Beam Established",

        beam_transition_desc:
            "The Alpha-E experimental conditions are complete, and a high-energy ion beam has been established.",

        beam_transition_next:
            "Proceeding to the p–¹¹B fusion reaction demonstration.",

        /* Alpha-E Alerts */
        alert_power_first:
            "Please turn on the system power first.",

        alert_rough_first:
            "Please start the rough pump first.",

        alert_setup_gas_first:
            "Please complete the gas setup first.",

        alert_hv_prerequisites:
            "High vacuum, gas setup, MFC gas flow, and cooling must be completed first.",

        alert_mw_prerequisites:
            "High vacuum, gas setup, MFC gas flow, cooling, and High Voltage must be completed first.",

        alert_turbo_first:
            "Please start the turbo pump first.",

        alert_beam_prerequisites:
            "Vacuum, gas supply, cooling, high voltage, and microwave steps must be completed before Beam On.",

        alert_hydrogen_required:
            "A deuterium ion beam has been established, but the next module demonstrates the p–¹¹B fusion reaction. Please select Hydrogen and set up the gas again before proceeding to the p–¹¹B reaction.",

        alert_vacuum_first:
            "Please establish the required high vacuum first.",

        /* Final UI */
        operation_process:
            "OPERATION PROCESS",

        flow_step:
            "Step",

        footer_title:
            "INTERACTIVE CLEAN ENERGY LEARNING SYSTEM © 2026",

        footer_desc:
            "This website was developed for educational and academic purposes.",

        page_title:
            "Alpha-E Interactive Learning System | INTERACTIVE CLEAN ENERGY LEARNING SYSTEM",

        alpha_panel_alt:
            "Alpha-E control panel",

        alpha_unity_title:
            "Alpha-E 3D Model",

        fusion_unity_title:
            "p–¹¹B Fusion Reaction Model",
    }
};

/* =========================================================
   A5 + B2：新增教學文字翻譯
========================================================= */

Object.assign(translations.zh, {

    learning_stage_label: "目前學習階段",

    action_current_label: "現在請做",

    action_next_label: "完成後",

    observation_label: "👀 現在應該觀察什麼？",

    return_challenge1: "返回 Challenge 01 作答",

    return_challenge2: "返回 Challenge 02 作答",

    fusion_guide_title:
        "核融合反應中，可以觀察什麼？",

    fusion_guide_intro:
        "這段動畫呈現質子與硼-11 原子核的反應。請注意反應前後的粒子變化，不需要記住所有中間反應的名稱。",

    fusion_phase_before: "反應前",

    fusion_phase_before_short: "粒子接近",

    fusion_phase_during: "反應中",

    fusion_phase_during_short: "原子核變化",

    fusion_phase_after: "反應後",

    fusion_phase_after_short: "觀察反應結果",

    fusion_live_label: "目前動畫解說",

    fusion_complete: "核融合反應模擬完成",

    total_energy: "反應釋放能量",

    alpha_particles: "3 個 α 粒子",

    fusion_equation_description:
        "質子 ＋ 硼-11 → 三個 α 粒子",

    fusion_energy_meaning:
        "這是此核反應的能量釋放值，不需要背誦或換算。",

    fusion_products_meaning:
        "每個 α 粒子都是一個氦-4 原子核。",

    fusion_result_desc:
        "質子與硼-11 發生核融合反應後，最終形成三個 α 粒子。反應前後的靜止質量差所對應的能量，主要由反應產物的動能帶走。",

    fusion_simulation_note:
        "本畫面為核融合反應的教學模擬，不代表實際裝置已達成淨能量增益或發電。",

    fusion_return_hint:
        "已完成反應觀察！如果你正在進行 Challenge 02，現在可以返回學習挑戰頁回答問題。"

});


Object.assign(translations.en, {

    learning_stage_label: "LEARNING STAGE",

    action_current_label: "DO NOW",

    action_next_label: "NEXT",

    observation_label: "What should you observe?",

    return_challenge1: "Return to Challenge 01",

    return_challenge2: "Return to Challenge 02",

    fusion_guide_title:
        "What should you observe during fusion?",

    fusion_guide_intro:
        "This animation demonstrates a proton reacting with boron-11. Observe the particles before and after the reaction. You do not need to memorize every intermediate stage.",

    fusion_phase_before: "Before",

    fusion_phase_before_short: "Particle approach",

    fusion_phase_during: "During",

    fusion_phase_during_short: "Nuclear changes",

    fusion_phase_after: "After",

    fusion_phase_after_short: "Reaction results",

    fusion_live_label: "REACTION EXPLANATION",

    fusion_complete: "Fusion Simulation Complete",

    total_energy: "Reaction Energy Released",

    alpha_particles: "3 alpha particles",

    fusion_equation_description:
        "Proton + boron-11 → three alpha particles",

    fusion_energy_meaning:
        "This is the energy released by this nuclear reaction. No calculation or memorization is required.",

    fusion_products_meaning:
        "Each alpha particle is a helium-4 nucleus.",

    fusion_result_desc:
        "The proton–boron-11 reaction ultimately produces three alpha particles. The energy corresponding to the rest-mass difference is carried mainly by the kinetic energy of the reaction products.",

    fusion_simulation_note:
        "This educational simulation does not demonstrate net energy gain or electricity generation by a real device.",

    fusion_return_hint:
        "You have completed the observation. If you are working on Challenge 02, return to the challenge page to answer the questions."

});

function t(key) {

    return (
        translations[currentLanguage]?.[key]
        ??
        translations.zh[key]
        ??
        key
    );
}

function getGasDisplayName(value) {

    switch (value) {

        case "Deuterium":
            return t("gas_deuterium");

        case "Hydrogen":
            return t("gas_hydrogen");

        default:
            return value;
    }
}

function setFusionStatus(key) {

    currentFusionStatusKey = key;

    const element =
        $("fusionStatus");

    if (element) {
        element.textContent =
            t(key);
    }
}


function setFusionSectionHint(key) {

    currentFusionSectionHintKey = key;

    const element =
        $("fusionSectionHint");

    if (element) {
        element.textContent =
            t(key);
    }
}


function refreshFusionLanguage() {

    /* Reaction Status */
    setFusionStatus(
        currentFusionStatusKey
    );


    /* Fusion 區塊右上提示 */
    setFusionSectionHint(
        currentFusionSectionHintKey
    );


    /* Beam On 前鎖定畫面的提示 */
    const lockHint =
        $("fusionLockHint");

    if (lockHint) {

        lockHint.textContent =
            t(
                getFusionLockHintKey()
            );
    }


    /* Fusion Unity Loading 顯示 */
    const loadingText =
        $("fusionLoadingText");

    if (loadingText) {

        loadingText.textContent =
            fusionUnityReady
                ? t("fusion_model_ready")
                : `${t("fusion_loading")} ${fusionLoadingPercent}%`;
    }
}

function applyLanguage() {

    document.documentElement.lang =
        currentLanguage === "zh"
            ? "zh-Hant"
            : "en";

    document.title =
        t("page_title");

    const panelImage =
        document.querySelector(
            '.schematic img[src="assets/alpha-e-panel.jpg"]'
        );

    if (panelImage) {
        panelImage.alt =
            t("alpha_panel_alt");
    }


    const alphaFrame =
        $("alphaUnity");

    if (alphaFrame) {
        alphaFrame.title =
            t("alpha_unity_title");
    }


    const fusionFrame =
        $("fusionUnity");

    if (fusionFrame) {
        fusionFrame.title =
            t("fusion_unity_title");
    }

    document
        .querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key =
                element.dataset.i18n;

            element.textContent =
                t(key);

        });


    const langButton =
        $("langToggle");

    if (langButton) {

        langButton.textContent =
            currentLanguage === "zh"
                ? "EN"
                : "中文";
    }


    /* 更新 JS 動態文字 */
    update();


    /* 如果目前有選設備，重新套用該語言的設備介紹 */
    if (s.selected) {
        select(s.selected);
    }


    /* 重新套用 Fusion 當前狀態語言 */
    refreshFusionLanguage();
    updateReactionLearning(
        currentReactionStage
    );
}

/*
 * Fusion WebGL 是否已完成初始化。
 */
let fusionUnityReady = false;
let fusionUnlocked = false;
let fusionCompleted = false;

/* 目前動畫階段 */
let currentReactionStage = "IDLE";
let lastFusionEnergyUpdate = 0;

/* 目前 Fusion 畫面所使用的翻譯狀態 */
let currentFusionStatusKey =
    "fusion_status_locked";

let currentFusionSectionHintKey =
    "fusion_locked_hint";

let fusionLoadingPercent = 0;

let beamTransitionTimer = null;
let beamTransitionUnlockTimer = null;

// Fusion Unity 是否已經開始載入
let fusionUnityLoaded = false;

/* =========================================================
   延遲載入 Fusion Unity
========================================================= */

function loadFusionUnity() {

    // 已經載入過就不要重複載入
    if (fusionUnityLoaded) {
        return;
    }

    const fusionFrame =
        $("fusionUnity");

    if (
        !fusionFrame ||
        !FUSION_WEBGL_URL
    ) {
        return;
    }

    fusionUnityLoaded = true;

    fusionFrame.src =
        FUSION_WEBGL_URL;

    fusionFrame.dataset.loaded =
        "true";

    console.log(
        "開始載入 Fusion Unity..."
    );
}

const s = {
    power: false,
    rough: false,
    turbo: false,
    vent: false,

    gas: false,
    gasType: null,
    gasSetting: null,

    mfc: false,
    cooler: false,
    hv: false,
    mw: false,
    beam: false,

    vacuum: 0,
    seconds: 0,
    selected: null
};

const info = {

    zh: {

        rough_pump: [

            "Rough Pump｜前級真空泵",

            "抽走腔體內大部分的空氣。",

            "先減少裝置內的氣體，為後續建立高真空環境做準備。"

        ],


        turbo_pump: [

            "Turbo Pump｜渦輪分子泵",

            "進一步降低腔體中的壓力。",

            "將更多氣體排出裝置，減少其他氣體對實驗的干擾。"

        ],


        gas_supply: [

            "Gas Supply｜氣體供應",

            "提供實驗所需要的氣體。",

            "本次核融合動畫使用氫作為粒子來源，也可以選擇氘進行延伸探索。"

        ],


        gas_mfc: [

            "MFC｜質量流量控制器",

            "控制進入裝置的氣體流量。",

            "透過流量控制，調節實驗所需的氣體供應。"

        ],


        cooler: [

            "Cooler｜冷卻系統",

            "避免設備在運轉時過熱。",

            "利用冷卻液循環帶走設備產生的熱量。"

        ],


        high_voltage: [

            "High Voltage｜高壓系統",

            "提供帶電粒子加速所需的電位差。",

            "帶電粒子受到電場作用後可以獲得較高的動能。"

        ],


        microwave: [

            "Microwave｜微波系統",

            "提供能量，使氣體形成電漿。",

            "電子可以脫離原子，形成含有自由電子與離子的電漿。"

        ],


        detector: [

            "Pressure & Detector｜壓力與偵測",

            "觀察腔體壓力與模擬訊號。",

            "利用數值及圖表呈現實驗狀態的變化。"

        ]

    },

    en: {

        rough_pump: [
            "Rough Pump",
            "Removes most of the air from the chamber.",
            "Prepares the chamber for high-vacuum pumping."
        ],

        turbo_pump: [
            "Turbo Pump",
            "Further reduces chamber pressure.",
            "Removes more gas to reduce interference with the experiment."
        ],

        gas_supply: [
            "Gas Supply",
            "Provides gas for the experiment.",
            "Hydrogen is used for this fusion demonstration. Deuterium is available for optional exploration."
        ],

        gas_mfc: [
            "MFC | Mass Flow Controller",
            "Controls the gas flow.",
            "Regulates the gas supplied to the experiment."
        ],

        cooler: [
            "Cooler",
            "Prevents equipment from overheating.",
            "Removes heat through coolant circulation."
        ],

        high_voltage: [
            "High Voltage",
            "Provides a potential difference for ion acceleration.",
            "Charged particles can gain kinetic energy in an electric field."
        ],

        microwave: [
            "Microwave",
            "Provides energy to form plasma.",
            "Electrons can separate from atoms, forming plasma with free electrons and ions."
        ],

        detector: [
            "Pressure & Detector",
            "Displays pressure and simulated signals.",
            "Shows changes in the experimental state using readings and charts."
        ]

    }
};

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/*
 * Alpha-E 教學模擬中的高真空完成條件。
 * 所有流程、互鎖與狀態顯示統一使用此判斷。
 */
function isVacuumReady() {

    return (
        s.rough &&
        s.turbo &&
        s.vacuum >= 90
    );
}

/*
 * 數值輸入防呆：
 * 1. 空白或無效值 → 回到預設值
 * 2. 小於 min → 修正為 min
 * 3. 大於 max → 修正為 max
 */
function sanitizeNumberInput(input) {

    if (!input) {
        return null;
    }


    const min =
        input.min !== ""
            ? Number(input.min)
            : -Infinity;

    const max =
        input.max !== ""
            ? Number(input.max)
            : Infinity;


    let value =
        input.valueAsNumber;


    /*
     * type="number" 空白時，
     * valueAsNumber 會是 NaN。
     */
    if (!Number.isFinite(value)) {

        value =
            Number(input.defaultValue);

    }


    if (!Number.isFinite(value)) {
        value = 0;
    }


    value =
        clamp(
            value,
            min,
            max
        );


    input.value =
        value;


    return value;
}

/* 教學導引順序：每完成一步，下一個設備才亮起 */
const guideOrder = [
    "rough_pump",
    "turbo_pump",
    "gas_supply",
    "gas_mfc",
    "cooler",
    "high_voltage",
    "microwave",
    "beam"
];

function guideStatus() {

    return {

        rough_pump:
            s.rough,

        /*
         * Turbo 啟動後仍需等待高真空建立完成，
         * Vacuum >= 90 才視為 Vacuum 階段完成。
         */
        turbo_pump:
            isVacuumReady(),

        gas_supply:
            s.gas,

        gas_mfc:
            s.mfc,

        cooler:
            s.cooler,

        high_voltage:
            s.hv,

        microwave:
            s.mw,

        beam:
            s.beam
    };
}

function guideElement(id){
  if(id==="beam") return $("beamOn");
  return document.querySelector(`[data-device="${id}"]`);
}

function updateGuide(){
  const panel=document.querySelector(".sim-panel");
  if(!panel)return;

  panel.classList.toggle("power-off",!s.power);
  panel.classList.toggle("power-on",s.power);
  panel.classList.add("guided");

  document.querySelectorAll(".device,.steps button,.beam button").forEach(el=>{
    el.classList.remove("is-available","is-complete");
    el.dataset.locked="true";
  });

  if(!s.power)return;

    const status =
        guideStatus();

    /*
     * 只將「依順序連續完成」的設備標成 complete。
     * 避免前置步驟重設後，後段設備仍單獨顯示完成。
     */
    let next = null;

    for (const id of guideOrder) {

        const el =
            guideElement(id);

        if (!next && status[id]) {

            if (el) {

                el.classList.add(
                    "is-complete"
                );

                el.dataset.locked =
                    "false";
            }

        } else {

            if (!next) {
                next = id;
            }
        }
    }

  if(next){
    const el=guideElement(next);
    if(el){
      el.classList.add("is-available");
      el.dataset.locked="false";
    }
  }

    /*
     * 已經實際啟動的設備，
    * 即使前置流程失效，
   * Off 按鈕仍必須保持可操作。
   */
    const activeDevices = {

        rough:
            s.rough,

        turbo:
            s.turbo,

        mfc:
            s.mfc,

        cooler:
            s.cooler,

        hv:
            s.hv,

        mw:
            s.mw
    };


    document
        .querySelectorAll(
            '[data-cmd$=":off"]'
        )
        .forEach(btn => {

            const command =
                btn.dataset.cmd;

            if (!command) {
                return;
            }


            const [device] =
                command.split(":");

            const isActive =
                activeDevices[device] === true;


            if (isActive) {

                btn.dataset.locked =
                    "false";

                btn.style.pointerEvents =
                    "auto";

            }
            else {

                /*
                 * 清除上一輪可能留下的
                 * pointer-events: auto。
                 */
                btn.style.pointerEvents =
                    "";
            }
        });


    /*
     * Beam Off 永遠允許操作，
     * 避免 Beam 狀態異常時無法停止。
     */
    $("beamOff").dataset.locked =
        "false";
}

/* =========================================================
   Alpha-E 文字操作導引
========================================================= */
/* =========================================================
   Alpha-E：目前操作、下一步及觀察重點
========================================================= */

function updateAlphaActionGuide() {

    const current = $("alphaCurrentAction");
    const next = $("alphaNextAction");
    const stage = $("alphaLearningStage");
    const observation = $("alphaObservationText");
    const returnBtn = $("vacuumReturnChallenge");

    if (!current || !next) {
        return;
    }


    const zh =
        currentLanguage !== "en";


    /* 更新目前的三個主要學習階段 */

    let learningStage;

    if (!s.power || !isVacuumReady()) {

        learningStage = zh
            ? "01｜準備實驗環境"
            : "01 | Prepare the environment";

    } else if (!s.beam ||
        s.gasType !== "Hydrogen") {

        learningStage = zh
            ? "02｜提高粒子能量"
            : "02 | Increase particle energy";

    } else {

        learningStage = zh
            ? "03｜觀察核融合反應"
            : "03 | Observe fusion";

    }


    if (stage) {
        stage.textContent = learningStage;
    }


    /* 真空就緒後，提供 Challenge 01 返回入口 */

    if (returnBtn) {

        returnBtn.hidden = !(
            s.power &&
            isVacuumReady() &&
            !s.gas
        );

    }


    let currentText = "";
    let nextText = "";
    let observationText = "";


    /* STEP 1：Power */

    if (!s.power) {

        currentText = zh
            ? "按下 Power On（電源開啟）。"
            : "Press Power On.";

        nextText = zh
            ? "啟動 Rough Pump（前級真空泵）。"
            : "Start the Rough Pump.";

        observationText = zh
            ? "觀察開啟電源後，哪一個設備開始亮起。"
            : "Observe which device becomes highlighted.";


        /* STEP 2-1：Rough Pump */

    } else if (!s.rough) {

        currentText = zh
            ? "找到 Rough Pump（前級真空泵），按下 On（開啟）。"
            : "Find the Rough Pump and press On.";

        nextText = zh
            ? "啟動 Turbo Pump（渦輪分子泵）。"
            : "Start the Turbo Pump.";

        observationText = zh
            ? "注意面板中的 Pressure（壓力）數值。"
            : "Observe the Pressure reading.";


        /* STEP 2-2：Turbo Pump */

    } else if (!s.turbo) {

        currentText = zh
            ? "找到 Turbo Pump（渦輪分子泵），按下 On（開啟）。"
            : "Find the Turbo Pump and press On.";

        nextText = zh
            ? "等待真空系統就緒。"
            : "Wait until the vacuum is ready.";

        observationText = zh
            ? "觀察啟動真空泵後，壓力數值如何改變。"
            : "Observe how the pressure reading changes.";


        /* STEP 2-3：等待真空 */

    } else if (!isVacuumReady()) {

        currentText = zh
            ? "等待真空系統顯示「真空已就緒」。"
            : "Wait for the Vacuum Ready status.";

        nextText = zh
            ? "Challenge 01 可在真空就緒後返回作答。"
            : "Return to Challenge 01 when the vacuum is ready.";

        observationText = zh
            ? "注意 Pressure（壓力）與真空進度條的變化，不需要記錄精確數值。"
            : "Observe the pressure and vacuum progress. Exact values are not required.";


        /* STEP 3-1：Gas Supply */

    } else if (!s.gas) {

        currentText = zh
            ? "若正在進行 Challenge 02，請選擇氫（Hydrogen），再按下設定氣體。"
            : "For Challenge 02, select Hydrogen and press Set Up Gas.";

        nextText = zh
            ? "開啟 MFC（質量流量控制器）。"
            : "Turn on the MFC.";

        observationText = zh
            ? "真空環境已建立。如果正在進行 Challenge 01，可以先返回挑戰頁。"
            : "The vacuum is ready. You may now return to Challenge 01.";


        /* STEP 3-2：MFC */

    } else if (!s.mfc) {

        currentText = zh
            ? "找到 MFC，按下 On（開啟）。"
            : "Find the MFC and press On.";

        nextText = zh
            ? "啟動 Cooler（冷卻系統）。"
            : "Start the Cooler.";

        observationText = zh
            ? "氣體供應系統會提供後續實驗需要的粒子來源。"
            : "The gas supply provides particles for the experiment.";


        /* STEP 4：Cooling */

    } else if (!s.cooler) {

        currentText = zh
            ? "找到 Cooler（冷卻系統），按下 On（開啟）。"
            : "Find the Cooler and press On.";

        nextText = zh
            ? "啟動 High Voltage（高壓系統）。"
            : "Start the High Voltage system.";

        observationText = zh
            ? "冷卻系統的用途是帶走設備運轉時產生的熱量。"
            : "The cooling system removes heat from the equipment.";


        /* STEP 5：High Voltage */

    } else if (!s.hv) {

        currentText = zh
            ? "找到 High Voltage（高壓系統），按下 On（開啟）。"
            : "Find High Voltage and press On.";

        nextText = zh
            ? "啟動 Microwave（微波系統）。"
            : "Start the Microwave system.";

        observationText = zh
            ? "高壓系統提供帶電粒子加速所需的電位差。"
            : "The high-voltage system provides a potential difference for ion acceleration.";


        /* STEP 6：Plasma */

    } else if (!s.mw) {

        currentText = zh
            ? "找到 Microwave（微波系統），按下 On（開啟）。"
            : "Find Microwave and press On.";

        nextText = zh
            ? "按下 Beam On（粒子束開啟）。"
            : "Press Beam On.";

        observationText = zh
            ? "觀察操作面板及 3D 模型中的電漿變化。"
            : "Observe plasma formation in the panel and 3D model.";


        /* STEP 7：Beam */

    } else if (!s.beam) {

        currentText = zh
            ? "按下 Beam On（粒子束開啟）。"
            : "Press Beam On.";

        nextText = zh
            ? "進入下方的核融合反應模擬。"
            : "Proceed to the fusion demonstration.";

        observationText = zh
            ? "觀察粒子束建立後，系統如何進入下一個學習階段。"
            : "Observe the transition after the ion beam is established.";


        /* Deuterium 特殊情況 */

    } else if (s.gasType !== "Hydrogen") {

        currentText = zh
            ? "本次核融合動畫需要使用氫，請選擇 Hydrogen 並重新設定氣體。"
            : "Select Hydrogen and set up the gas again for this fusion demonstration.";

        nextText = zh
            ? "依照操作提示重新建立粒子束。"
            : "Follow the guidance to establish the ion beam again.";

        observationText = zh
            ? "不同種類的原子核可能對應不同的核融合反應。"
            : "Different nuclei may participate in different fusion reactions.";


        /* Fusion 模型尚未就緒 */

    } else if (!fusionUnlocked ||
        !fusionUnityReady) {

        currentText = zh
            ? "等待下方核融合動畫就緒。"
            : "Wait until the fusion animation is ready.";

        nextText = zh
            ? "按下 Start Reaction（開始反應）。"
            : "Press Start Reaction.";

        observationText = zh
            ? "模型載入完成後即可開始觀察反應。"
            : "Observe the reaction once the model is ready.";


        /* STEP 8：尚未完成反應 */

    } else if (!fusionCompleted) {

        currentText = zh
            ? "前往下方核融合區域，依反應狀態使用開始、暫停或繼續按鈕。"
            : "Use Start, Pause, or Resume in the fusion section below.";

        nextText = zh
            ? "觀察反應前後的粒子變化及能量資訊。"
            : "Observe the particles and energy information.";

        observationText = zh
            ? "不需要記住反應中每一種原子核的名稱，注意最後的反應結果即可。"
            : "Focus on the reaction results rather than memorizing intermediate nuclei.";


        /* 全部完成 */

    } else {

        currentText = zh
            ? "核融合反應模擬已完成 ✓"
            : "Fusion simulation complete.";

        nextText = zh
            ? "返回 Challenge 02 作答，或重新觀看反應。"
            : "Return to Challenge 02 or replay the reaction.";

        observationText = zh
            ? "請回想反應前後的粒子變化，以及核反應與能量釋放的關係。"
            : "Recall the changes in particles and the release of energy.";

    }


    current.textContent = currentText;

    next.textContent = nextText;


    if (observation) {
        observation.textContent =
            observationText;
    }

}

/* =========================================================
   目前應操作的按鈕及觀察區域高亮
========================================================= */

function updateLearningHighlights() {

    document
        .querySelectorAll(".learning-target")
        .forEach(el => {

            el.classList.remove(
                "learning-target"
            );

        });


    const detector =
        document.querySelector(
            '.device[data-device="detector"]'
        );

    if (detector) {

        detector.classList.toggle(
            "learning-observe-target",
            s.power &&
            s.rough &&
            !s.gas
        );

    }


    let selector = "";


    if (!s.power) {

        selector = "#powerOn";

    } else if (!s.rough) {

        selector =
            '[data-cmd="rough:on"]';

    } else if (!s.turbo) {

        selector =
            '[data-cmd="turbo:on"]';

    } else if (!isVacuumReady()) {

        selector = "";

    } else if (!s.gas) {

        selector = "#setupGas";

    } else if (!s.mfc) {

        selector =
            '[data-cmd="mfc:on"]';

    } else if (!s.cooler) {

        selector =
            '[data-cmd="cooler:on"]';

    } else if (!s.hv) {

        selector =
            '[data-cmd="hv:on"]';

    } else if (!s.mw) {

        selector =
            '[data-cmd="mw:on"]';

    } else if (!s.beam) {

        selector = "#beamOn";

    } else if (s.gasType !== "Hydrogen") {

        selector = "#gasType";

    }


    if (selector) {

        const target =
            document.querySelector(
                selector
            );

        if (target && !target.disabled) {

            target.classList.add(
                "learning-target"
            );

        }

    }

}

/* =========================================================
   Alpha-E 教學流程進度列
========================================================= */

function updateFlowProgress() {

    /*
 * 各階段的「實際狀態」。
 *
 * 下面會再依照流程順序判斷，
 * 只有前面的步驟都完成後，
 * 後面的步驟才會顯示 Complete。
 */
    const flow = [
        {
            id: "power",
            stateComplete:
                s.power
        },

        {
            id: "vacuum",
            stateComplete:
                isVacuumReady()
        },

        {
            id: "gas",
            stateComplete:
                s.gas &&
                s.mfc
        },

        {
            id: "cooling",
            stateComplete:
                s.cooler
        },

        {
            id: "high_voltage",
            stateComplete:
                s.hv
        },

        {
            id: "plasma",
            stateComplete:
                s.mw
        },

        {
            id: "beam",
            stateComplete:
                s.beam
        },

        {
            id: "fusion",
            stateComplete:
                fusionCompleted
        }
    ];


    /*
     * 流程必須依序完成。
     *
     * 即使某個後段設備仍然保持 On，
     * 只要前置步驟失效，
     * 後面的流程就不再顯示 Complete。
     */
    let previousComplete = true;

    flow.forEach(step => {

        step.complete =
            previousComplete &&
            step.stateComplete;

        previousComplete =
            step.complete;
    });

    /* 找出第一個尚未完成的步驟 */
    let currentIndex =
        flow.findIndex(step => !step.complete);

    /* 全部完成 */
    if (currentIndex === -1) {
        currentIndex = flow.length - 1;
    }

    flow.forEach((step, index) => {

        const element =
            document.querySelector(
                `[data-flow-step="${step.id}"]`
            );

        if (!element) return;

        element.classList.remove(
            "current",
            "complete"
        );


        if (step.complete) {

            element.classList.add(
                "complete"
            );

        }
        else if (index === currentIndex) {

            element.classList.add(
                "current"
            );
        }
    });


    /* 更新連接線 */
    const lines =
        document.querySelectorAll(
            ".alpha-flow-steps .flow-line"
        );

    lines.forEach((line, index) => {

        line.classList.toggle(
            "complete",
            flow[index]?.complete === true
        );

    });


    /* Step X / 8 */
    const progressText =
        $("flowProgressText");

    if (progressText) {

        progressText.textContent =
            `${t("flow_step")} ${currentIndex + 1} / ${flow.length}`;
    }
}

function toggleMenu() {
    $("nav-menu").classList.toggle("open")
}

function led(name, on) {

    $(name + "Led")
        .classList.toggle(
            "on",
            on
        );

    $(name + "Label").textContent =
        on
            ? t("status_on_short")
            : t("status_off_short");

    $(name + "Label")
        .classList.toggle(
            "on",
            on
        );
}

function select(id) {
    s.selected = id;

    document
        .querySelectorAll("[data-device]")
        .forEach((element) => {
            element.style.outline =
                element.dataset.device === id
                    ? "3px solid #63daf4"
                    : "";
        });

    const deviceInfo =
        info[currentLanguage]?.[id];

    if (!deviceInfo) {
        return;
    }

    $("infoTitle").textContent =
        deviceInfo[0];

    $("infoFunction").textContent =
        deviceInfo[1];

    $("infoPrinciple").textContent =
        deviceInfo[2];

    live();

    send(
        "SelectEquipment",
        id
    );
}

document.querySelectorAll("[data-device]").forEach
    (
        x => x.addEventListener
            (
                "click", e => {
                    if (!["BUTTON", "INPUT", "SELECT"].includes(e.target.tagName))
                        select(x.dataset.device)
            }
        )
    );
function powered() {

    if (!s.power) {

        alert(
            t("alert_power_first")
        );

        return false;
    }

    return true;
}

/*
 * 高真空條件失效時，
 * 立即停止依賴高真空的後段系統。
 *
 * Gas 設定與 Cooler 保留。
 */
function shutdownVacuumDependentSystems() {

    if (s.beam) {

        s.beam = false;

        send(
            "Beam",
            "beam",
            "off"
        );
    }


    if (s.mw) {

        s.mw = false;

        send(
            "OperateEquipment",
            "microwave",
            "off"
        );
    }


    if (s.hv) {

        s.hv = false;

        send(
            "OperateEquipment",
            "high_voltage",
            "off"
        );
    }


    if (s.mfc) {

        s.mfc = false;

        send(
            "OperateEquipment",
            "gas_mfc",
            "off"
        );
    }


    lockFusionSection();
}

/*
 * 控制整台 Alpha-E 的 Power On / Off，
 * 並將電源指令傳送給 Unity WebGL。
 */
function master(on) {
    s.power = on;

    $("powerOff").classList.toggle("active", !on);
    $("powerOn").classList.toggle("active", on);

    if (!on) {

        /*
 * Power Off 前，
 * 明確通知 Unity 關閉所有已啟動設備。
 */
        if (s.beam) {
            send(
                "Beam",
                "beam",
                "off"
            );
        }

        if (s.mw) {
            send(
                "OperateEquipment",
                "microwave",
                "off"
            );
        }

        if (s.hv) {
            send(
                "OperateEquipment",
                "high_voltage",
                "off"
            );
        }

        if (s.cooler) {
            send(
                "OperateEquipment",
                "cooler",
                "off"
            );
        }

        if (s.mfc) {
            send(
                "OperateEquipment",
                "gas_mfc",
                "off"
            );
        }

        if (s.turbo) {
            send(
                "OperateEquipment",
                "turbo_pump",
                "off"
            );
        }

        if (s.rough) {
            send(
                "OperateEquipment",
                "rough_pump",
                "off"
            );
        }

        s.rough = false;
        s.turbo = false;
        s.vent = false;

        /* Power Off 時完全重設真空進度 */
        s.vacuum = 0;
        s.seconds = 0;

        $("turboSpeed").textContent = "0";
        $("turboTemp").textContent = "24";
        $("turboCurrent").textContent = "0.00";

        $("coolerFlow").textContent = "0.0";
        $("coolerTemp").textContent = "24.0";

        s.gas = false;
        s.gasType = null;
        s.gasSetting = null;

        s.mfc = false;
        s.cooler = false;
        s.hv = false;
        s.mw = false;
        s.beam = false;

        lockFusionSection();
    }

    update();

    send(
        "SetPower",
        "system",
        on ? "on" : "off"
    );
}
$("powerOn").onclick = () => master(true);
$("powerOff").onclick = () => master(false);

$("resetAlphaViewBtn").onclick = () => {

    send(
        "ResetView",
        "camera",
        "reset"
    );
};

document.querySelectorAll("[data-cmd]").forEach(b => b.onclick = () => {
    const [d, a] =
        b.dataset.cmd.split(":");

    if (!s.power) {
        return;
    }

    if (d === "rough") {

        s.rough =
            a === "on";


        if (a === "off") {

            if (s.turbo) {

                s.turbo = false;

                send(
                    "OperateEquipment",
                    "turbo_pump",
                    "off"
                );
            }


            s.vent = false;

            /*
             * Rough Pump 關閉後，
             * 高真空條件立即失效。
             */
            shutdownVacuumDependentSystems();
        }
    }

    if (d === "turbo") {

        if (
            a === "on" &&
            !s.rough
        ) {

            return alert(
                t("alert_rough_first")
            );
        }

        if (a === "vent") {

            /*
             * Vent 開始前，
             * 先停止所有依賴高真空的後段系統。
             */
            shutdownVacuumDependentSystems();


            /*
             * 洩氣代表本次供氣條件結束，
             * 清除 Gas 設定。
             */
            s.gas = false;
            s.gasType = null;
            s.gasSetting = null;


            /*
             * Vent 時停止 Rough Pump。
             */
            if (s.rough) {

                s.rough = false;

                send(
                    "OperateEquipment",
                    "rough_pump",
                    "off"
                );
            }


            /*
             * Turbo Pump 停止，
             * 並進入 Vent 狀態。
             */
            s.turbo = false;
            s.vent = true;
        }

        else {

            s.turbo =
                a === "on";

            s.vent = false;


            if (a === "off") {

                /*
                 * Turbo Pump 關閉後，
                 * 高真空條件立即失效。
                 */
                shutdownVacuumDependentSystems();
            }
        }
    }

    if (d === "mfc") {

        /*
         * MFC On 前，
         * 必須先完成 Gas Setup。
         */
        if (
            a === "on" &&
            !s.gas
        ) {

            return alert(
                t("alert_setup_gas_first")
            );
        }


        /*
         * MFC On 前，
         * 高真空也必須仍然成立。
         */
        if (
            a === "on" &&
            !isVacuumReady()
        ) {

            return alert(
                t("alert_vacuum_first")
            );
        }


        s.mfc =
            a === "on";

        if (a === "off") {

            /*
             * MFC 關閉後，
             * High Voltage 的供氣前置條件失效。
             */
            if (s.hv) {

                s.hv = false;

                send(
                    "OperateEquipment",
                    "high_voltage",
                    "off"
                );
            }


            if (s.mw) {

                s.mw = false;

                send(
                    "OperateEquipment",
                    "microwave",
                    "off"
                );
            }


            if (s.beam) {

                s.beam = false;

                send(
                    "Beam",
                    "beam",
                    "off"
                );
            }


            lockFusionSection();
        }
    }

    if (d === "cooler") {

        s.cooler =
            a === "on";

        if (a === "off") {
            if (s.hv) {
                s.hv = false;
                send(
                    "OperateEquipment",
                    "high_voltage",
                    "off"
                );
            }

            if (s.mw) {
                s.mw = false;
                send(
                    "OperateEquipment",
                    "microwave",
                    "off"
                );
            }

            if (s.beam) {
                s.beam = false;
                send(
                    "Beam",
                    "beam",
                    "off"
                );
            }
            lockFusionSection();
        }
    }

    if (d === "hv") {

        if (
            a === "on" &&
            !(
                isVacuumReady() &&
                s.gas &&
                s.mfc &&
                s.cooler
            )
        ) {

            return alert(
                t("alert_hv_prerequisites")
            );
        }

        s.hv =
            a === "on";


        if (a === "off") {
            if (s.mw) {

                s.mw = false;

                send(
                    "OperateEquipment",
                    "microwave",
                    "off"
                );
            }
            if (s.beam) {

                s.beam = false;

                send(
                    "Beam",
                    "beam",
                    "off"
                );
            }
            lockFusionSection();
        }
    }

    if (d === "mw") {

        if (
            a === "on" &&
            !(
                isVacuumReady() &&
                s.gas &&
                s.mfc &&
                s.cooler &&
                s.hv
            )
        ) {

            return alert(
                t("alert_mw_prerequisites")
            );
        }

        s.mw =
            a === "on";

        if (a === "off") {

            if (s.beam) {

                s.beam = false;

                send(
                    "Beam",
                    "beam",
                    "off"
                );
            }

            lockFusionSection();
        }

        /*
         * Microwave On / Plasma 形成後，
         * 才開始背景載入 Fusion Unity。
         */
        if (
            a === "on" &&
            s.mw
        ) {
            loadFusionUnity();
        }
    }
    const map = {
        rough: "rough_pump",
        turbo: "turbo_pump",
        mfc: "gas_mfc",
        cooler: "cooler",
        hv: "high_voltage",
        mw: "microwave"
    };
    select(map[d]); update(); send("OperateEquipment", map[d], a)
});
/*
 * 設定氣體供應。
 * 必須先完成 Power、Rough Pump 與 Turbo Pump。
 */
$("setupGas").onclick = () => {
    if (!powered()) {
        return;
    }

    if (!s.rough) {
        alert(
            t("alert_rough_first")
        );
        return;
    }

    if (!s.turbo) {
        alert(
            t("alert_turbo_first")
        );
        return;
    }

    if (!isVacuumReady()) {

        alert(
            t("alert_vacuum_first")
        );

        return;
    }

    const selectedGas =
        $("gasType").value;

    /*
     * 重新設定 Gas 前，
     * 先停止依賴原本供氣條件的後段設備。
     */
    if (s.beam) {

        s.beam = false;

        send(
            "Beam",
            "beam",
            "off"
        );
    }

    if (s.mw) {

        s.mw = false;

        send(
            "OperateEquipment",
            "microwave",
            "off"
        );
    }

    if (s.hv) {

        s.hv = false;

        send(
            "OperateEquipment",
            "high_voltage",
            "off"
        );
    }

    if (s.mfc) {

        s.mfc = false;

        send(
            "OperateEquipment",
            "gas_mfc",
            "off"
        );
    }

    /*
     * 重新設定 Gas 代表重新建立反應條件，
     * 因此 Fusion 一律先回到鎖定狀態。
     */
    lockFusionSection();

    const gasSetting =
        sanitizeNumberInput(
            $("gasPressure")
        );


    s.gas = true;

    s.gasType =
        selectedGas;

    s.gasSetting =
        gasSetting;

    select("gas_supply");
    update();

    send(
        "SetupGas",
        "gas_supply",
        selectedGas
    );
};

/*
 * 面板設定值變更時，
 * 立即更新下方 Current Status。
 */
[
    "gasPressure",
    "mfcFlow",
    "hvVoltage",
    "hvCurrent",
    "mwDuty",
    "mwPulse",
    "mwFreq",
    "mwAtt"
].forEach(id => {

    const input =
        $(id);

    if (!input) {
        return;
    }


    /*
     * 輸入過程中：
     * 即時更新 Current Status。
     */
    input.addEventListener(
        "input",
        () => {
            live();
        }
    );


    /*
     * 輸入完成後：
     * 將數值限制在 HTML 設定的 min / max 範圍。
     */
    input.addEventListener(
        "change",
        () => {

            sanitizeNumberInput(
                input
            );

            live();
        }
    );
});

/* =========================================================
   測試用：快速完成真空
========================================================= */

$("vacuumTestSkip").onclick = () => {

    if (!s.power) {
        return;
    }

    s.rough = true;
    s.turbo = true;
    s.vent = false;

    s.vacuum = 100;
    s.seconds = 60;


    send(
        "OperateEquipment",
        "rough_pump",
        "on"
    );

    send(
        "OperateEquipment",
        "turbo_pump",
        "on"
    );


    update();
};

/*
 * 判斷目前是否仍符合
 * p–¹¹B Fusion 解鎖條件。
 */
function canUnlockFusion() {

    return (
        s.power &&
        s.beam &&
        s.hv &&
        s.mw &&
        s.mfc &&
        s.cooler &&
        isVacuumReady() &&
        s.gas &&
        s.gasType === "Hydrogen"
    );
}
function getFusionLockHintKey() {

    if (
        s.beam &&
        s.gasType === "Deuterium"
    ) {
        return "fusion_deuterium_hint";
    }


    return fusionUnityReady
        ? "fusion_model_ready_hint"
        : "fusion_wait_beam";
}

/*
 * Beam 建立完成後的教學過場。
 *
 * 顯示 Beam Established 提示，
 * 再解鎖並捲動到 Fusion 區域。
 */
function showBeamTransition() {

    const transition =
        $("beamTransition");


    /* 找不到過場元素時，
       直接進入 Fusion，避免流程卡住 */
    if (!transition) {

        if (canUnlockFusion()) {
            unlockFusionSection();
        }

        return;
    }

    transition.classList.add(
        "active"
    );

    transition.setAttribute(
        "aria-hidden",
        "false"
    );

    /*
     * 顯示約 1.5 秒
     */
    beamTransitionTimer =
        setTimeout(() => {

        transition.classList.remove(
            "active"
        );

        transition.setAttribute(
            "aria-hidden",
            "true"
        );

        /*
         * 等淡出開始後再進 Fusion，
         * 畫面會比較自然。
         */
            beamTransitionUnlockTimer =
                setTimeout(() => {

            /*
             * 過場期間操作條件可能已改變，
             * 因此真正解鎖前再確認一次。
             */
            if (!canUnlockFusion()) {
                return;
            }

            unlockFusionSection();

        }, 250);

    }, 1500);
}

/* =========================================================
   恢復 Alpha-E Unity 狀態
========================================================= */

function restoreAlphaUnityState() {

    console.log(
        "開始恢復 Alpha-E Unity 狀態..."
    );


    /* Power */
    if (s.power) {

        send(
            "SetPower",
            "system",
            "on"
        );
    }


    /* Rough Pump */
    if (s.rough) {

        send(
            "OperateEquipment",
            "rough_pump",
            "on"
        );
    }


    /* Turbo Pump */
    if (s.turbo) {

        send(
            "OperateEquipment",
            "turbo_pump",
            "on"
        );
    }

    /* Gas Supply */
    if (s.gas && s.gasType) {

        send(
            "SetupGas",
            "gas_supply",
            s.gasType
        );
    }

    /* MFC */
    if (s.mfc) {

        send(
            "OperateEquipment",
            "gas_mfc",
            "on"
        );
    }


    /* Cooler */
    if (s.cooler) {

        send(
            "OperateEquipment",
            "cooler",
            "on"
        );
    }


    /* High Voltage */
    if (s.hv) {

        send(
            "OperateEquipment",
            "high_voltage",
            "on"
        );
    }


    /* Microwave */
    if (s.mw) {

        send(
            "OperateEquipment",
            "microwave",
            "on"
        );
    }


    /* Beam */
    if (s.beam) {

        send(
            "Beam",
            "beam",
            "on"
        );
    }


    console.log(
        "Alpha-E Unity 狀態恢復完成 ✓"
    );
}

/* =========================================================
   Alpha-E Unity Message
========================================================= */

window.addEventListener(
    "message",
    function (event) {

        const message =
            event.data;

        const alphaFrame =
            $("alphaUnity");


        /*
         * 只接受目前 Alpha-E iframe
         * 傳回的訊息。
         */
        if (
            !alphaFrame ||
            event.source !== alphaFrame.contentWindow
        ) {
            return;
        }


        if (
            !message ||
            message.source !== "alpha-unity"
        ) {
            return;
        }


        /*
         * Alpha-E Unity 已完成初始化。
         */
        if (
            message.type === "AlphaReady"
        ) {

            console.log(
                "Alpha-E Unity Ready ✓"
            );

            restoreAlphaUnityState();

            return;
        }
    }
);

/* =========================================================
   A5：核融合動畫同步教學解說
========================================================= */

const reactionLearningText = {

    zh: {

        IDLE: [

            "準備觀察核融合反應",

            "本次動畫呈現質子與硼-11 原子核的反應。",

            "請注意反應前的粒子，以及反應開始後的變化。"

        ],

        APPROACH: [

            "質子正在接近硼-11",

            "具有較高動能的質子朝向硼-11 原子核運動。",

            "觀察質子與硼-11 之間的距離如何改變。"

        ],

        CAPTURE: [

            "原子核開始發生核反應",

            "質子與硼-11 發生核反應，形成新的中間狀態。",

            "注意原子核的結構開始產生變化。"

        ],

        C12_EXCITED: [

            "形成不穩定的中間狀態",

            "反應過程中形成具有較高能量的碳-12 激發態。",

            "不需要記住名稱，注意接下來原子核如何改變。"

        ],

        C12_BREAK: [

            "原子核正在產生新的反應產物",

            "中間狀態進一步改變，形成氦-4 與鈹-8。",

            "觀察原本聚集的粒子如何重新組合。"

        ],

        BE8_UNSTABLE: [

            "反應仍在繼續",

            "形成的鈹-8 不穩定，接下來還會發生變化。",

            "注意畫面中的反應產物數量。"

        ],

        BE8_BREAK: [

            "形成更多反應產物",

            "鈹-8 進一步分裂，形成兩個氦-4 原子核。",

            "觀察新形成的粒子，以及能量資訊的變化。"

        ],

        FINISHED: [

            "核融合反應模擬完成",

            "這個反應最終形成三個 α 粒子，並釋放能量。",

            "請比較反應前後的粒子種類，並閱讀下方的反應結果。"

        ]

    },


    en: {

        IDLE: [
            "Get ready to observe fusion",
            "This animation demonstrates a proton reacting with boron-11.",
            "Observe the particles before and after the reaction."
        ],

        APPROACH: [
            "The proton approaches boron-11",
            "A proton with relatively high kinetic energy moves toward the boron-11 nucleus.",
            "Observe the changing distance between the particles."
        ],

        CAPTURE: [
            "The nuclear reaction begins",
            "The proton and boron-11 form an intermediate nuclear state.",
            "Observe the changes in the nuclear structure."
        ],

        C12_EXCITED: [
            "An unstable intermediate state forms",
            "The reaction forms an excited carbon-12 nucleus.",
            "Focus on the nuclear changes rather than memorizing the name."
        ],

        C12_BREAK: [
            "New reaction products are forming",
            "The intermediate state changes into helium-4 and beryllium-8.",
            "Observe how the particles rearrange."
        ],

        BE8_UNSTABLE: [
            "The reaction continues",
            "Beryllium-8 is unstable and undergoes further changes.",
            "Observe the number of reaction products."
        ],

        BE8_BREAK: [
            "More reaction products form",
            "Beryllium-8 breaks into two helium-4 nuclei.",
            "Observe the new particles and energy information."
        ],

        FINISHED: [
            "Fusion simulation complete",
            "The reaction ultimately forms three alpha particles and releases energy.",
            "Compare the particles before and after the reaction."
        ]

    }

};


/* 更新動畫解說及三階段進度 */

function updateReactionLearning(
    stage = currentReactionStage
) {

    const language =
        currentLanguage === "en"
            ? "en"
            : "zh";


    const validStage =
        Object.prototype.hasOwnProperty.call(
            reactionLearningText[language],
            stage
        )
            ? stage
            : "IDLE";


    currentReactionStage =
        validStage;


    const content =
        reactionLearningText[language]
        [validStage];


    const title =
        $("fusionLiveTitle");

    const description =
        $("fusionLiveDescription");

    const observation =
        $("fusionLiveObservation");


    if (title) {
        title.textContent = content[0];
    }

    if (description) {
        description.textContent = content[1];
    }

    if (observation) {
        observation.textContent = content[2];
    }


    let phase = "before";


    if (validStage === "FINISHED") {

        phase = "after";

    } else if (
        validStage !== "IDLE" &&
        validStage !== "APPROACH"
    ) {

        phase = "during";

    }


    const phases = [

        "before",
        "during",
        "after"

    ];


    const currentIndex =
        phases.indexOf(phase);


    document
        .querySelectorAll(
            "[data-reaction-phase]"
        )
        .forEach(element => {

            const index =
                phases.indexOf(
                    element.dataset.reactionPhase
                );

            element.classList.toggle(
                "current",
                index === currentIndex
            );

            element.classList.toggle(
                "complete",
                index < currentIndex ||
                validStage === "FINISHED"
            );

        });

}

/* =========================================================
   Fusion Section
========================================================= */
/*
 * Beam On 完成後解鎖 Fusion 區域。
 *
 * Fusion Unity 會在 Microwave On 階段開始背景載入，
 * 因此這裡不再重新設定 iframe src。
 */
function unlockFusionSection() {

    fusionUnlocked = true;

    const section =
        $("fusion-section");

    const overlay =
        $("fusionLockedOverlay");

    if (!section) {
        console.warn(
            "找不到 Fusion Section。"
        );
        return;
    }


    /* =========================
       解鎖 Fusion 區域
    ========================= */

    section.classList.remove("locked");

    if (overlay) {
        overlay.style.display = "none";
    }


    /* =========================
       判斷 Unity 是否已 Ready
    ========================= */

    if (fusionUnityReady) {

        setFusionStatus(
            "fusion_status_ready"
        );

        setFusionSectionHint(
            "fusion_ready_hint"
        );

        $("fusionStart").disabled =
            false;

        $("fusionRestart").disabled =
            false;

    }
    else {

        setFusionStatus(
            "fusion_status_loading"
        );

        setFusionSectionHint(
            "fusion_loading_hint"
        );

        $("fusionStart").disabled =
            true;

        $("fusionRestart").disabled =
            true;
    }


    $("fusionPause").disabled =
        true;

    $("fusionResume").disabled =
        true;


    /* =========================
       捲動到 Fusion
    ========================= */

    setTimeout(() => {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 400);
}

function lockFusionSection() {

    hideBeamTransition();

    const shouldResetUnity =
        fusionUnlocked ||
        fusionCompleted;

    fusionUnlocked = false;
    fusionCompleted = false;

    updateReactionLearning("IDLE");

    const section =
        $("fusion-section");

    const overlay =
        $("fusionLockedOverlay");


    if (section) {
        section.classList.add("locked");
    }

    if (overlay) {
        overlay.style.display = "";
    }


    setFusionStatus(
        "fusion_status_locked"
    );

    setFusionSectionHint(
        "fusion_locked_hint"
    );


    $("fusionStart").disabled =
        true;

    $("fusionPause").disabled =
        true;

    $("fusionResume").disabled =
        true;

    $("fusionRestart").disabled =
        true;


    $("fusionEnergyValue").textContent =
        "0.00";

    $("fusionEnergyProgress").style.width =
        "0%";


    const result =
        $("fusionResult");

    if (result) {

        result.classList.remove(
            "active"
        );

        result.setAttribute(
            "aria-hidden",
            "true"
        );
    }
    updateFlowProgress();

    if (
        shouldResetUnity &&
        fusionUnityReady
    ) {

        sendFusion(
            "RestartFusion",
            "restart"
        );
    }
}

/*
 * 接收 Fusion WebGL 傳回外層網頁的訊息。
 */
window.addEventListener(
    "message",
    function (event) {

        const message =
            event.data;

        const fusionFrame =
            $("fusionUnity");

        /*
         * 只接受目前 Fusion iframe
         * 傳回的訊息。
         */
        if (
            !fusionFrame ||
            event.source !== fusionFrame.contentWindow
        ) {
            return;
        }

        if (
            !message ||
            message.source !== "fusion-unity"
        ) {
            return;
        }

        // console.log(
        //    "網頁收到 Fusion Unity：",
        //    message
        // );

        /* =========================
            Fusion Loading Progress
        ========================= */

        if (message.type === "FusionLoading") {

            const progress =
                Math.min(
                    1,
                    Math.max(
                        0,
                        Number(message.progress) || 0
                    )
                );

            const percent =
                Math.round(
                    progress * 100
                );

            fusionLoadingPercent =
                percent;


            const progressBar =
                $("fusionLoadingProgress");

            const loadingText =
                $("fusionLoadingText");


            if (progressBar) {

                progressBar.style.width =
                    percent + "%";
            }


            if (loadingText) {

                loadingText.textContent =
                    `${t("fusion_loading")} ${percent}%`;
            }


            return;
        }

        /* =========================
           Unity 初始化完成
        ========================= */

        if (message.type === "FusionReady") {

            fusionUnityReady = true;


            /* Loading Bar 強制到 100% */
            const progressBar =
                $("fusionLoadingProgress");

            if (progressBar) {
                progressBar.style.width =
                    "100%";
            }


            /* 更新鎖定畫面的文字 */
            const loadingText =
                $("fusionLoadingText");

            if (loadingText) {

                loadingText.textContent =
                    t("fusion_model_ready");
            }


            console.log(
                "Fusion Unity 已完成背景載入。"
            );


            /*
             * 如果 Beam 還沒 On：
             * 保持鎖定，只顯示 Ready。
             */
            if (!fusionUnlocked) {

                $("fusionLockHint").textContent =
                    t(
                        getFusionLockHintKey()
                    );

                return;
            }


            /*
             * Beam 已經 On：
             * 正式開放操作。
             */
            setFusionStatus(
                "fusion_status_ready"
            );

            setFusionSectionHint(
                "fusion_ready_hint"
            );


            $("fusionStart").disabled =
                false;

            $("fusionRestart").disabled =
                false;

            $("fusionPause").disabled =
                true;

            $("fusionResume").disabled =
                true;


            return;
        }

        /*
         * Fusion 已鎖定時，
         * 忽略反應中的 Stage / Status / Energy 訊息，
         * 避免舊動畫狀態重新改寫網頁。
         */
        if (
            !fusionUnlocked &&
            (
                message.type === "FusionStage" ||
                message.type === "FusionStatus" ||
                message.type === "FusionEnergy"
            )
        ) {
            return;
        }

        /* =========================
           Reaction Stage
           Unity 核融合動畫階段同步
        ========================= */

        if (message.type === "FusionStage") {

            const stage =
                message.stage || "IDLE";

            updateReactionLearning(stage);

            //console.log(
            //    "Fusion Reaction Stage：",
            //    stage
            // );

            switch (stage) {

                case "IDLE":

                    setFusionStatus(
                        "fusion_status_ready"
                    );

                    break;


                case "APPROACH":

                    setFusionStatus(
                        "fusion_stage_approach"
                    );

                    break;


                case "CAPTURE":

                    setFusionStatus(
                        "fusion_stage_capture"
                    );

                    break;


                case "C12_EXCITED":

                    setFusionStatus(
                        "fusion_stage_c12_excited"
                    );

                    break;


                case "C12_BREAK":

                    setFusionStatus(
                        "fusion_stage_c12_break"
                    );

                    break;


                case "BE8_UNSTABLE":

                    setFusionStatus(
                        "fusion_stage_be8_unstable"
                    );

                    break;


                case "BE8_BREAK":

                    setFusionStatus(
                        "fusion_stage_be8_break"
                    );

                    break;


                case "FINISHED":

                    setFusionStatus(
                        "fusion_stage_complete"
                    );

                    completeFusionReaction();

                    break;
            }

            return;
        }


        /* =========================
           Reaction Status
        ========================= */

        if (message.type === "FusionStatus") {

            const status =
                message.status || "";

            const normalizedStatus =
                status.toLowerCase();


            /*
             * Unity 傳回的 FusionStatus 主要作為備援。
             * 網頁顯示文字統一由翻譯系統控制，
             * 避免中文模式突然出現 Unity 原始英文。
             */

            if (
                normalizedStatus.includes("finished") ||
                normalizedStatus.includes("complete")
            ) {

                completeFusionReaction();

                return;
            }


            if (
                normalizedStatus.includes("pause")
            ) {

                setFusionStatus(
                    "fusion_status_paused"
                );

                return;
            }


            if (
                normalizedStatus.includes("ready") ||
                normalizedStatus.includes("idle")
            ) {

                setFusionStatus(
                    "fusion_status_ready"
                );

                return;
            }


            /*
             * 其他 Unity 狀態不直接顯示原始英文，
             * 統一視為反應進行中。
             */
            if (status) {

                setFusionStatus(
                    "fusion_status_running"
                );
            }


            return;
        }


        /* =========================
           Energy
        ========================= */

        if (message.type === "FusionEnergy") {

            const now = performance.now();

            // 最多約 15 次 / 秒更新 HTML
            if (
                now - lastFusionEnergyUpdate < 66 &&
                Number(message.energy) < 8.68
            ) {
                return;
            }

            lastFusionEnergyUpdate = now;

            const energy =
                Number(message.energy) || 0;

            const totalEnergy = 8.68;

            const percentage =
                Math.min(
                    100,
                    Math.max(
                        0,
                        energy / totalEnergy * 100
                    )
                );

            const energyValue =
                $("fusionEnergyValue");

            const energyProgress =
                $("fusionEnergyProgress");

            if (energyValue) {
                energyValue.textContent =
                    energy.toFixed(2);
            }

            if (energyProgress) {
                energyProgress.style.width =
                    percentage + "%";
            }

            return;
        }
    }
);

/*
 * Beam On：
 * 完成所有前置條件後建立離子束。
 *
 * Hydrogen：
 * 建立 Beam 後可進入 p–11B Fusion 示意。
 *
 * Deuterium：
 * 可完成 Alpha-E Beam 建立流程，
 * 但不解鎖目前的 p–11B Fusion 模組。
 */
$("beamOn").onclick = () => {

    const beamReady =
        s.power &&
        s.gas &&
        s.hv &&
        s.mw &&
        s.mfc &&
        s.cooler &&
        isVacuumReady();

    if (!beamReady) {

        alert(
            t("alert_beam_prerequisites")
        );

        return;
    }


    s.beam = true;

    update();


    /* 建立 Alpha-E 粒子束 */
    send(
        "Beam",
        "beam",
        "on"
    );


    /*
     * Deuterium 可以完成 Alpha-E 前段操作，
     * 但目前下方動畫為 p–11B，因此需要 Hydrogen。
     */
    if (s.gasType !== "Hydrogen") {

        const lockHint =
            $("fusionLockHint");

        if (lockHint) {

            lockHint.textContent =
                t(
                    "fusion_deuterium_hint"
                );
        }


        setFusionSectionHint(
            "fusion_deuterium_hint"
        );


        alert(
            t("alert_hydrogen_required")
        );

        return;
    }


    /*
     * Hydrogen Beam 建立完成，
     * 才進入 p–11B Fusion。
     */
    unloadAlphaUnity();

    const pausedHint =
        $("alphaModelPausedHint");

    if (pausedHint) {
        pausedHint.hidden = false;
    }

    showBeamTransition();
};

$("beamOff").onclick = () => {

    s.beam = false;

    send(
        "Beam",
        "beam",
        "off"
    );

    lockFusionSection();

    update();
};

/*
 * 更新 Alpha-E 操作面板上的所有即時狀態。
 */
function update() {

    /* =========================
       設備 LED
    ========================= */

    led("rough", s.rough);
    led("turbo", s.turbo);
    led("mfc", s.mfc);
    led("cooler", s.cooler);
    led("hv", s.hv);
    led("mw", s.mw);


    /* =========================
       真空系統
    ========================= */

    $("vacuumProgress").value = s.vacuum;

    const vacuumReady =
        isVacuumReady();

    $("vacuumReady").textContent =
        vacuumReady
            ? t("vacuum_ready")
            : t("vacuum_not_ready");

    $("vacuumReady").classList.toggle(
        "ready",
        vacuumReady
    );

    $("vacuumTime").textContent =
        String(
            Math.floor(s.seconds / 60)
        ).padStart(2, "0")
        +
        ":"
        +
        String(
            s.seconds % 60
        ).padStart(2, "0");

    /* =========================
       Experiment Setup
    ========================= */

    $("stepGas").textContent =
        s.gas
            ? `${t("current_gas")}：${getGasDisplayName(
                s.gasType
            )}`
            : t("not_configured");

    $("stepHv").textContent =
        s.hv
            ? t("high_voltage_on")
            : (
                isVacuumReady() &&
                s.gas &&
                s.mfc &&
                s.cooler
            )
                ? t("ready_to_start")
                : t("prerequisites_incomplete");

    $("stepMw").textContent =
        s.mw
            ? t("microwave_plasma_on")
            : (
                isVacuumReady() &&
                s.gas &&
                s.mfc &&
                s.cooler &&
                s.hv
            )
                ? t("ready_to_start")
                : t("prerequisites_incomplete");

    /* =========================
       Plasma
       Microwave On → 顯示
       Microwave Off → 隱藏
    ========================= */

    const plasmaDisplay =
        $("plasmaDisplay");

    if (plasmaDisplay) {

        plasmaDisplay.classList.toggle(
            "active",
            s.mw
        );

        plasmaDisplay.setAttribute(
            "aria-hidden",
            s.mw ? "false" : "true"
        );
    }


    /* =========================
       Beam
    ========================= */

    const beamReady =
        s.power &&
        s.gas &&
        s.hv &&
        s.mw &&
        s.mfc &&
        s.cooler &&
        isVacuumReady();

    $("beamOn").classList.toggle(
        "enabled",
        beamReady
    );

    $("beamOn").classList.toggle(
        "active",
        s.beam
    );

    $("beamOff").classList.toggle(
        "active",
        !s.beam
    );


    /* =========================
       系統狀態
    ========================= */

    $("infoStatus").textContent =
        s.beam
            ? t("status_beam_on")
            : s.mw
                ? t("status_plasma_generated")
                : s.power
                    ? t("status_power_on")
                    : t("standby");


    /* =========================
       更新資訊與教學導引
    ========================= */

    live();
    updateGuide();
    updateFlowProgress();
    updateAlphaActionGuide();
    updateLearningHighlights();
}
function live() {

    if (!s.selected) {
        return;
    }


    let text = "";


    /* =========================
       Rough Pump
    ========================= */

    if (
        s.selected ===
        "rough_pump"
    ) {

        text =
            `${s.rough
                ? t("live_running")
                : t("live_stopped")
            }；` +
            `${t("live_vacuum_progress")} ` +
            `${s.vacuum.toFixed(0)}%；` +
            `${t("panel_pressure")} ` +
            `${$("pressureValue").textContent} Torr。`;
    }


    /* =========================
       Turbo Pump
    ========================= */

    if (
        s.selected ===
        "turbo_pump"
    ) {

        const turboStatus =
            s.turbo
                ? t("live_running")
                : s.vent
                    ? t("panel_vent")
                    : t("live_stopped");

        text =
            text =
            `${turboStatus}；` +
            `${t("live_rotation_speed")} ` +
            `${$("turboSpeed").textContent} Hz；` +
            `${t("live_temperature")} ` +
            `${$("turboTemp").textContent} °C；` +
            `${t("panel_current")} ` +
            `${$("turboCurrent").textContent} A。` +
            (
                s.turbo &&
                    !isVacuumReady()
                    ? `｜${t("vacuum_wait_next")}`
                    : ""
            );
    }


    /* =========================
       Gas Supply
    ========================= */

    if (
        s.selected ===
        "gas_supply"
    ) {

        if (s.gas) {

            const reactionText =
                s.gasType === "Hydrogen"
                    ? t("gas_hydrogen_reaction")
                    : t("gas_deuterium_reaction");

            text =
                `${getGasDisplayName(s.gasType)} ` +
                `${t("live_gas_configured")}；` +
                `${reactionText}；` +
                `${t("live_gas_setting")}：` +
                `${s.gasSetting}。`;
        }

        else {

            text =
                t("gas_supply_not_configured");
        }
    }


    /* =========================
       MFC
    ========================= */

    if (
        s.selected ===
        "gas_mfc"
    ) {

        text =
            `${s.mfc
                ? t("panel_on")
                : t("panel_off")
            }；` +
            `${t("simulation_setpoint")}：` +
            `${$("mfcFlow").value} sccm；` +
            `${t("live_measured")} ` +
            `${$("mfcMeasured").textContent} sccm。`;
    }


    /* =========================
       Cooler
    ========================= */

    if (
        s.selected ===
        "cooler"
    ) {

        text =
            `${s.cooler
                ? t("panel_on")
                : t("panel_off")
            }；` +
            `${t("live_flow")} ` +
            `${$("coolerFlow").textContent} L/m；` +
            `${t("live_temperature")} ` +
            `${$("coolerTemp").textContent} °C。`;
    }


    /* =========================
       High Voltage
    ========================= */

    if (
        s.selected ===
        "high_voltage"
    ) {

        text =
            `${s.hv
                ? t("panel_on")
                : t("panel_off")
            }；` +
            `${t("simulation_setpoint")}：` +
            `${$("hvVoltage").value} kV / ` +
            `${$("hvCurrent").value} mA。`;
    }


    /* =========================
       Microwave
    ========================= */

    if (
        s.selected ===
        "microwave"
    ) {

        text =
            `${s.mw
                ? t("panel_on")
                : t("panel_off")
            }；` +

            `${s.mw
                ? t("status_plasma_generated")
                : t("live_plasma_not_generated")
            }；` +

            `${t("simulation_setpoint")}：` +
            `RF ${$("mwFreq").value} MHz；` +
            `Duty ${$("mwDuty").value}%；` +
            `Pulse ${$("mwPulse").value} Hz；` +
            `Attenuation ${$("mwAtt").value} Lv。`;
    }


    /* =========================
       Detector
    ========================= */

    if (
        s.selected ===
        "detector"
    ) {

        text =
            `${t("panel_pressure")} ` +
            `${$("pressureValue").textContent} Torr；` +
            `Beam ` +
            `${s.beam
                ? t("panel_on")
                : t("panel_off")
            }。`;
    }


    $("infoLive").textContent =
        text;
}
const pn=Array(45).fill(.08),psd=Array(45).fill(.03);function line(c,d,scatter=false){const x=c.getContext("2d"),w=c.width,h=c.height;x.clearRect(0,0,w,h);x.strokeStyle="#d9dde2";for(let i=0;i<4;i++){let y=8+i*(h-16)/3;x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}if(scatter){x.fillStyle="#ef7895";d.forEach((v,i)=>{let px=i*w/(d.length-1),py=h-6-v*(h-12);x.beginPath();x.arc(px,py,2,0,Math.PI*2);x.fill()})}else{x.strokeStyle="#72b9e8";x.lineWidth=2;x.beginPath();d.forEach((v,i)=>{let px=i*w/(d.length-1),py=h-6-v*(h-12);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}}

setInterval(() => {
    if (s.power) {

        /*
         * Vacuum 狀態：
         *
         * Rough + Turbo：
         * 持續建立高真空。
         *
         * Rough only：
         * 若目前低於 60%，逐步建立前級真空；
         * 若原本已高於 60%，則逐步回落至前級真空區。
         *
         * Pumps Off：
         * 真空逐漸流失。
         *
         * Vent：
         * 快速解除真空。
         */
        if (
            s.rough &&
            s.turbo
        ) {

            s.vacuum += 1.8;

        }
        else if (s.rough) {

            if (s.vacuum < 60) {
                s.vacuum =
                    Math.min(
                        60,
                        s.vacuum + 0.65
                    );
            }

            else if (s.vacuum > 60) {
                s.vacuum =
                    Math.max(
                        60,
                        s.vacuum - 0.25
                    );
            }
        }
        else if (!s.vent) {

            s.vacuum -= 0.25;
        }


        if (s.vent) {

            s.vacuum -= 2.2;
        }

        s.vacuum =
            clamp(
                s.vacuum,
                0,
                100
            );

        /*
         * 高真空條件失效時，
         * timer 再做一次保險檢查。
         */
        if (
            !isVacuumReady() &&
            (
                s.mfc ||
                s.hv ||
                s.mw ||
                s.beam
            )
        ) {

            shutdownVacuumDependentSystems();
        }

        /* 正常抽真空時才累計時間 */
        if (
            s.rough &&
            !s.vent
        ) {
            s.seconds++;
        }


        /* Vent 後真空已接近解除時，時間歸零 */
        if (
            s.vent &&
            s.vacuum <= 0
        ) {

            s.vacuum = 0;
            s.seconds = 0;
            s.vent = false;
        }

        let speed =
            +$("turboSpeed").textContent;

        let target =
            s.turbo
                ? 1500
                : 0;

        let nextSpeed =
            speed +
            (target - speed) * 0.18;

        nextSpeed =
            Math.min(
                1500,
                Math.max(
                    0,
                    nextSpeed
                )
            );

        $("turboSpeed").textContent =
            Math.round(nextSpeed);

        $("turboTemp").textContent = (24 + (s.turbo ? 19 : 0) + Math.random()).toFixed(0); $("turboCurrent").textContent = (s.turbo ? .58 + Math.random() * .08 : 0).toFixed(2); $("coolerFlow").textContent = (s.cooler ? 1.8 + Math.random() * .3 : 0).toFixed(1); $("coolerTemp").textContent = (s.cooler ? 23.8 + Math.random() * .8 : 24.7 + Math.random()).toFixed(1);

        const mfcSetpoint =
            $("mfcFlow").valueAsNumber;


        $("mfcMeasured").textContent =
            (
                s.mfc &&
                    Number.isFinite(mfcSetpoint)

                    ? mfcSetpoint *
                    (
                        0.99 +
                        Math.random() * 0.02
                    )

                    : 0

            ).toFixed(0);

        pn.push(s.beam ? .55 + Math.random() * .35 : s.mw ? .25 + Math.random() * .18 : .08 + Math.random() * .05); psd.push(s.beam ? Math.random() * .9 : Math.random() * .12)
    } else { s.vacuum = Math.max(0, s.vacuum - .25); pn.push(.08 + Math.random() * .03); psd.push(Math.random() * .05) } pn.shift(); psd.shift();

    /*
 * Vacuum 教學壓力：
 * 依企業教材，從接近大氣壓逐步降至約 10^-6 Torr。
 *
 * 100 kPa 約等於 750 Torr，
 * 因此這裡以 750 Torr 作為顯示起點。
 */
    const startPressure = 750;
    const endPressure = 1e-6;

    const vacuumRatio =
        s.vacuum / 100;

    const p =
        startPressure *
        Math.pow(
            endPressure / startPressure,
            vacuumRatio
        );

    $("pressureValue").textContent =
        p >= 0.01
            ? p.toFixed(3)
            : p.toExponential(2);

    line(
        $("pnChart"), pn);

    line(
        $("psdChart"), psd, true);

    update()
},
    1000);
/*
 * 將操作面板指令傳送給 iframe 內的 Unity WebGL。
 */
function send(type, equipmentId = "", action = "") {
    const unityFrame = $("alphaUnity");

    if (!UNITY_WEBGL_URL.trim()) {
        console.warn("尚未設定 UNITY_WEBGL_URL。");
        return;
    }

    if (!unityFrame || !unityFrame.contentWindow) {
        console.warn("找不到 Unity iframe。");
        return;
    }

    const message = {
        source: "alpha-e-parent",
        type: type,
        equipmentId: equipmentId,
        action: action,

        // 同時保留 value，避免 Unity 接收端使用不同名稱
        value: action,

        state: { ...s }
    };

    // console.log("傳送給 Unity：", message);

    unityFrame.contentWindow.postMessage(
        message,
        ALPHA_UNITY_ORIGIN
    );
}

/*
 * 將 HTML 操作指令傳送給
 * p–11B Fusion Unity。
 */
function sendFusion(
    type,
    action = ""
) {

    const fusionFrame =
        $("fusionUnity");


    if (!fusionFrame) {

        console.warn(
            "找不到 fusionUnity iframe。"
        );

        return false;
    }


    /*
     * Unity 還沒初始化完成時，
     * 不送控制訊息。
     */
    if (!fusionUnityReady) {

        console.warn(
            "Fusion Unity 尚未 Ready，暫時不送出：",
            type
        );

        return false;
    }


    const message = {

        source: "fusion-parent",

        type: type,

        action: action

    };


    // console.log(
    //    "傳送給 Fusion Unity：",
    //    message
    // );


    fusionFrame.contentWindow.postMessage(
        message,
        FUSION_UNITY_ORIGIN
    );


    return true;
}

/*
 * Fusion 反應完成。
 *
 * 1. 第 8 步改為 Complete。
 * 2. 顯示反應結果卡。
 * 3. 鎖住 Pause / Resume。
 */
function completeFusionReaction() {
    /*
     * Unity 可能同時送出
     * FusionStage = FINISHED
     * 與 FusionStatus = complete / finished。
     *
     * 若已完成，就不再重複執行結果流程。
     */
    if (fusionCompleted) {
        return;
    }

    fusionCompleted = true;

    updateReactionLearning("FINISHED");

    /* =========================
       Fusion 控制面板
    ========================= */

    setFusionStatus(
        "fusion_stage_complete"
    );

    $("fusionPause").disabled =
        true;

    $("fusionResume").disabled =
        true;

    $("fusionStart").disabled =
        true;

    $("fusionRestart").disabled =
        false;


    /* =========================
       Energy 強制完成
    ========================= */

    $("fusionEnergyValue").textContent =
        "8.68";

    $("fusionEnergyProgress")
        .style.width =
        "100%";


    /* =========================
       顯示結果卡
    ========================= */

    const result =
        $("fusionResult");

    if (result) {

        result.classList.add(
            "active"
        );

        result.setAttribute(
            "aria-hidden",
            "false"
        );
    }


    /* =========================
       更新 8 步驟流程
    ========================= */

    updateFlowProgress();


    /* =========================
       自動捲到結果
    ========================= */
    setTimeout(() => {

        result?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 1500);
}

/* =========================================================
   Fusion HTML Controls
========================================================= */

/* =========================
   Start
========================= */

$("fusionStart").onclick = () => {

    const sent = sendFusion(
        "StartFusion",
        "start"
    );

    if (!sent) {
        return;
    }


    setFusionStatus(
        "fusion_status_running"
    );

    $("fusionStart").disabled =
        true;

    $("fusionPause").disabled =
        false;

    $("fusionResume").disabled =
        true;
};


/* =========================
   Pause
========================= */

$("fusionPause").onclick = () => {


    const sent = sendFusion(
        "PauseFusion",
        "pause"
    );

    if (!sent) {
        return;
    }


    setFusionStatus(
        "fusion_status_paused"
    );

    $("fusionPause").disabled =
        true;

    $("fusionResume").disabled =
        false;
};


/* =========================
   Resume
========================= */

$("fusionResume").onclick = () => {

    const sent = sendFusion(
        "ResumeFusion",
        "resume"
    );

    if (!sent) {
        return;
    }


    setFusionStatus(
        "fusion_status_running"
    );

    $("fusionPause").disabled =
        false;

    $("fusionResume").disabled =
        true;
};

/* =========================
   Restart
========================= */

$("fusionRestart").onclick = () => {

    const sent = sendFusion(
        "RestartFusion",
        "restart"
    );

    if (!sent) {
        return;
    }


    /* 重設 Fusion 完成狀態 */
    fusionCompleted = false;
    updateReactionLearning("IDLE");

    /* 隱藏 Fusion Complete 結果卡 */
    const result =
        $("fusionResult");

    if (result) {

        result.classList.remove(
            "active"
        );

        result.setAttribute(
            "aria-hidden",
            "true"
        );
    }


    /* 重設儀表板 */
    setFusionStatus(
        "fusion_status_ready"
    );


    $("fusionEnergyValue").textContent =
        "0.00";

    $("fusionEnergyProgress").style.width =
        "0%";


    $("fusionStart").disabled =
        false;

    $("fusionPause").disabled =
        true;

    $("fusionResume").disabled =
        true;

    $("fusionRestart").disabled =
        false;


    /* 第 8 步重新回到目前步驟 */
    updateFlowProgress();
};

$("fusionReplay").onclick = () => {

    /*
     * 先確認 Unity 有成功接收到 Restart。
     */
    const sent = sendFusion(
        "RestartFusion",
        "restart"
    );

    if (!sent) {
        return;
    }


    fusionCompleted = false;
    updateReactionLearning("IDLE");

    const result =
        $("fusionResult");

    if (result) {

        result.classList.remove(
            "active"
        );

        result.setAttribute(
            "aria-hidden",
            "true"
        );
    }


    setFusionStatus(
        "fusion_status_ready"
    );

    $("fusionEnergyValue").textContent =
        "0.00";

    $("fusionEnergyProgress")
        .style.width =
        "0%";

    $("fusionStart").disabled =
        false;

    $("fusionPause").disabled =
        true;

    $("fusionResume").disabled =
        true;

    $("fusionRestart").disabled =
        false;

    updateFlowProgress();


    $("fusion-section")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
};

$("returnAlpha").onclick = () => {

    const alphaPanel =
        document.querySelector(
            ".sim-panel"
        );

    if (!alphaPanel) {
        return;
    }


    /*
     * 先重新載入 Alpha-E Unity。
     */
    loadAlphaUnity();

    const pausedHint =
        $("alphaModelPausedHint");

    if (pausedHint) {
        pausedHint.hidden = true;
    }

    /*
     * 再回到 Alpha-E 操作區。
     */
    alphaPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};

/* =========================
   延遲載入 Alpha-E Unity
========================= */

let alphaUnityLoaded = false;


/* =========================
   載入 Alpha-E Unity
========================= */

function loadAlphaUnity() {

    if (alphaUnityLoaded) {
        return;
    }

    if (!UNITY_WEBGL_URL) {
        return;
    }

    let alphaFrame =
        $("alphaUnity");


    /*
     * 如果 Alpha-E iframe 之前已經被 remove，
     * Return 時重新建立一個新的 iframe。
     */
    if (!alphaFrame) {

        const wrapper =
            document.querySelector(
                ".alpha-unity-wrap"
            );

        if (!wrapper) {
            console.warn(
                "找不到 .alpha-unity-wrap"
            );
            return;
        }


        alphaFrame =
            document.createElement(
                "iframe"
            );

        alphaFrame.id =
            "alphaUnity";

        alphaFrame.title =
            t("alpha_unity_title");

        alphaFrame.setAttribute(
            "allowfullscreen",
            ""
        );


        wrapper.appendChild(
            alphaFrame
        );

        console.log(
            "重新建立 Alpha-E iframe"
        );
    }


    alphaUnityLoaded = true;

    alphaFrame.src =
        UNITY_WEBGL_URL;

    alphaFrame.style.display =
        "block";


    console.log(
        "開始載入 Alpha-E Unity..."
    );
}


/* =========================
   卸載 Alpha-E Unity
========================= */

function unloadAlphaUnity() {

    const alphaFrame =
        $("alphaUnity");

    if (!alphaFrame) {
        return;
    }

    /*
     * 完整移除 Alpha-E iframe，
     * 釋放 Unity WebGL / GPU 資源。
     */
    alphaFrame.remove();

    alphaUnityLoaded = false;

    console.log(
        "Alpha-E Unity 已卸載"
    );
}


/*
 * 當 Alpha-E 3D Model 接近畫面時
 * 才開始載入 Unity。
 */
const alphaUnityColumn =
    document.querySelector(
        ".alpha-unity-column"
    );

if (alphaUnityColumn) {

    const alphaUnityObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        loadAlphaUnity();

                        observer.disconnect();
                    }

                });

            },

            {
                root: null,

                /*
                 * 還沒真正看到模型以前
                 * 提前 300px 開始載入。
                 */
                rootMargin: "1000px 0px",

                threshold: 0.01
            }
        );


    alphaUnityObserver.observe(
        alphaUnityColumn
    );
}

line(
    $("pnChart"),
    pn
);

line(
    $("psdChart"),
    psd,
    true
);

applyLanguage();

/* =========================================================
   Alpha-E 操作面板等比例縮放

   同時依照容器的「寬度」與「高度」計算，
   自動選擇較小的縮放倍率，
   確保完整面板永遠不會被裁切。
========================================================= */
function resizeAlphaPanel() {

    const container =
        document.querySelector(
            ".alpha-control-column"
        );

    const panel =
        container?.querySelector(
            ".sim-panel"
        );

    if (!container || !panel) {
        return;
    }

    const originalWidth = 1800;
    const originalHeight = 1024;

    const containerWidth =
        container.clientWidth;

    const containerHeight =
        container.clientHeight;

    const scaleByWidth =
        containerWidth / originalWidth;

    const scaleByHeight =
        containerHeight / originalHeight;

    const scale =
        Math.min(
            scaleByWidth,
            scaleByHeight
        );

    container.style.setProperty(
        "--alpha-panel-scale",
        scale
    );

    const scaledWidth =
        originalWidth * scale;

    const scaledHeight =
        originalHeight * scale;

    panel.style.left =
        Math.max(
            0,
            (containerWidth - scaledWidth) / 2
        ) + "px";

    panel.style.top =
        Math.max(
            0,
            (containerHeight - scaledHeight) / 2
        ) + "px";
}
function hideBeamTransition() {

    if (beamTransitionTimer) {

        clearTimeout(
            beamTransitionTimer
        );

        beamTransitionTimer =
            null;
    }


    if (beamTransitionUnlockTimer) {

        clearTimeout(
            beamTransitionUnlockTimer
        );

        beamTransitionUnlockTimer =
            null;
    }


    const transition =
        $("beamTransition");

    if (!transition) {
        return;
    }


    transition.classList.remove(
        "active"
    );

    transition.setAttribute(
        "aria-hidden",
        "true"
    );
}

$("langToggle").onclick = () => {

    currentLanguage =
        currentLanguage === "zh"
            ? "en"
            : "zh";


    localStorage.setItem(
        "alphaLanguage",
        currentLanguage
    );


    applyLanguage();
};

/* 網頁第一次開啟 */
resizeAlphaPanel();


/* 視窗尺寸改變 */
window.addEventListener(
    "resize",
    resizeAlphaPanel
);


/*
 * 外層 Grid 尺寸改變時也重新計算。
 * 比單純 window.resize 更穩定。
 */
const alphaPanelResizeObserver =
    new ResizeObserver(() => {

        resizeAlphaPanel();

    });


const alphaControlColumn =
    document.querySelector(
        ".alpha-control-column"
    );


if (alphaControlColumn) {

    alphaPanelResizeObserver.observe(
        alphaControlColumn
    );
}