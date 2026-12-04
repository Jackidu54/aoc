import {DaySolver} from "../../DaySolver.ts";

export class D202604 extends DaySolver {
    compute1(input: string): any {
        const barcodeList = input.split('\n')
        return barcodeList.reduce((acc, i) => {
            //pour chaque longueur d'instruction possible
            let j = 0, tab, found = false
            while (j <= i.length && !found) {
                j++
                tab = i.match(new RegExp(`.{1,${j}}`, "g")) || [];
                found = tab.reduce((acc, k) => {
                    if (!acc.found) return acc
                    let tmp = true
                    for (let l = 0; l < k.length; l++) {
                        if (k[l] !== acc.val[l]) {
                            if (k[l] !== "?") {
                                if (acc.val[l] === "?") {
                                    let t = acc.val.split("")
                                    t[l] = k[l]
                                    acc.val = t.join("")
                                } else {
                                    tmp = false
                                }
                            }
                        }
                    }
                    return {val: acc.val, found: tmp}
                }, {val: tab[0], found: true}).found
            }
            return j + acc
        }, 0)
    }

    compute2(input: string): any {
        const barcodeList = input.split('\n').join('').split("\n")
        return barcodeList.reduce((acc, i) => {
            //pour chaque longueur d'instruction possible
            let j = 0, tab, found = false
            while (j <= i.length && !found) {
                j++
                tab = i.match(new RegExp(`.{1,${j}}`, "g")) || [];
                found = tab.reduce((acc, k) => {
                    if (!acc.found) return acc
                    let tmp = true
                    for (let l = 0; l < k.length; l++) {
                        if (k[l] !== acc.val[l]) {
                            if (k[l] !== "?") {
                                if (acc.val[l] === "?") {
                                    let t = acc.val.split("")
                                    t[l] = k[l]
                                    acc.val = t.join("")
                                } else {
                                    tmp = false
                                }
                            }
                        }
                    }
                    return {val: acc.val, found: tmp}
                }, {val: tab[0], found: true}).found
            }
            return j + acc
        }, 0)
    }

}