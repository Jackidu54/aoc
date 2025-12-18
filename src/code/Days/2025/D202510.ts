import {DaySolver} from "../../DaySolver.ts";
import {Arith, init} from "z3-solver"
import {Z3HighLevel} from "z3-solver/build/high-level";

export class D202510 extends DaySolver {
    compute1(input: string): any {
        class Node {
            constructor(public lightStatus: string) {
            }
        }

        let lights = input.split("\n").map(curr => curr.split('] ')[0].substring(1))
        let buttons = input.split("\n").map(curr => curr.split(' ').slice(1, -1).map(item => item.slice(1, -1).split(",").map(it => parseInt(it))))
        const nodeMap = new Map<string, Node>()

        let val = 0

        for (let i = 0; i < lights.length; i++) {
            const recursiveWalk = (start: Node[], depth: number) => {
                if ((start.some(node => node.lightStatus === lights[i]))) {
                    return depth
                } else {
                    start.forEach(node => nodeMap.set(node.lightStatus, node))
                    const newNodes = start.reduce((acc: Node[], node) => {
                        return [...acc,
                            ...buttons[i].map(button => {
                                let lights = node.lightStatus
                                button.forEach(index => {
                                    lights = lights.substring(0, index) + (lights[index] === "." ? '#' : '.') + lights.substring(index + 1);
                                })
                                if (!nodeMap.has(lights)) {
                                    return new Node(lights)
                                } else return null
                            }).filter(item => item !== null)
                        ]
                    }, [])
                    return recursiveWalk(newNodes.filter((item, idx) => idx === newNodes.findIndex(cmp => cmp.lightStatus === item?.lightStatus)), depth+1)
                }
            }
            nodeMap.clear()
            let currentNode = new Node(lights[i].replace(/./g, "."))
            val += recursiveWalk([currentNode], 0)
        }


        return val
    }

    async compute2(input: string): Promise<any> {

        let joltages = input.split("\n").map(curr => curr.split('{')[1].slice(0,-1).split(",").map(item => parseInt(item)))
        let buttons = input.split("\n").map(curr => curr.split(' ').slice(1, -1).map(item => item.slice(1, -1).split(",").map(it => parseInt(it))))

        // credits to BigBear0812 on github for introduction to Z3 solver

        let z3Init: Z3HighLevel;
        const countMachinePress = async (machineIndex: number): Promise<number> => {

            // Initialize Z3
            if (machineIndex % 100 === 0) z3Init = await init();


            const { Int, Optimize } = z3Init.Context("main");
            const optimizer = new Optimize();

            const variables: any[] = [];
            buttons[machineIndex].forEach((_, index) => {
                const value = Int.const(String.fromCodePoint(index + 97)); // Define a variable name (0 -> a,1 -> b...)
                optimizer.add(value.ge(0));
                variables.push(value);
            });


            joltages[machineIndex].forEach((joltage, vIndex) => {
                let condition: Arith = Int.val(0);
                buttons[machineIndex].forEach((button, bIndex) => {
                    if (button.includes(vIndex))
                        condition = condition.add(variables[bIndex]);
                });
                optimizer.add(condition.eq(Int.val(joltage)));
            });

            let presses = 0

            // Define the sum of all variable in order to minimise it
            const sum = variables.reduce((arith, val) => arith.add(val), Int.val(0));

            // Find the minimal way to reach this sum
            optimizer.minimize(sum);

            // If there is a satisfactory result get it and put it into the result
            if ((await optimizer.check()) == "sat")
                presses = parseInt(optimizer.model().eval(sum).toString());

            return Promise.resolve(presses);
        }

        let val = 0
        for (let i = 0; i< joltages.length; i++) {
            val += await countMachinePress(i)
        }
        return val
    }

}