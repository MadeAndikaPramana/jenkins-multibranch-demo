console.log("Running tests...");
const assert = require('assert');

// Simple test
try {
    assert.strictEqual(1 + 1, 2);
    console.log("✓ Test passed!");
    process.exit(0);
} catch (error) {
    console.log("✗ Test failed!");
    process.exit(1);
}
