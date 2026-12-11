function printDuplicateChars(str) {
  const freqMap = new Map();
  for (const ch of str) {
    freqMap.set(ch, (freqMap.get(ch) ?? 0) + 1);
  }
  let hasDuplicate = false;
  for (const [ch, count] of freqMap) {
    if (count > 1) {
      console.log(`${ch}: ${count}`);
      hasDuplicate = true;
    }
  }

  if (!hasDuplicate) {
    console.log("No duplicate characters");
  }
}

printDuplicateChars("Programming");
