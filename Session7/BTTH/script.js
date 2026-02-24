let namePlayer = [];
let goalPlayer = [];

const addPlayer = (name, goal) => {
  name = prompt(` Nhập tên cầu thủ`);
  namePlayer.push(name);
  goal = Number(prompt(` Số bàn thắng`));
  goalPlayer.push(goal);
  console.log(` Đã thêm cầu thủ`);
};

const showSquad = () => {
  for (let i in namePlayer) {
    console.log(`${i + 1}. ${namePlayer[i]} - ${goalPlayer} bàn`);
  }
};

let getTotalGoals = function () {
  for (let i = 0; i < goalPlayer.length; i++) {
    let totalGoals = (goalPlayer += i);
  }
};

addPlayer();
showSquad();
