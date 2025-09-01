const { decodeTestCase } = require('./decoder');

function lagrangeInterpolation(points, x) {
    let result = 0n;
    const n = points.length;
    
    for (let i = 0; i < n; i++) {
        let term = points[i].y;
        let numerator = 1n;
        let denominator = 1n;
        
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                numerator *= (x - points[j].x);
                denominator *= (points[i].x - points[j].x);
            }
        }
        
        term = term * numerator / denominator;
        result += term;
    }
    
    return result;
}

function solveShamirSecretSharing(decodedData) {
    const { n, k, points } = decodedData;
    
    if (points.length < k) {
        throw new Error(`Not enough points. Need ${k}, have ${points.length}`);
    }
    
    points.sort((a, b) => Number(a.x - b.x));
    const selectedPoints = points.slice(0, k);
    
    console.log(`Using ${selectedPoints.length} points for interpolation:`);
    selectedPoints.forEach(p => console.log(`  (${p.x}, ${p.y})`));
    
    const secret = lagrangeInterpolation(selectedPoints, 0n);
    
    return secret;
}

function solveFromFile(filePath) {
    console.log(`\nSolving ${filePath}:`);
    const decodedData = decodeTestCase(filePath);
    
    if (!decodedData) {
        console.error(`Failed to decode ${filePath}`);
        return null;
    }
    
    const secret = solveShamirSecretSharing(decodedData);
    console.log(`Secret (constant term): ${secret.toString()}`);
    
    return secret;
}

function main() {
    const secret1 = solveFromFile('./testcase1.json');
    const secret2 = solveFromFile('./testcase2.json');
    
    console.log('\n=== FINAL RESULTS ===');
    console.log(`Test Case 1 Secret: ${secret1?.toString() || 'Failed'}`);
    console.log(`Test Case 2 Secret: ${secret2?.toString() || 'Failed'}`);
}

module.exports = { 
    lagrangeInterpolation, 
    solveShamirSecretSharing,
    solveFromFile
};

if (require.main === module) {
    main();
}