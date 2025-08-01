// 🎯 Two Sum

// Tu as une liste de nombres appelée `number` (par exemple : `[2, 7, 11, 15]`) et un nombre cible appelé `target` (par exemple : `9`).

// Écris une function `twoSum()` qui permet de **retrouver deux nombres dans la liste qui, une fois additionnés, donnent exactement le total `target`**.

// Les règles à respecter :

// - La fonction doit retourner les positions (ou indices) de ces deux nombres dans un tableau (et pas les nombres eux-mêmes).
// - Tu ne peux **pas utiliser deux fois le même nombre (c’est-à-dire que tu ne peux pas prendre deux fois l’indice d’un même élément).
// - Tu peux rendre les indices dans n'importe quel ordre.

const numbers = [2, 7, 11, 15];
const target = 9;

// const numbers = [5, 1, 10, 2];
// const target = 15;

function twoSum(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) {
        return [i, j];
      }
    }
  }
}
//twoSum(numbers, target);

console.log(twoSum(numbers, target));
