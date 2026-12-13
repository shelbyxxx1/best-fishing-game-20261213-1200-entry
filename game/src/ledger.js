export function dayWorth(rows, bonus = 0) { return Math.round(rows.reduce((sum, row) => sum + row.coins, 0) * (1 + bonus)); }
export function summarize(rows, bonus = 0) { return { worth:dayWorth(rows,bonus), kg:rows.reduce((sum,row)=>sum+row.kg,0), best:[...rows].sort((left,right)=>right.kg-left.kg)[0] }; }
export function recordCatch(state, fish, kg) {
  const coins = Math.round(fish.value * (0.65 + kg / fish.kg[1]));
  const row = {name:fish.name,kg,coins}; state.rows.push(row); state.catches++; state.coins += coins;
  const record = state.records[fish.name] || {count:0,best:0}; record.count++; record.best=Math.max(record.best,kg); state.records[fish.name]=record;
  return row;
}
