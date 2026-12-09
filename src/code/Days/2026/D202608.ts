import {DaySolver} from "../../DaySolver.ts";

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
        const totSizeToGrow = 100000000000000 + Number.parseInt(pstart) + Number.parseInt(pLength) - seed.length
        const nIterations = Math.ceil((-1 + Math.sqrt(totSizeToGrow * 8 + 1)) / 2)
        console.log("dernier index de l'iteration ", 5 + (nIterations * (nIterations + 1)) / 2,"premier index de l'iteration", 5 + (nIterations * (nIterations - 1)) / 2)
        return seed//seed.slice(Number.parseInt(pstart)-1 + addsize, Number.parseInt(pstart)-1 + Number.parseInt(pLength) + addsize)
    }

}