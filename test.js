console.log("Running tests...");
const assert = require('assert');

// Intentional failure
try {
    assert.strictEqual(1 + 1, 3); // Ini salah!
    console.log("✓ Test passed!");
    process.exit(0);
} catch (error) {
    console.log("✗ Test failed!");
    process.exit(1);
}
