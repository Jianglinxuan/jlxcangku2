const crypto = require("crypto");

class Block {
  constructor(index, previousHash, timestamp, data, hash, nonce) {
    this.index = index;
    this.previousHash = previousHash.toString();
    this.timestamp = timestamp;
    this.data = data;
    this.hash = hash.toString();
    this.nonce = nonce;
  }

  // 创世区块：使用固定参数，哈希由 sha256(index + previousHash + timestamp + data + nonce) 挖矿得到
  static genesis() {
    return new this(
      0,
      "0",
      1508270000000,
      "Genesis Block",
      "0009f9b788623abefa9e10f62c433482deffbf52a0ec23d633287bfbc90eb1ed",
      161
    );
  }
}

module.exports = Block;
