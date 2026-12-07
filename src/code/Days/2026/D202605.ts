import {DaySolver} from "../../DaySolver.ts";

export class D202605 extends DaySolver {
    compute1(input: string): any {
        const buttons = input.split(" ").map(i => (input: number) => {
            if (i.match(/\[\d]/g)) {
                return input * 10 + Number.parseInt(i[1])
            } else if (i.match(/\[\*\d]/g)) {
                return input * Number.parseInt(i[2])
            } else if (i.match(/\[\/\d]/g)) {
                return Math.floor(input / Number.parseInt(i[2]))
            } else if (i.match(/\[\d->\d]/g)) {
                return Number.parseInt(input.toString().split(i[1]).join(i[4]))
            } else if (i === "[oct]") {
                return Number.parseInt(input.toString(8))
            } else if (i === "[bksp]") {
                return Math.floor(input / 10)
            }
            return 0
        })
        const set: Set<number> = new Set<number>()
        const rec = (value: number, height: number) => {
            set.add(value)
            if (height > 2) return
            buttons.forEach((item) => {
                rec(item(value), height + 1)
            })
        }
        rec(0, 0)
        return Array.from(set).reduce((acc, i) => acc + i)

    }

    compute2(input: string): any {
        const buttons = input.split(" ").map(i => (input: number) => {
            if (i.match(/\[\d]/g)) {
                return input * 10 + Number.parseInt(i[1])
            } else if (i.match(/\[\*\d]/g)) {
                return input * Number.parseInt(i[2])
            } else if (i.match(/\[\/\d]/g)) {
                return Math.floor(input / Number.parseInt(i[2]))
            } else if (i.match(/\[\d->\d]/g)) {
                return Number.parseInt(input.toString().split(i[1]).join(i[4]))
            } else if (i === "[oct]") {
                return Number.parseInt(input.toString(8))
            } else if (i === "[bksp]") {
                return Math.floor(input / 10)
            }
            return 0
        })
        const set: Set<number> = new Set<number>()
        const rec = (value: number) => {
            if (value.toString().length > 4) return
            if (set.has(value)) return;
            set.add(value)
            buttons.forEach((item) => {
                rec(item(value))
            })
        }
        rec(0)
        return Array.from(set).reduce((acc, i) => acc + i)
    }

}