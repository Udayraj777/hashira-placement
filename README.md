# Hashira Placements Assignment - Shamir's Secret Sharing

## Problem Statement
Implement Shamir's Secret Sharing algorithm to find the constant term (secret) of a polynomial given roots in different numerical bases.

## Solution Architecture

### Files Structure
```
├── decoder.js          # Extracts and converts x,y values from JSON
├── formula.js           # Implements Lagrange interpolation  
├── testcase1.json       # First test case input
├── testcase2.json       # Second test case input
└── decoded_values.json  # Exported decoded values (generated)
```

### Core Components

#### 1. `decoder.js`
- **Purpose**: Converts values from different bases to decimal and extracts (x,y) coordinate pairs
- **Key Function**: `convertToDecimal(value, base)` - Handles conversion from any base (2-16) to decimal using BigInt for large numbers
- **Export**: `decodeTestCase(filePath)` returns decoded points ready for interpolation

#### 2. `formula.js` 
- **Purpose**: Implements Shamir's Secret Sharing using Lagrange interpolation
- **Key Function**: `lagrangeInterpolation(points, x)` - Reconstructs polynomial and evaluates at x=0
- **Import**: Uses decoder module to get (x,y) points from JSON files

## Algorithm Explanation

### Shamir's Secret Sharing Process:
1. **Input Parsing**: Read JSON with n roots and k minimum threshold
2. **Base Conversion**: Convert each value from its specified base to decimal
3. **Point Extraction**: Create (x,y) pairs where x=key, y=converted_value
4. **Lagrange Interpolation**: Use k points to reconstruct the original polynomial
5. **Secret Recovery**: Evaluate polynomial at x=0 to get the constant term

### Mathematical Foundation:
- Uses Lagrange interpolation formula: `L(x) = Σ(yi * Π((x-xj)/(xi-xj)))`
- Evaluating at x=0 gives us the constant term (the secret)
- Requires minimum k points to reconstruct a polynomial of degree k-1

## Results

| Test Case | Secret Value |
|-----------|--------------|
| Test Case 1 | **3** |
| Test Case 2 | **-6290016743746469796** |

## How to Run

### Run Complete Solution:
```bash
node formula.js
```

### Run Decoder Only:
```bash
node decoder.js
```

### Expected Output:
```
Solving ./testcase1.json:
n=4, k=3
Points (x, y): (1,4), (2,7), (3,12)
Secret (constant term): 3

Solving ./testcase2.json:
n=10, k=7
[10 decoded points listed]
Secret (constant term): -6290016743746469796
```

## Technical Implementation Details

- **BigInt Support**: Handles large numbers without precision loss
- **Base Conversion**: Supports bases 2-16 with proper digit validation
- **Error Handling**: Validates input and provides meaningful error messages
- **Modular Design**: Separate concerns for decoding and mathematical computation

## Manual Verification (Test Case 1)
- Points: (1,4), (2,7), (3,12)
- Using Lagrange interpolation for polynomial f(x) = ax² + bx + c
- f(0) = c = 3 