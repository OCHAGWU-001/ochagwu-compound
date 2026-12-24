function ledgerTotals(entries){let pledged=0,paid=0;for(const e of entries){const ms=String(e).match(/\d[\d,]*/g);const n=ms?parseInt(ms[ms.length-1].replace(/,/g,'')):0;if(/paid/i.test(e))paid+=n;else pledged+=n;}return{pledged,paid,outstanding:Math.max(0,pledged-paid)};}
function safeWord(dateStr){const words=['mango','kura','zuma','baobab','suya','dodo','kuli','palm'];let h=0;for(const c of dateStr)h=(h*31+c.charCodeAt(0))>>>0;return words[h%words.length]+'-'+(h%90+10);}
function missedCheckins(members,checked){return members.filter(m=>!checked.includes(m));}
if(typeof module!=='undefined')module.exports={ledgerTotals,missedCheckins,safeWord};
