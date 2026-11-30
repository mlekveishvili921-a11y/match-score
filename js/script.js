const homeTeam = 'დინამო';
const awayTeam = 'ტორპედო';
const stadium = "ბორის პაიჭაძის სტადიონი";

let homeGoals = 0;
let awayGoals = 0;
let minute = 0;

console.log('მატჩი იწყება:',homeTeam ,'—' ,awayTeam);
console.log('სტადიონი:',stadium);
console.log(homeTeam,homeGoals, ':' ,awayGoals,awayTeam);

minute = minute + 23;
console.log('წუთი:',minute);
homeGoals = homeGoals + 1;
console.log('გოლი!',homeTeam,homeGoals, ':' ,awayGoals,awayTeam);

minute = minute + 34;
console.log('წუთი:',minute);
awayGoals = awayGoals + 1;
console.log('გოლი!',homeTeam,homeGoals, ':' ,awayGoals,awayTeam);

minute = minute + 29;
console.log('წუთი:',minute);
homeGoals = homeGoals + 1;
console.log('გოლი!',homeTeam,homeGoals, ':' ,awayGoals,awayTeam);

const name = prompt('რა გქვია?');
console.log('გულშემატკივარი:',name);
alert('მადლობა, '+ name +' ,რომ გვიგულშემატკივრე!');

console.log('საბოლოო ანგარიში:',homeTeam,homeGoals, ':' ,awayGoals,awayTeam);

const nextMatch = confirm('გინდა შემდეგი მატჩის შეხსენება?');
console.log('ხვალ 11 საათზე, იბერია 1999 - დილა',nextMatch);



