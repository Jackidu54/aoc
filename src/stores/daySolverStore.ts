import {defineStore} from "pinia";
import {computed, ref, shallowRef} from "vue";
import {DaySolver} from "../code/DaySolver.ts";
import {D202401} from "../code/Days/2024/D202401.ts";
import {D202402} from "../code/Days/2024/D202402.ts";
import {D202403} from "../code/Days/2024/D202403.ts";
import {D202404} from "../code/Days/2024/D202404.ts";
import {D202405} from "../code/Days/2024/D202405.ts";
import {D202406} from "../code/Days/2024/D202406.ts";
import {D202407} from "../code/Days/2024/D202407.ts";
import {D202408} from "../code/Days/2024/D202408.ts";
import {D202409} from "../code/Days/2024/D202409.ts";
import {D202501} from "../code/Days/2025/D202501.ts";
import {D202502} from "../code/Days/2025/D202502.ts";
import {D202503} from "../code/Days/2025/D202503.ts";
import {D202504} from "../code/Days/2025/D202504.ts";
import {D202505} from "../code/Days/2025/D202505.ts";
import {D202506} from "../code/Days/2025/D202506.ts";
import {D202507} from "../code/Days/2025/D202507.ts";
import {D202508} from "../code/Days/2025/D202508.ts";
import {D202509} from "../code/Days/2025/D202509.ts";
import {D202510} from "../code/Days/2025/D202510.ts";
import {D202511} from "../code/Days/2025/D202511.ts";
import {D202512} from "../code/Days/2025/D202512.ts";
import D202501V from "../components/Visuals/D202501V.vue";
import {D202601} from "../code/Days/2026/D202601.ts";
import {D202602} from "../code/Days/2026/D202602.ts";
import {D202603} from "../code/Days/2026/D202603.ts";
import {D202604} from "../code/Days/2026/D202604.ts";
import {D202605} from "../code/Days/2026/D202605.ts";
import {D202606} from "../code/Days/2026/D202606.ts";
import {D202607} from "../code/Days/2026/D202607.ts";
import {D202608} from "../code/Days/2026/D202608.ts";
import {D202609} from "../code/Days/2026/D202609.ts";
import {D202610} from "../code/Days/2026/D202610.ts";
import {D202611} from "../code/Days/2026/D202611.ts";
import {D202612} from "../code/Days/2026/D202612.ts";

export const useDaySolverStore = defineStore('daySolver', () => {

    const daySolver = ref(getSolver(new Date()))
    const dayVisu = shallowRef(getVisu(new Date()))

    const daySolverAvailable = computed(() => daySolver.value !==null)
    function changeDay(date: Date) {
        daySolver.value = getSolver(date)
        dayVisu.value = getVisu(date)
    }

    function getSolver(date: Date): DaySolver|null {
        const dateStr = date.getFullYear() + "" + (date.getDate())
        switch (dateStr) {
            case "20241": return new D202401(date);
            case "20242": return new D202402(date);
            case "20243": return new D202403(date);
            case "20244": return new D202404(date);
            case "20245": return new D202405(date);
            case "20246": return new D202406(date);
            case "20247": return new D202407(date);
            case "20248": return new D202408(date);
            case "20249": return new D202409(date);


            case "20251": return new D202501(date);
            case "20252": return new D202502(date);
            case "20253": return new D202503(date);
            case "20254": return new D202504(date);
            case "20255": return new D202505(date);
            case "20256": return new D202506(date);
            case "20257": return new D202507(date);
            case "20258": return new D202508(date);
            case "20259": return new D202509(date);
            case "202510": return new D202510(date);
            case "202511": return new D202511(date);
            case "202512": return new D202512(date);



            case "20261": return new D202601(date);
            case "20262": return new D202602(date);
            case "20263": return new D202603(date);
            case "20264": return new D202604(date);
            case "20265": return new D202605(date);
            case "20266": return new D202606(date);
            case "20267": return new D202607(date);
            case "20268": return new D202608(date);
            case "20269": return new D202609(date);
            case "202610": return new D202610(date);
            case "202611": return new D202611(date);
            case "202612": return new D202612(date);
            default: return null
        }
    }

    function getVisu(date: Date): any {
        const dateStr = date.getFullYear() + "" + (date.getDate())
        switch (dateStr) {
            case "20251": return D202501V;
            default: return null
        }
    }

    return { daySolver, changeDay, dayVisu, daySolverAvailable }
})