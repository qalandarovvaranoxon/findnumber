function findnumber(){
let robot;
robot = Math.round(10*(Math.random()));
let number;
number = Number(document.getElementById("number").value);
if (number == robot) {
  document.getElementById('result').innerHTML = "Natija: Yutdingiz";
  document.getElementById('you').innerHTML = `Siz o'ylagan son: ${number}`;
  document.getElementById('robot').innerHTML = `Robot o'ylagan son: ${robot}`;
  document.getElementById('result').style.backgroundColor = 'green';
}else{
  document.getElementById('result').innerHTML = "Natija: Yutqazdingiz";
  document.getElementById('you').innerHTML = `Siz o'ylagan son: ${number}`;
  document.getElementById('robot').innerHTML = `Robot o'ylagan son: ${robot}`;
  document.getElementById('result').style.backgroundColor = 'red';
}
}
