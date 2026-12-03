import {DaySolver} from "../../DaySolver.ts";

export class D202603 extends DaySolver {
    compute1(input: string): any {
        return input.split('\n')
            .map(l => l.split(''))
            .map((il, l, tab) =>

                il.map((ic, c) => (ic === '#' ?
                    (new Array(Math.min(tab.length - l, tab[0].length - c) - 1)).fill(0)
                        .reduce((diagcount, _v, didx) => diagcount +
                            (
                                (tab[l + didx + 1][c + didx + 1] === '#' &&
                                    tab[l + didx + 1][c] === '#' &&
                                    tab[l][c + didx + 1] === '#')
                                    ? 1 : 0), 0)
                    : 0)))
            .reduce((cnt, li) => cnt + li.reduce((cntl, ci) => ci + cntl, 0), 0)

    }

    compute2(input: string): any {
        const tabPos = input.split('\n')
            .map(l => l.split(''))
            .reduce((iset: { x: number, y: number }[], il, l) => [
                    ...iset,
                    ...il.reduce((setl: { x: number, y: number }[], ic, c) => ic === '#' ? [...setl,{x: l , y: c}] : setl, [])
                ]
                , [])
        const set = tabPos.reduce((acc, i) => acc.add(i.x + ","+i.y), new Set<string>())
        const tuples = Array.from(tabPos).reduce((curr: { a: { x: number, y: number }, b: { x: number, y: number }}[], i, idx, tab) => [
            ...curr,
            ...tab.slice(idx+1).map( j => ({a: i, b: j}))
        ],[])
        return tuples.map( tuple => (
            (set.has((tuple.b.x -tuple.b.y + tuple.a.y) +","+ (tuple.b.y + tuple.b.x - tuple.a.x)) &&
            set.has((tuple.a.x - tuple.b.y + tuple.a.y)+","+ (tuple.a.y + tuple.b.x - tuple.a.x)))
            ? 1 : 0
        ))
            .reduce((cnt: number, i) => cnt+i, 0) / 2
    }


}