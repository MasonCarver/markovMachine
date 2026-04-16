/** Textual markov chain generator */

class MarkovMachine {
  /** build markov machine; read in text.*/

  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter((c) => c !== "");
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */

  makeChains() {
    this.chains = {};

    for (let i = 0; i < this.words.length; i++) {
      let curr = this.words[i];
      let next = this.words[i + 1];

      if (!this.words[i + 1]) {
        next = null;
      }
      if (!this.chains[curr]) {
        this.chains[curr] = [next];
      } else {
        this.chains[curr].push(next);
      }
    }
  }

  /** return random text from chains */

  makeText(numWords = 100) {
    let keys = Object.keys(this.chains);
    let curr = keys[Math.floor(Math.random() * keys.length)];

    let output = [];

    while (output.length < numWords && curr !== null) {
      output.push(curr);

      let nextWords = this.chains[curr];
      let next = nextWords[Math.floor(Math.random() * nextWords.length)];

      curr = next;
    }

    return output.join(" ");
  }
}

module.exports = MarkovMachine;
