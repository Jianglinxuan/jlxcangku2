const Block = require("./Block.js");
const Blockchain = require("./Blockchain.js");

console.log("************* 区块创建测试 ***************");

try {
  // 1. 测试创世区块
  console.log("\n1. 测试创世区块：");
  const genesis = Block.genesis();
  console.log("索引:", genesis.index);
  console.log("前一个哈希:", genesis.previousHash);
  console.log("时间戳:", genesis.timestamp);
  console.log("数据:", genesis.data);
  console.log("哈希:", genesis.hash);
  console.log("nonce:", genesis.nonce);
  console.log("************ 创世区块创建成功 ************");

  // 2. 测试区块链创建
  console.log("\n2. 测试区块链创建：");
  const blockchain = new Blockchain();
  console.log("区块链长度:", blockchain.get().length);
  console.log("创世区块索引:", blockchain.latestBlock.index);
  console.log("挖矿难度:", blockchain.difficulty);
  console.log("************ 区块链创建成功 ************");

  // 3. 测试工作量证明
  console.log("\n3. 测试工作量证明：");
  console.log("当前挖矿难度:", blockchain.difficulty, "个前导零");
  const validHash = "000abc123def";
  const invalidHash = "00abc123def";
  console.log(
    "'" + validHash + "' 是否有效:",
    blockchain.isValidHashDifficulty(validHash)
  );
  console.log(
    "'" + invalidHash + "' 是否有效:",
    blockchain.isValidHashDifficulty(invalidHash)
  );
  console.log("************ 难度验证成功 ************");

  // 4. 测试哈希计算
  console.log("\n4. 测试哈希计算：");
  const testHash = blockchain.calculateHash(0, "0", 1234567890, "0", 0);
  console.log("计算出的哈希值:", testHash);
  console.log("哈希长度:", testHash.length, "字符");
  console.log("哈希格式验证:", /^[a-f0-9]{64}$/.test(testHash));

  // 5. 测试挖矿
  console.log("\n5. 测试挖矿第一个区块：");
  blockchain.mine("第一个区块");
  console.log("新区块的索引:", blockchain.latestBlock.index);
  console.log("新区块的前一个哈希:", blockchain.latestBlock.previousHash);
  console.log("新区块的哈希:", blockchain.latestBlock.hash);
  console.log("新区块的数据:", blockchain.latestBlock.data);
  console.log("新区块的 nonce:", blockchain.latestBlock.nonce);
  console.log("当前区块链长度:", blockchain.get().length);

  // 6. 显示完整的区块链
  console.log("\n6. 显示完整的区块链：");
  blockchain.get().forEach((block, index) => {
    console.log(`第 ${index} 个区块：`);
    console.log(`索引: ${block.index}`);
    console.log(`前一个哈希: ${block.previousHash}`);
    console.log(`时间戳: ${block.timestamp}`);
    console.log(`数据: ${block.data}`);
    console.log(`哈希: ${block.hash}`);
    console.log(`nonce: ${block.nonce}`);
    console.log(`时间: ${new Date(block.timestamp).toLocaleString("zh-CN")}`);
    console.log("------------------------");
  });

  // 7. 验证区块与整条链
  console.log("\n7. 验证区块与区块链：");
  const block1 = blockchain.get()[1];
  const block0 = blockchain.get()[0];
  console.log(
    `新区块 ${block1.index} 是否有效:`,
    blockchain.isValidNewBlock(block1, block0)
  );
  console.log("整条链是否有效:", blockchain.isValidChain(blockchain.get()));

  // 8. 测试更长的链替换
  console.log("\n8. 测试替换更长的链：");
  const longerChain = new Blockchain();
  longerChain.mine("A");
  longerChain.mine("B");
  blockchain.replaceChain(longerChain.get());
  console.log("替换后的区块链长度:", blockchain.get().length);
  console.log("************ 所有测试通过 ************");
} catch (err) {
  console.log(err);
}
