// ============================================================
// LAB: JavaScript Event Loop - Sync, Async, Promises
// ============================================================


// ============================================================
// STEP 1: SYNCHRONOUS EXECUTION
// ============================================================
console.log("=== STEP 1: Synchronous Execution ===");

// Subtask 1.1 - Dijalankan berurutan dari atas ke bawah
console.log("A");
console.log("B");
console.log("C");
// Output: A → B → C


// ============================================================
// STEP 2: setTimeout (MACROTASK)
// ============================================================
console.log("\n=== STEP 2: setTimeout (Macrotask) ===");

console.log("Start");

setTimeout(() => {
  console.log("Timeout"); // Macrotask: dijalankan SETELAH semua sync code selesai
}, 0);

console.log("End");
// Output: Start → End → Timeout
// Penjelasan: setTimeout masuk ke Macrotask Queue,
// baru dieksekusi setelah Call Stack kosong.


// ============================================================
// STEP 3: PROMISE (MICROTASK)
// ============================================================
console.log("\n=== STEP 3: Promise (Microtask) ===");

console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise"); // Microtask: dijalankan SEBELUM macrotask
});

console.log("End");
// Output: Start → End → Promise
// Penjelasan: Promise.then() masuk ke Microtask Queue,
// dijalankan setelah sync code selesai tapi sebelum macrotask.


// ============================================================
// STEP 4: MICROTASK vs MACROTASK
// ============================================================
console.log("\n=== STEP 4: Microtask vs Macrotask ===");

console.log("Start");

setTimeout(() => {
  console.log("Timeout"); // Macrotask → antri di belakang
}, 0);

Promise.resolve().then(() => {
  console.log("Promise"); // Microtask → didahulukan dari macrotask
});

console.log("End");
// Output: Start → End → Promise → Timeout
// Urutan prioritas:
// 1. Synchronous code (Call Stack)
// 2. Microtask Queue (Promise.then, queueMicrotask)
// 3. Macrotask Queue (setTimeout, setInterval)


// ============================================================
// STEP 5: ASYNC / AWAIT FLOW
// ============================================================
console.log("\n=== STEP 5: Async/Await ===");

async function test() {
  console.log("1"); // Sync - dijalankan langsung saat test() dipanggil
  await Promise.resolve();
  console.log("2"); // Setelah await → masuk Microtask Queue
}

console.log("3"); // Sync
test();            // Memanggil async function
console.log("4"); // Sync - dijalankan sebelum "2" karena await menjeda eksekusi

// Output: 3 → 1 → 4 → 2
// Penjelasan:
// - "3" → sync, jalan duluan
// - test() dipanggil → "1" sync di dalam fungsi
// - await menjeda fungsi, kontrol kembali ke luar
// - "4" → sync, jalan sebelum await selesai
// - "2" → microtask, jalan setelah Call Stack kosong


// ============================================================
// STEP 6: ADVANCED FLOW CHALLENGE
// ============================================================
console.log("\n=== STEP 6: Advanced Flow Challenge ===");

console.log("A"); // 1. Sync

setTimeout(() => {
  console.log("B"); // 4. Macrotask (terakhir)
}, 0);

Promise.resolve().then(() => {
  console.log("C"); // 3. Microtask (sebelum macrotask)
});

console.log("D"); // 2. Sync

// Output: A → D → C → B
//
// Analisis Event Loop:
// ┌─────────────────────────────────────────┐
// │  Call Stack (Sync)                      │
// │  1. console.log("A")   → cetak A        │
// │  2. setTimeout(...)    → masuk Macrotask│
// │  3. Promise.resolve()  → masuk Microtask│
// │  4. console.log("D")   → cetak D        │
// ├─────────────────────────────────────────┤
// │  Microtask Queue                        │
// │  5. () => console.log("C") → cetak C   │
// ├─────────────────────────────────────────┤
// │  Macrotask Queue                        │
// │  6. () => console.log("B") → cetak B   │
// └─────────────────────────────────────────┘


// ============================================================
// SUMMARY: EVENT LOOP PRIORITY
// ============================================================
console.log("\n=== SUMMARY ===");
console.log("Priority Order:");
console.log("1. Synchronous Code     (Call Stack)");
console.log("2. Microtask Queue      (Promise.then, async/await)");
console.log("3. Macrotask Queue      (setTimeout, setInterval)");