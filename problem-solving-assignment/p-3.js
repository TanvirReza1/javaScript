function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object" || Array.isArray(player1) ||  Array.isArray(player2) || player1===null || player2===null ) {
    return "Invalid" ;
  }

  const sum1 = player1.foul + player1.cardR + player1.cardY;
  const sum2 = player2.foul + player2.cardR + player2.cardY;
  if (sum1 < sum2) {
    return player1.name;
  } else if (sum1 === sum2) {
    return "Tie";
  } else {
    return player2.name;
  }
}

const team1 = { name: "Germany", foul: 10, cardY: 1, cardR: 1 };
const team2 = { name: "China", foul: 5, cardY: 0, cardR: 0 };
const result = bestTeam(team1, team2);
console.log(result);
