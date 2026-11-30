function aVeryBigSum(ar) {
    return ar.reduce((sum, num) => sum + num, 0);
}

function main() {
    const lines = require('fs').readFileSync(0, 'utf8').trim().split('\n');
    const n = parseInt(lines[0]);
    const ar = lines[1].split(' ').map(Number);
    console.log(aVeryBigSum(ar));
}

main();