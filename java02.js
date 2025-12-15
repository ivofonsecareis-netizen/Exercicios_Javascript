/*EXERCICIO 02*/

function valor(preco, desconto) {
    if (desconto === 0) {
        return preco * 2; 
    }
    else if (desconto > 10 && desconto < 30) {
        return preco - desconto;
    }
    else if (desconto < 10) {
        return preco + desconto;
    }
}
console.log(valor(100, 0));
console.log(valor(100, 5));
console.log(valor(100, 0));
console.log(valor(50, 20));
console.log(valor(50, 0));