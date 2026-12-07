'use strict';
const BATCH_KEY='educa2-batch';
function batchGet(){try{return JSON.parse(storage.get(BATCH_KEY)||'[]')}catch(e){return []}}
function batchAdd(item){const q=batchGet();q.push(item);storage.set(BATCH_KEY,JSON.stringify(q));return q}
function batchClear(){storage.set(BATCH_KEY,'[]')}
