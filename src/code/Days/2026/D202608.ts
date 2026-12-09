import {DaySolver} from "../../DaySolver.ts";

export class D202608 extends DaySolver {
    compute1(input: string): any {
        let [_a, seed, pstart, pLength ] = input.match(/^Seed: (\w+)\s+Password start: (\d+)\s+Password length: (\d+)$/)!
        let c = 1
        while (seed.length < Number.parseInt(pstart) + Number.parseInt(pLength)){
            seed += seed.slice(c-1, c+c-1).split("").reverse().join("")
            c++
        }
        return seed.slice(Number.parseInt(pstart)-1, Number.parseInt(pstart)-1 + Number.parseInt(pLength))

    }

    compute2(input: string): any {
        return input
    }

}