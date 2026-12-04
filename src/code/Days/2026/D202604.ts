import {DaySolver} from "../../DaySolver.ts";

export class D202604 extends DaySolver {
    compute1(input: string): any {
        const barcodeList = input.split('\n')
        return barcodeList.reduce((acc, i)=> {
            let res = 0

            //pour chaque longueur d'instruction possible
            for (let j = 1; j<= i.length; j++){
                const mask = i.slice(0,j).replaceAll("?",'.')
                const iEx = i + mask.slice(mask.length - (maski.length % mask.length), mask.length)
                console.log(i, mask, iEx)
            }

            return res + acc
        } , 0)


    }

    compute2(input: string): any {
        return input
    }

}