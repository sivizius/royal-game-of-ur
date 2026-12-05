let dice = 0;
let turn = "lhs";

const lhs_fields = ["L1", "L2", "L3", "L4", "5", "6", "7", "8", "9", "10", "11", "12", "L13", "L14"]
const rhs_fields = ["R1", "R2", "R3", "R4", "5", "6", "7", "8", "9", "10", "11", "12", "R13", "R14"]

function try_move_piece(self) {
  let my_side = self.innerText == "L" ? "lhs" : "rhs";
  if (my_side != turn) {
    return "It’s " + (turn == "lhs" ? "left" : "right") + " side’s turn";
  } else if (dice > 0) {
    let fields = self.innerText == "L" ? lhs_fields : rhs_fields;
    let next = 0;
    if (self.parentElement.className == "start") {
      next = dice - 1;
    } else {
      let index = fields.indexOf(self.parentElement.id);
      if (index >= 0) {
        next = index + dice;
      } else {
        return "Piece is already home! Choose a different piece, " + (turn == "lhs" ? "left" : "right") + " side!";
      }
    }
    if (next == fields.length) {
      return null;
    } else if (next < fields.length) {
      let parent = document.getElementById(fields[next]);
      if (parent.children.length > 0) {
        if (parent.className == "safespace") {
          return "Safespace is already occupied! Choose a different piece, " + (turn == "lhs" ? "left" : "right") + " side!";
        } else if (parent.children[0].className == turn) {
          return"Cannot take your own pice! Choose a different piece, " + (turn == "lhs" ? "left" : "right") + " side!";
        } else {
          return [true, parent];
        }
      } else {
        return [false, parent];
      }
    } else {
        return "Cannot move this piece home! Choose a different piece, " + (turn == "lhs" ? "left" : "right") + " side!";
    }
  } else {
    return "Roll the dice first, " + (turn == "lhs" ? "left" : "right") + " side!";
  }
}

function move_piece(self) {
  let result = try_move_piece(self);
  if (result == null) {
    document.getElementById(turn).children[1].appendChild(self);
    dice = 0;
    turn = turn == "lhs" ? "rhs" : "lhs";
    document.getElementById("message").innerText = (turn == "lhs" ? "Right" : "Left") + " side brought one piece home. It’s " + (turn == "lhs" ? "left" : "right") + " side’s turn now!";
    document.getElementById("dice").title = "Please roll the dice, " + (turn == "lhs" ? "left" : "right") + " side!";
  } else if ((typeof result) == "string") {
    document.getElementById("message").innerText = result;
  } else {
    if (result[0]) {
      document.getElementById(self.innerText == "L" ? "rhs" : "lhs").children[0].appendChild(result[1].children[0]);
      result[1].appendChild(self);
      dice = 0;
      turn = turn == "lhs" ? "rhs" : "lhs";
      document.getElementById("message").innerText = "It’s " + (turn == "lhs" ? "left" : "right") + " side’s turn now!";
      document.getElementById("dice").title = "Please roll the dice, " + (turn == "lhs" ? "left" : "right") + " side!";
    } else {
      result[1].appendChild(self);
      dice = 0;
      if (result[1].className != "safespace") {
        turn = turn == "lhs" ? "rhs" : "lhs";
        document.getElementById("message").innerText = "It’s " + (turn == "lhs" ? "left" : "right") + " side’s turn now!";
      } else {
        document.getElementById("message").innerText = "It’s still " + (turn == "lhs" ? "left" : "right") + " side’s turn!";
      }
      document.getElementById("dice").title = "Please roll the dice, " + (turn == "lhs" ? "left" : "right") + " side!";
    }
  }
}

function roll_dice() {
  if (dice == 0) {
    let random = Math.floor(Math.random() * 16);
    dice = 0;
    for (let index = 0; index < 4; index++) {
      let die = document.getElementById("die" + index);
      if ((random & 1) == 0) {
        die.className = "white";
        dice += 1;
      } else {
        die.className = "black";
      }
      random >>= 1;
    }
    document.getElementById("dice").title = "You’ve rolled a " + dice + ". Please move your piece, " + (turn == "lhs" ? "left" : "right") + " side!";
    if (dice == 0) {
      turn = turn == "lhs" ? "rhs" : "lhs";
      document.getElementById("message").innerText = "Sorry, no luck! It’s " + (turn == "lhs" ? "left" : "right") + " side’s turn now!";
      document.getElementById("dice").title = "Please roll the dice, " + (turn == "lhs" ? "left" : "right") + " side!";
    } else {
      let can_move = false;
      for (let piece of document.getElementsByClassName(turn)) {
        if ((typeof try_move_piece(piece)) != "string") {
          can_move = true;
          break;
        }
      }
      if (can_move) {
        document.getElementById("message").innerText = "Please move a piece, " + (turn == "lhs" ? "left" : "right") + " side!";
      } else {
        dice = 0;
        turn = turn == "lhs" ? "rhs" : "lhs";
        document.getElementById("message").innerText = "Sorry, you cannot move! It’s " + (turn == "lhs" ? "left" : "right") + " side’s turn now!";
        document.getElementById("dice").title = "Please roll the dice, " + (turn == "lhs" ? "left" : "right") + " side!";
      }
    }
  } else {
    document.getElementById("message").innerText = "Please move a piece, " + (turn == "lhs" ? "left" : "right") + " side!";
  }
}
