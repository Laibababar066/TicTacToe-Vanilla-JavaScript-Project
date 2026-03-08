let boxes=document.querySelectorAll(".box"); //All boxes 
let reset_btn=document.querySelectorAll("#reset-btn");
const winPatterns=[ //2D array to store win pattern
[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6],
]

let turn0 = true;
let button = document.getElementById("reset-btn");

const updatePlayerMarks = () => {
  const playerX = document.getElementById("playerX").value;
  const playerO = document.getElementById("playerO").value;

  document.getElementById("xName").innerText = playerX || "Player X";
  document.getElementById("oName").innerText = playerO || "Player O";

  if (playerX && playerO) {
    msg.innerText = `Let's play! ${playerX} (X) vs ${playerO} (O) `;
  } else {
    msg.innerText = "Please enter both player names to start the game!";
  }
};


document.getElementById("playerX").addEventListener("input", updatePlayerMarks);
document.getElementById("playerO").addEventListener("input", updatePlayerMarks);

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText !== "") return;

        console.log("THE BOX WAS CLICKED");

        if (turn0) {
            box.innerText = "O";
            box.classList.add("o");
            turn0 = false;
        } else {
            box.innerText = "X";
            box.classList.add("x");
            turn0 = true;
        }

        checkWinner(); // check if anyone won
    });
});

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let posVal1 = boxes[pattern[0]].innerText;
    let posVal2 = boxes[pattern[1]].innerText;
    let posVal3 = boxes[pattern[2]].innerText;

    if (posVal1 !== "" && posVal2 !== "" && posVal3 !== "") {
      if (posVal1 === posVal2 && posVal2 === posVal3) {
        let winnerName = posVal1 === "X" ? document.getElementById("playerX").value || "Player X" : document.getElementById("playerO").value || "Player O";
        document.getElementById("msg").innerText = `🎉 ${winnerName} Wins!`;

        pattern.forEach(index => {
          boxes[index].style.backgroundColor = "#90ee90";
        });

        boxes.forEach(box => box.style.pointerEvents = "none");
        return;
      }
    }
  }

  // Call draw checker after winner check
  checkDraw();
};
const checkDraw = () => {
  let filled = 0;
  boxes.forEach(box => {
    if (box.innerText !== "") filled++;
  });

  if (filled === 9) {
    let msg = document.getElementById("msg").innerText;
    if (msg === "") {
      document.getElementById("msg").innerText = "😮 It's a Draw!";
    }
  }
};


const reset = () => {
    turn0 = true;
    document.getElementById("msg").innerText = "";

    boxes.forEach((box) => {
        box.innerText = ""; // Clear box
        box.classList.remove("x", "o"); // Remove both styles
        box.style.pointerEvents = "auto"; // Allow clicking again
        box.style.backgroundColor = "white"; 
    });
};




