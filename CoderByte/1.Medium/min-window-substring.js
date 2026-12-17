function MinWindowSubstring2(strArr) {
  const n = strArr[0];
  const k = strArr[1];

  const kRef = new Map();
  k.split("").forEach((char) => {
    if (!kRef.has(char)) {
      kRef.set(char, 0);
    }
    kRef.set(char, kRef.get(char) + 1);
  });

  const isValidWindow = (ref) => {
    if (ref.size != kRef.size) {
      return false;
    }

    let isValid = true;

    kRef.forEach((count, char) => {
      if (ref.get(char) < count) {
        isValid = false;
      }
    });

    return isValid;
  };

  let [left, start, end] = [0, 0, -1];
  let minLength = Infinity;
  const memory = new Map();

  for (let right = 0; right < n.length; right++) {
    const char = n[right];

    if (k.indexOf(char) >= 0) {
      if (!memory.has(char)) {
        memory.set(char, 0);
      }
      memory.set(char, memory.get(char) + 1);

      while (isValidWindow(memory)) {
        const length = right - (left - 1);
        if (length < minLength) {
          minLength = length;
          start = left;
          end = right;
        }

        const leftChar = n[left];
        if (memory.has(leftChar)) {
          if (memory.get(leftChar) > 1) {
            memory.set(leftChar, memory.get(leftChar) - 1);
          } else {
            memory.delete(leftChar);
          }
        }

        left++;
      }
    }
  }

  return n.substring(start, end + 1);
}

function MinWindowSubstring1(strArr) {
  const n = strArr[0];
  const k = strArr[1];

  const kRef = new Map();
  k.split("").forEach((char) => {
    if (!kRef.has(char)) {
      kRef.set(char, 0);
    }
    kRef.set(char, kRef.get(char) + 1);
  });

  let [start, end] = [0, -1];
  let minLength = Infinity;
  const memory = new Map();

  for (let right = 0; right < n.length; right++) {
    const char = n[right];

    if (k.indexOf(char) >= 0) {
      if (k.indexOf(char) >= 0) {
        memory.set(right, new Map(k.split("").map((v) => [v, 0])));

        memory.forEach((ref, pos) => {
          let count = 0;
          ref.forEach((vCount) => (count += vCount));

          if (count < k.length && ref.get(char) < kRef.get(char)) {
            ref.set(char, ref.get(char) + 1);

            count = 0;
            ref.forEach((vCount) => (count += vCount));

            if (count == k.length) {
              const length = right - (pos - 1);
              if (length < minLength) {
                minLength = length;
                start = pos;
                end = right;
              }
            }
          }
        });
      }
    }
  }

  return n.substring(start, end + 1);
}

const input = ["bacffa", "aff"];

console.log(MinWindowSubstring1(input));

console.log(MinWindowSubstring2(input));
