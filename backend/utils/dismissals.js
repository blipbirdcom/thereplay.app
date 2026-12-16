function isDismissalType(type) {
  const normalized = String(type || '').toLowerCase().replace(/[\s_-]/g, '');
  return ['redcard', 'yellowredcard', 'secondyellow', 'secondyellowcard'].includes(normalized);
}

module.exports = { isDismissalType };
