const Blockchain = require("./Blockchain.js");
const P2p = require("./P2p.js");

console.log("************ P2P 网络测试 ************");

const blockchain1 = new Blockchain();
const blockchain2 = new Blockchain();
const node1 = new P2p(blockchain1);
const node2 = new P2p(blockchain2);

const PORT1 = 6001;
const PORT2 = 6002;

node1.startServer(PORT1);
node2.startServer(PORT2);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

(async () => {
  await wait(200);
  node1.connectToPeer("localhost", PORT2);
  await wait(300);

  console.log("\n节点1 连接数:", node1.peers.length);
  console.log("节点2 连接数:", node2.peers.length);

  console.log("\n节点1 挖矿：测试区块");
  blockchain1.mine("测试区块");
  node1.broadcastLatest();
  await wait(500);

  console.log("节点1 区块数:", blockchain1.get().length);
  console.log("节点2 区块数:", blockchain2.get().length);

  console.log("\n节点2 挖矿：第二个区块");
  blockchain2.mine("第二个区块");
  node2.broadcastLatest();
  await wait(500);

  console.log("节点1 区块数:", blockchain1.get().length);
  console.log("节点2 区块数:", blockchain2.get().length);
  console.log("两节点链是否一致:", blockchain1.get().length === blockchain2.get().length);

  node1.closeConnection();
  node2.closeConnection();
  process.exit(0);
})().catch((err) => {
  console.error("P2P 测试失败:", err);
  node1.closeConnection();
  node2.closeConnection();
  process.exit(1);
});
