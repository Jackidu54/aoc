import {DaySolver} from "../../DaySolver.ts";

export class D202602 extends DaySolver {
    compute1(input: string): any {
        return input
            .replaceAll('r','0')
            .replaceAll('o','1')
            .replaceAll('y','2')
            .replaceAll('g','3')
            .replaceAll('b','4')
            .replaceAll('v','5')
            .split('')
            .map(i => Number.parseInt(i))
            .reduce((curr, i) => ({c:i, tot: curr.tot + i-curr.c + ((i-curr.c)>0 ? 0 : 6)}), {c: 0,tot: 0})

    }

    compute2(input: string): any {
        return input
            .replaceAll('r','0')
            .replaceAll('o','1')
            .replaceAll('y','2')
            .replaceAll('g','3')
            .replaceAll('b','4')
            .replaceAll('v','5')
            .split('')
            .map(i => Number.parseInt(i))
            .sort((a,b)=> a===0 ? -1 : (b===0 ? 1 : b-a))
            .reduce((curr, i) => ({c:i, tot: curr.tot + i-curr.c + ((i-curr.c)>0 ? 0 : 6)}), {c: 0,tot: 0})

    }

}