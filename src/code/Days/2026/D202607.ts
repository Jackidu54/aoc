import {DaySolver} from "../../DaySolver.ts";

abstract class Dependant {
    abstract dependsOn(): string[]

    abstract toPoint(map: Map<string, Point>): Point
}

class Point {
    constructor(public name: string, public x: number, public y: number) {
    }
}

class PointFrom extends Dependant {
    constructor(public name: string, public dx: number, public dy: number, public from: string) {
        super();
    }

    dependsOn(): string[] {
        return [this.from];
    }

    toPoint(map: Map<string, Point>): Point {
        const from = map.get(this.from)!
        return new Point(this.name, from.x + this.dx, from.y + this.dy);
    }
}

class PointBetween extends Dependant {
    constructor(public name: string, public src: string, public dst: string) {
        super();
    }

    dependsOn(): string[] {
        return [this.src, this.dst];
    }

    toPoint(map: Map<string, Point>): Point {
        const src = map.get(this.src)!
        const dst = map.get(this.dst)!
        return new Point(this.name, (src.x + dst.x)/2, (src.y + dst.y)/2);
    }
}

export class D202607 extends DaySolver {


    compute1(input: string): any {


        const ptMap = new Map<string, Point>
        const rebus: Dependant[] = []
        input.split('\n')
            .forEach(i => {
                let m = i.match(/^(\w*) is at (\d+),(\d+)$/)
                if (m) {
                    ptMap.set(m[1], new Point(m[1], Number.parseInt(m[2]), Number.parseInt(m[3])))
                }
                m = i.match(/^(\w*) is ([+-]\d+),([+-]\d+) from (\w*)$/)
                if (m) {
                    rebus.push(new PointFrom(m[1], Number.parseInt(m[2]), Number.parseInt(m[3]), m[4]))
                }
                m = i.match(/^(\w*) is between (\w*) and (\w*)$/)
                if (m) {
                    rebus.push(new PointBetween(m[1], m[2], m[3]))
                }
            })

        while (!ptMap.has("SHOVEL")){
            const ptidx = rebus.findIndex(i => i.dependsOn().every(j => ptMap.has(j)))!
            const pt = rebus[ptidx]
            rebus.splice(ptidx,1)
            const newPt = pt.toPoint(ptMap)
            ptMap.set(newPt.name, newPt)
        }

        return ptMap.get("SHOVEL")

    }

    compute2(input: string): any {
        const ptMap = new Map<string, Point>
        const rebus: Dependant[] = []
        input.split('\n')
            .forEach(i => {
                let m = i.match(/^(\w*) is at (\d+),(\d+)$/)
                if (m) {
                    ptMap.set(m[1], new Point(m[1], Number.parseInt(m[2]), Number.parseInt(m[3])))
                }
                m = i.match(/^(\w*) is ([+-]\d+),([+-]\d+) from (\w*)$/)
                if (m) {
                    rebus.push(new PointFrom(m[1], Number.parseInt(m[2]), Number.parseInt(m[3]), m[4]))
                }
                m = i.match(/^(\w*) is between (\w*) and (\w*)$/)
                if (m) {
                    rebus.push(new PointBetween(m[1], m[2], m[3]))
                }
            })

        while (!ptMap.has("X")){
            const ptidx = rebus.findIndex(i => i.dependsOn().every(j => ptMap.has(j)))!
            console.log(ptidx, rebus)
            const pt = rebus[ptidx]
            rebus.splice(ptidx,1)
            const newPt = pt.toPoint(ptMap)
            ptMap.set(newPt.name, newPt)
        }

        return ptMap.get("X")
    }

}