const fs = require('fs');

function convertToDecimal(value, base) {
    let result = 0n;
    const digits = '0123456789abcdef';
    const bigBase = BigInt(base);
    
    for (let i = 0; i < value.length; i++) {
        const char = value[i].toLowerCase();
        const digit = digits.indexOf(char);
        if (digit === -1 || digit >= base) {
            throw new Error(`Invalid digit '${char}' for base ${base}`);
        }
        result = result * bigBase + BigInt(digit);
    }
    
    return result;
}

function decodeTestCase(filePath) {
    try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        const n = data.keys.n;
        const k = data.keys.k;
        
        const points = [];
        
        console.log(`\nDecoding ${filePath}:`);
        console.log(`n=${n}, k=${k}`);
        console.log('Points (x, y):');
        
        for (let i = 1; i <= n; i++) {
            if (data[i.toString()]) {
                const base = parseInt(data[i.toString()].base);
                const value = data[i.toString()].value;
                const y = convertToDecimal(value, base);
                const point = { x: BigInt(i), y: y };
                points.push(point);
                
                console.log(`  (${i}, ${y.toString()}) - from base ${base}: "${value}"`);
            }
        }
        
        return {
            n,
            k,
            points
        };
    } catch (error) {
        console.error(`Error reading ${filePath}:`, error.message);
        return null;
    }
}

function decodeAllTestCases() {
    const testCase1 = decodeTestCase('./testcase1.json');
    const testCase2 = decodeTestCase('./testcase2.json');
    
    const results = {
        testCase1,
        testCase2
    };
    
    fs.writeFileSync('./decoded_values.json', JSON.stringify(results, (key, value) => 
        typeof value === 'bigint' ? value.toString() : value, 2));
    
    console.log('\nDecoded values exported to decoded_values.json');
    
    return results;
}

module.exports = { 
    convertToDecimal, 
    decodeTestCase, 
    decodeAllTestCases 
};

if (require.main === module) {
    decodeAllTestCases();
}