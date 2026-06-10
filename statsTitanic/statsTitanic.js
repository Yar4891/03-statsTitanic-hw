import fs from 'node:fs'

fs.readFile('./Titanic.csv', 'utf-8', (e, data) => {
    if(e) {
        console.log(e);
    }else{
        const arr = data.split('\n');
        arr.shift();
        let fares = 0;

        const stats = {
            1: { sum: 0, count: 0 },
            2: { sum: 0, count: 0 },
            3: { sum: 0, count: 0 }
        };

        for (const line of arr) {
            const cells = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
            fares += +cells[9] || 0;

            const pclass = Number(cells[2]);
            const fare = Number(cells[9]);
            if (!isNaN(fare)) {
                stats[pclass].sum += fare;
                stats[pclass].count++;
            }
        }
        console.log(`Total Fares: ${fares.toFixed(2)}`);
        for (const pclass of [1, 2, 3]) {
            const avg = stats[pclass].sum / stats[pclass].count;
            console.log(`Average Fares Class ${pclass}: ${avg.toFixed(2)}`);
        }
    }
})
