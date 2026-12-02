import { readFile } from 'fs/promises'

interface DataEntry {
    number: number
    count: number
}

const run = async () => {
    const fileData = await readFile("./data/day1.txt")
    const entries = fileData.toString().split('\n')
    const result: DataEntry[] = [];
    entries.forEach(element => {
        const asInt = parseInt(element)
        const existing = result.find(n => n.number === asInt);
        
        if (existing) {
            existing.count++
        }
        else {
            result.push({count: 1, number: asInt})
        }        
    });

    const sortedEntries = result.sort((a, b) => a.count - b.count )
    
    console.log(parseInt(sortedEntries[0].number) * parseInt(sortedEntries[1].number) * parseInt(sortedEntries[2].number))
}

await run();
