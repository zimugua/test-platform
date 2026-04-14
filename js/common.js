/**
 * common.js — 公用工具库
 * 负责测试结果的存储、读取、清除
 * 所有测试页面和结果页面共同依赖此文件
 */

const STORAGE_KEY = 'quiz_results_v1';

/**
 * 保存测试结果
 * @param {string} testId  测试唯一标识（如 'mental', 'valorant', 'eq'）
 * @param {object} data    {resultKey, resultName, score, detail, ...}
 */
function saveResult(testId, data) {
  const all = getAllResults();
  if (!all[testId]) all[testId] = [];
  all[testId].unshift({
    ...data,
    timestamp: Date.now(),
    time: new Date().toLocaleString('zh-CN'),
  });
  // 每个测试最多保存 10 条历史
  if (all[testId].length > 10) all[testId] = all[testId].slice(0, 10);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

/**
 * 获取某测试的最新结果
 * @param {string} testId
 * @returns {object|null}
 */
function getLatestResult(testId) {
  const all = getAllResults();
  const list = all[testId];
  return list && list.length > 0 ? list[0] : null;
}

/**
 * 获取某测试的所有历史结果
 * @param {string} testId
 * @returns {Array}
 */
function getTestResults(testId) {
  const all = getAllResults();
  return all[testId] || [];
}

/**
 * 获取所有测试的全部结果（扁平列表，按时间排序）
 * @returns {Array}
 */
function getAllResultsFlat() {
  const all = getAllResults();
  const flat = [];
  Object.entries(all).forEach(([testId, list]) => {
    list.forEach(item => flat.push({ testId, ...item }));
  });
  flat.sort((a, b) => b.timestamp - a.timestamp);
  return flat;
}

/**
 * 获取所有测试结果（原始对象）
 * @returns {object}
 */
function getAllResults() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

/**
 * 清除某测试的所有历史
 * @param {string} testId  不传则清除全部
 */
function clearResults(testId) {
  if (testId) {
    const all = getAllResults();
    delete all[testId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

/**
 * 格式化时间戳为可读字符串
 * @param {number} ts
 * @returns {string}
 */
function formatTime(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * 从 URL 查询参数中获取值
 * @param {string} key
 * @returns {string|null}
 */
function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

/**
 * 返回上一页，若无历史则跳主页
 */
function goBack() {
  if (document.referrer) history.back();
  else window.location.href = '../index.html';
}

/**
 * 构建测试配置注册表（可扩展）
 * 新增测试时，在这里添加一条记录
 */
const TEST_REGISTRY = {
  mental: {
    name: '2026 精神状态诊断报告',
    icon: '🧠',
    color: '#6c63ff',
    path: 'tests/mental.html',
  },
  valorant: {
    name: '无畏契约段位测试',
    icon: '⚔️',
    color: '#ff4655',
    path: 'tests/valorant.html',
  },
  eq: {
    name: '情商 (EQ) 测试',
    icon: '💛',
    color: '#f5c518',
    path: 'tests/eq.html',
  },
  // ===== 新增测试在此注册 =====
  // newTest: {
  //   name: '新测试名称',
  //   icon: '🎲',
  //   color: '#22c55e',
  //   path: 'tests/newtest.html',
  // },
};
