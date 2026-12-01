import {DaySolver} from "../../DaySolver.ts";

export class D202601 extends DaySolver {
    compute1(input: string): any {
        return Array.from(input.split("\n").map(i => Number.parseInt(i)).sort((a,b) => b-a).reduce((curr, i) =>
            curr.set(i,(curr.get(i)??0) + 1 )
            , new Map()).entries()).sort((a,b) => b[1]-a[1]).slice(0,3).map(i => i[0]).reduce((cnt,i) => cnt*i)
    }

    compute2(input: string): any {
        return Array.from(input.split("\n").map(i => Number.parseInt(i)).sort((a,b) => b-a).reduce((curr, i) =>
                curr.set(i,(curr.get(i)??0) + 1 )
            , new Map()).entries()).sort((a,b) => a[1]-b[1]).slice(0,3).map(i => i[0]).reduce((cnt,i) => cnt*i)
    }

}