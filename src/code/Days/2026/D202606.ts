import {DaySolver} from "../../DaySolver.ts";

export class D202606 extends DaySolver {
    compute1(input: string): any {

        const connexions = new Map<number, number[]>
        const addconn = (src: number, dest: number) => {
            connexions.has(src) ? connexions.get(src)!.push(dest) : connexions.set(src, [dest])
            connexions.has(dest) ? connexions.get(dest)!.push(src) : connexions.set(dest, [src])
        }
        //liste de toutes les connexions
        input.split('\n').forEach(line => {
            const exploded = line.split("-")
            exploded[1].split(',').forEach(item => addconn(Number.parseInt(item), Number.parseInt(exploded[0])))
        })

        const corners: number[] = []
        connexions.forEach((val, key) => val.length === 2 ? corners.push(key) : undefined)

        const visited = new Set<number>()

        const rec = (from: number[]) => {
            from.forEach(i => visited.add(i))
            if (from.reduce((acc, i) => acc + (corners.includes(i) ? 1 : 0), 0) === 2) return from
            const next = from.reduce((acc, i) => new Set([...acc, ...connexions.get(i)!.filter(j => !visited.has(j))]), new Set<number>)
            return rec(Array.from(next))
        }
        const diag = rec([corners[0]])

        let curr = diag.find(i => corners.includes(i))!
        for (let i = 0; i < diag.length / 2 - 1; i++) {
            const interm = connexions.get(curr)!.find(j => !visited.has(j))!
            visited.add(interm)
            curr = connexions.get(interm)!.find(j => visited.has(j) && j !== curr)!
        }

        return curr

    }

    compute2(input: string): any {
        const connexions = new Map<number, number[]>
        const addconn = (src: number, dest: number) => {
            connexions.has(src) ? connexions.get(src)!.push(dest) : connexions.set(src, [dest])
            connexions.has(dest) ? connexions.get(dest)!.push(src) : connexions.set(dest, [src])
        }
        //liste de toutes les connexions
        input.split('\n').forEach(line => {
            const exploded = line.split("-")
            exploded[1].split(',').forEach(item => addconn(Number.parseInt(item), Number.parseInt(exploded[0])))
        })

        const corners: number[] = []
        connexions.forEach((val, key) => val.length === 2 ? corners.push(key) : undefined)

        const distanceFrom = (from: number, to: number) => {
            const visited = new Set<number>()
            const rec = (from: number[], distance: number) => {
                from.forEach(i => visited.add(i))
                if (from.includes(to)) return distance
                const next = from.reduce((acc, i) => new Set([...acc, ...connexions.get(i)!.filter(j => !visited.has(j))]), new Set<number>)
                return rec(Array.from(next), distance + 1)
            }
            return rec([from], 0)
        }

        const d1 = distanceFrom(1, 2026)
        const d2 = distanceFrom(2, 2026)
        const d3 = distanceFrom(3, 2026)
        const d4 = distanceFrom(corners[0], 2026)

        const pointsAccessibles = (x0: number, y0: number, dist: number) => {
            const points = [];
            for (let dx = -dist; dx <= dist; dx++) {
                const reste = dist - Math.abs(dx);
                points.push({x: x0 + dx, y: y0 + reste});
                if (reste !== 0) {
                    points.push({x: x0 + dx, y: y0 - reste});
                }
            }
            return new Set(points.map(i => i.x + "," + i.y));
        }

        const poscorner = Array.from(pointsAccessibles(47, 30, distanceFrom(1, corners[0]))
            .intersection(pointsAccessibles(29, 59, distanceFrom(2, corners[0])))
            .intersection(pointsAccessibles(56, 35, distanceFrom(3, corners[0]))))[0].split(',').map(i => Number.parseInt(i))
        return pointsAccessibles(47, 30, d1).intersection(pointsAccessibles(29, 59, d2)).intersection(pointsAccessibles(56, 35, d3).intersection(pointsAccessibles(poscorner[0],poscorner[1],d4)))
    }

}