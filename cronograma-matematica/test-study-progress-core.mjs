import assert from 'node:assert/strict';
import {test} from 'node:test';
import {cleanDays,mergeDays,totals,percent,encodeDays,decodeDays} from './study-progress-core.mjs';
test('sanitizes all 30 days, limits calculus and timer',()=>{
 const one=cleanDays([{day:1,answered:6,graded:5,correct:4,seconds:3600},{day:25,answered:30,graded:20,correct:15,seconds:99999,complete:true}]);
 assert.equal(one.length,30);assert.deepEqual(one[24],{day:25,answered:10,graded:10,correct:10,seconds:10800,complete:true});
 assert.deepEqual(totals(one),{days:1,answered:16,graded:15,correct:14,seconds:14400});
});
test('consolidates devices without counting repeats',()=>{
 const a=[{day:1,answered:6,graded:5,correct:4,seconds:3600},{day:25,answered:10,graded:10,correct:8,seconds:120,complete:true}];
 const b=[{day:1,answered:9,graded:9,correct:7,seconds:1000,complete:true}];
 const merged=mergeDays(a,b);assert.equal(merged[0].correct,7);assert.equal(merged[0].seconds,3600);
 assert.equal(merged[0].complete,true);assert.equal(merged[24].answered,10);assert.deepEqual(mergeDays(merged,[]),merged);
});
test('handles missing and malformed metrics',()=>{
 assert.equal(totals(null).answered,0);
 assert.equal(cleanDays([{day:26,answered:-5,graded:20,correct:10,seconds:NaN}])[25].graded,0);
 assert.equal(percent(7,9),'78%');assert.equal(percent(0,0),'—');
});

test('fixed-size compact data avoids arbitrary text and preserves whole minutes',()=>{
 const encoded=encodeDays([{day:25,answered:12,graded:7,correct:5,seconds:119,complete:true,rawAnswers:['x']}]);
 assert.deepEqual(Object.keys(encoded).sort(),['answered','complete','correct','graded','minutes']);
 assert.equal(encoded.answered.length,30);assert.equal(encoded.answered[24],10);assert.equal(encoded.minutes[24],1);
 assert.deepEqual(decodeDays(encoded)[24],{day:25,answered:10,graded:7,correct:5,complete:true,seconds:60});
});
