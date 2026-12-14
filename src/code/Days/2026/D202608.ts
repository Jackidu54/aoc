import {DaySolver} from "../../DaySolver.ts";
import {normalizeStyle} from "vue";

export class D202608 extends DaySolver {
    compute1(input: string): any {
        let [_a, seed, pstart, pLength] = input.match(/^Seed: (\w+)\s+Password start: (\d+)\s+Password length: (\d+)$/)!
        let c = 1
        while (seed.length < Number.parseInt(pstart) + Number.parseInt(pLength)) {
            seed += seed.slice(c - 1, c + c - 1).split("").reverse().join("")
            c++
        }
        return seed.slice(Number.parseInt(pstart) - 1, Number.parseInt(pstart) - 1 + Number.parseInt(pLength))

    }

    compute2(input: string): any {
        let [_a, seed, pstart, pLength] = input.match(/^Seed: (\w+)\s+Password start: (\d+)\s+Password length: (\d+)$/)!
        const npLength = Number.parseInt(pLength)
        const npstart = Number.parseInt(pstart) + 100000000000000
        const getStartIndex = (vseed: string, vpstart: number, vpend: number) => {
            const totSizeToGrow = vpend - vseed.length
            const nIterations = Math.ceil((-1 + Math.sqrt(totSizeToGrow * 8 + 1)) / 2)
            let firstIndexIteration = 5 + (nIterations * (nIterations - 1)) / 2;
            let lastIndexIteration = firstIndexIteration + nIterations
            return nIterations + lastIndexIteration - vpend + 1
        }

        let res = npstart
        while(res > 1000000){
            const t1 = getStartIndex(seed, npstart, npstart + npLength)
            res = getStartIndex(seed, t1, t1 + npLength)
        }


        return this.compute1(`Seed: ${seed}
Password start: ${res}
Password length: ${pLength}`)
    }

}