// Welcome to
// __________         __    __  .__                               __
// \______   \_____ _/  |__/  |_|  |   ____   ______ ____ _____  |  | __ ____
//  |    |  _/\__  \\   __\   __\  | _/ __ \ /  ___//    \\__  \ |  |/ // __ \
//  |    |   \ / __ \|  |  |  | |  |_\  ___/ \___ \|   |  \/ __ \|    <\  ___/
//  |________/(______/__|  |__| |____/\_____>______>___|__(______/__|__\\_____>
//
// This file can be a nice home for your Battlesnake logic and helper functions.
//
// To get you started we've included code to prevent your Battlesnake from moving backwards.
// For more info see docs.battlesnake.com

import runServer from './server.js';

// info is called when you create your Battlesnake on play.battlesnake.com
// and controls your Battlesnake's appearance
// TIP: If you open your Battlesnake URL in a browser you should see this data
function info() {
  console.log("INFO");

  return {
    apiversion: "1",
    author: "Slime",       // TODO: Your Battlesnake Username
    color: "#ff20f4", // TODO: Choose color
    head: "trans-rights-scarf",  // TODO: Choose head
    tail: "weight",  // TODO: Choose tail
  };
}

// start is called when your Battlesnake begins a game
function start(gameState) {
  console.log("GAME START");
}

// end is called when your Battlesnake finishes a game
function end(gameState) {
  console.log("GAME OVER\n");
}

// move is called on every turn and returns your next move
// Valid moves are "up", "down", "left", or "right"
// See https://docs.battlesnake.com/api/example-move for available data
function move(gameState) {

  let isMoveSafe = {
    up: true,
    down: true,
    left: true,
    right: true
  };

  // We've included code to prevent your Battlesnake from moving backwards
  const myHead = gameState.you.body[0];
  const myNeck = gameState.you.body[1];

  if (myNeck.x < myHead.x) {        // Neck is left of head, don't move left
    isMoveSafe.left = false;

  } else if (myNeck.x > myHead.x) { // Neck is right of head, don't move right
    isMoveSafe.right = false;

  } else if (myNeck.y < myHead.y) { // Neck is below head, don't move down
    isMoveSafe.down = false;

  } else if (myNeck.y > myHead.y) { // Neck is above head, don't move up
    isMoveSafe.up = false;
  }

  // TODO: Step 1 - Prevent your Battlesnake from moving out of bounds
  const boardWidth = gameState.board.width;
  const boardHeight = gameState.board.height;

  if (myHead.x === 0) {
    isMoveSafe.left = false;
  }
  if (myHead.x === boardWidth - 1) {
    isMoveSafe.right = false;
  }
  if (myHead.y === 0) {
    isMoveSafe.down = false;
  }
  if (myHead.y === boardHeight - 1) {
    isMoveSafe.up = false;
  }
  // console.log(`Turn ${gameState.turn} | Head: (${myHead.x}, ${myHead.y}) | Safe:`, isMoveSafe);

  // TODO: Step 2 - Prevent your Battlesnake from colliding with itself
  const myBody = gameState.you.body;
  for (const cell of myBody) {
    if (cell.x === myHead.x - 1 && cell.y === myHead.y)
      isMoveSafe.left = false;

    if (cell.x === myHead.x + 1 && cell.y === myHead.y) {
      isMoveSafe.right = false;
    }
    if (cell.x === myHead.x && cell.y === myHead.y - 1) {
      isMoveSafe.down = false;
    }
    if (cell.x === myHead.x && cell.y === myHead.y + 1) {
      isMoveSafe.up = false;
    }
  }
  // TODO: Step 3 - Prevent your Battlesnake from colliding with other Battlesnakes
  const opponents = gameState.board.snakes;
  for (const snake of opponents) {
    for (const cell of snake.body) {
      if (cell.x === myHead.x - 1 && cell.y === myHead.y) {
        isMoveSafe.left = false;
      }
      if (cell.x === myHead.x + 1 && cell.y === myHead.y) {
        isMoveSafe.right = false;
      }
      if (cell.x === myHead.x && cell.y === myHead.y + 1) {
        isMoveSafe.up = false;
      }
      if (cell.x === myHead.x && cell.y === myHead.y - 1) {
        isMoveSafe.down = false;
      }
    }
  }

  // Are there any safe moves left?
  const safeMoves = Object.keys(isMoveSafe).filter(key => isMoveSafe[key]);
  if (safeMoves.length == 0) {
    console.log(`MOVE ${gameState.turn}: No safe moves detected! Moving down`);
    return { move: "down" };
  }

  // Choose a random move from the safe moves
  let nextMove = safeMoves[Math.floor(Math.random() * safeMoves.length)];

  // TODO: Step 4 - Move towards food instead of random, to regain health and survive longer
  function getDistance(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  }
  const food = gameState.board.food;



  // Head-to-head: avoid squares an equal or longer snake could also move into
  const nextHeads = {
    up: { x: myHead.x, y: myHead.y + 1 },
    down: { x: myHead.x, y: myHead.y - 1 },
    left: { x: myHead.x - 1, y: myHead.y },
    right: { x: myHead.x + 1, y: myHead.y }
  };

  const dangerousSnakes = opponents.filter(snake =>
    snake.id !== gameState.you.id && snake.body.length >= myBody.length
  );

  const availableMoves = Object.keys(isMoveSafe).filter(key => isMoveSafe[key]);
  const riskyMoves = availableMoves.filter(direction =>
    dangerousSnakes.some(snake => getDistance(snake.body[0], nextHeads[direction]) === 1)
  );

  // Only block risky moves if there is a better option left
  if (riskyMoves.length < availableMoves.length) {
    for (const direction of riskyMoves) {
      isMoveSafe[direction] = false;
    }
  }

  if (food.length > 0) {
    let closerFood = food[0];
    for (const i of food) {
      if (getDistance(myHead, i) < getDistance(myHead, closerFood)) {
        closerFood = i;
      }
    }

    if (closerFood.x < myHead.x && isMoveSafe.left) {
      nextMove = "left";
    } else if (closerFood.x > myHead.x && isMoveSafe.right) {
      nextMove = "right" ;
    } else if (closerFood.y < myHead.y && isMoveSafe.down) {
      nextMove = "down";
    } else if (closerFood.y > myHead.y && isMoveSafe.up) {
      nextMove = "up";
    }
    // Head-to-head: avoid squares an equal or longer snake could also move into
    const nextHeads = {
      up: { x: myHead.x, y: myHead.y + 1 },
      down: { x: myHead.x, y: myHead.y - 1 },
      left: { x: myHead.x - 1, y: myHead.y },
      right: { x: myHead.x + 1, y: myHead.y }
    };

    const dangerousSnakes = opponents.filter(snake =>
      snake.id !== gameState.you.id && snake.body.length >= myBody.length
    );

    const availableMoves = Object.keys(isMoveSafe).filter(key => isMoveSafe[key]);
    const riskyMoves = availableMoves.filter(direction =>
      dangerousSnakes.some(snake => getDistance(snake.body[0], nextHeads[direction]) === 1)
    );

    // Only block risky moves if there is a better option left
    if (riskyMoves.length < availableMoves.length) {
      for (const direction of riskyMoves) {
        isMoveSafe[direction] = false;
      }
    }

  }


  console.log(`MOVE ${gameState.turn}: ${nextMove}`)
  return { move: nextMove };
}

runServer({
  info: info,
  start: start,
  move: move,
  end: end
});

