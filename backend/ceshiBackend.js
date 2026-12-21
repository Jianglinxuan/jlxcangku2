/**
 * 业务后端冒烟测试：依次验证健康检查、节点巡检、账本读取接口
 * 运行前请确保 3 个区块链节点与 backend 服务已启动
 */
const jichuDizhi = 'http://127.0.0.1:4000';

async function qingqiu(lujing) {
  const xiangying = await fetch(`${jichuDizhi}${lujing}`);
  const wenben = await xiangying.text();
  let shuju = null;
  try {
    shuju = JSON.parse(wenben);
  } catch (err) {
    shuju = wenben;
  }
  if (!xiangying.ok) {
    throw new Error(`${lujing} 请求失败：${xiangying.status}`);
  }
  return shuju;
}

(async () => {
  console.log('=== 业务后端冒烟测试 ===');
  const jiankang = await qingqiu('/api/jiankang');
  console.log('健康检查:', jiankang);

  const zhuangtai = await qingqiu('/api/jiedian/zhuangtai');
  console.log('全网一致:', zhuangtai.quanwangYizhi);
  zhuangtai.jiedianLiebiao.forEach((xiang) => {
    console.log(
      `  [${xiang.juese}] ${xiang.zaixian ? '在线' : '离线'} | 块高 ${xiang.blockCount ?? '-'} | 校验 ${xiang.valid ? '通过' : '异常'}`
    );
  });

  const qukuai = await qingqiu('/api/jiedian/qukuai');
  console.log('账本来源:', qukuai.laiyuanMingcheng, '| 块数:', qukuai.qukuaiLiebiao.length);
  console.log('=== 测试完成 ===');
})().catch((err) => {
  console.error('测试失败:', err.message);
  process.exit(1);
});
