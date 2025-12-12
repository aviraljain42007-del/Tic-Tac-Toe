let btn = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let winmsg = document.querySelector(".you.hide");
let turn0 = true;
let win_patterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let draw = () => {
  for (let b of btn) {
    b.disabled = true;
  }
  winmsg.classList.remove("hide");
  winmsg.innerText = "Oh! It is a draw";
};
let check_winner = () => {
  for (let p of win_patterns) {
    let pos1v = btn[p[0]].innerText;
    let pos2v = btn[p[1]].innerText;
    let pos3v = btn[p[2]].innerText;

    if (pos1v != "" && pos2v != "" && pos3v != "") {
      if (pos1v === pos2v && pos2v === pos3v) {
        for (let b of btn) {
          b.disabled = true;
        }
        winmsg.classList.remove("hide");
        winmsg.innerText = `Congratulation the winner is ${pos2v}`;
        return;
      }else{
        
      }
    }
  }
};
btn.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "o";
      turn0 = false;
    } else {
      box.style.color ="white";
      box.innerText = "x";
      turn0 = true;
    }
    box.disabled = true;
    check_winner();
  });
});

reset.addEventListener("click", () => {
  turn0 = true;
  winmsg.classList.add("hide");
  for (let b of btn) {
    b.disabled = false;
  }

  for (let p of win_patterns) {
    btn[p[0]].innerText = "";
    btn[p[1]].innerText = "";
    btn[p[2]].innerText = "";
  }
});
