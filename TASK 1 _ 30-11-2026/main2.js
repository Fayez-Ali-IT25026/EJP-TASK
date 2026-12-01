function staircase(n) {
    for (let i = 1; i <= n; i++) {
        console.log(' '.repeat(n - i) + '#'.repeat(i));
    }
}

function main() {
    const n = parseInt(require('fs').readFileSync(0, 'utf8').trim());
    staircase(n);
}

main();