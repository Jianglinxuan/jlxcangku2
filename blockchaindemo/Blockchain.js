const Block = require("./Block");
const crypto = require("crypto");

class Blockchain {
  // 初始化区块链，默认包含创世区块
  constructor() {
    this.blockchain = [Block.genesis()]; // 初始化区块链中的第一个区块
    this.difficulty = 3; // 难度值，控制挖矿的生成难度
  }

  // 返回区块链中的所有区块数据 [{0}, {1}, {2}, {3}, ...]
  get() {
    return this.blockchain;
  }

  // 获取区块链中最后一个区块（最新区块）
  get latestBlock() {
    return this.blockchain[this.blockchain.length - 1];
  }

  // 验证哈希是否满足难度要求的函数
  isValidHashDifficulty(hash) {
    for (var i = 0; i < hash.length; i++) {
      if (hash[i] !== "0") {
        break;
      }
    }
    return i >= this.difficulty;
  }

  // 为一个区块计算哈希值
  calculateHashForBlock(block) {
    const { index, previousHash, timestamp, data, nonce } = block;
    return this.calculateHash(index, previousHash, timestamp, data, nonce);
  }

  // 通过指定的参数计算符合难度要求的哈希值
  calculateHash(index, previousHash, timestamp, data, nonce) {
    return crypto
      .createHash("sha256")
      .update(index + previousHash + timestamp + data + nonce)
      .digest("hex");
  }

  // 挖矿方法：创建新区块并添加到链上
  mine(data) {
    const newBlock = this.generateNextBlock(data);
    try {
      this.addBlock(newBlock);
    } catch (error) {
      throw error;
    }
  }

  // 生成下一个区块（执行工作量证明）
  generateNextBlock(data) {
    const nextIndex = this.latestBlock.index + 1;
    const previousHash = this.latestBlock.hash;
    let timestamp = new Date().getTime();
    let nonce = 0;
    let nextHash = this.calculateHash(
      nextIndex,
      previousHash,
      timestamp,
      data,
      nonce
    );
    while (!this.isValidHashDifficulty(nextHash)) {
      nonce = nonce + 1;
      timestamp = new Date().getTime();
      nextHash = this.calculateHash(
        nextIndex,
        previousHash,
        timestamp,
        data,
        nonce
      );
    }

    const nextBlock = new Block(
      nextIndex,
      previousHash,
      timestamp,
      data,
      nextHash,
      nonce
    );

    return nextBlock;
  }

  // 添加区块到链上的方法
  addBlock(newBlock) {
    if (this.isValidNewBlock(newBlock, this.latestBlock)) {
      this.blockchain.push(newBlock);
    } else {
      throw "Error: Invalid Block";
    }
  }

  // 验证新区块是否是链上第一个区块之后的合法区块
  isValidNewBlock(nextBlock, previousBlock) {
    if (previousBlock.index + 1 !== nextBlock.index) {
      return false;
    } else if (previousBlock.hash !== nextBlock.previousHash) {
      return false;
    } else if (this.calculateHashForBlock(nextBlock) !== nextBlock.hash) {
      return false;
    } else if (!this.isValidHashDifficulty(nextBlock.hash)) {
      return false;
    } else {
      return true;
    }
  }

  // 验证整条链条是否合法
  isValidChain(chain) {
    if (JSON.stringify(chain[0]) !== JSON.stringify(Block.genesis())) {
      return false;
    }

    const tempChain = [chain[0]];
    for (let i = 1; i < chain.length; i++) {
      if (this.isValidNewBlock(chain[i], tempChain[i - 1])) {
        tempChain.push(chain[i]);
      } else {
        return false;
      }
    }
    return true;
  }

  // 判断新链是否比当前链更长
  isChainLonger(chain) {
    return chain.length > this.blockchain.length;
  }

  // 替换区块链的方法：用于节点之间同步时保留更长的链
  replaceChain(newChain) {
    if (this.isValidChain(newChain) && this.isChainLonger(newChain)) {
      console.log(
        "Received blockchain is valid. Replacing current blockchain with received blockchain"
      );
      this.blockchain = JSON.parse(JSON.stringify(newChain));
    } else {
      throw new Error("Invalid Chain");
    }
  }
}

module.exports = Blockchain;
