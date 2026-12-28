function clock(seconds) {
  const n = Math.max(0, Math.ceil(seconds));
  return [Math.floor(n / 60), n % 60].map(x => String(x).padStart(2,'0')).join(':');
}
function score(items, answers) {
  return items.reduce((sum, item, i) => sum + Number(answers[i] === item[2]), 0);
}
if (typeof module !== 'undefined') module.exports = {clock, score};
