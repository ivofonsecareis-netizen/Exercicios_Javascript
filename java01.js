
/*EXERCICIO 01*/
/*1*/
const paises = ['Albânia','Bolívia','Canadá','Dinamarca','Etiópia','Finlândia','Alemanha','Hungria','Irlanda','Japão','Quênia']
for (let i = 0; i < paises.length; i++) {
    console.log(paises[i])
}

/*2*/
function numeroPaises(paises) {
  return paises.length;
}
console.log(numeroPaises(paises));

/*3*/
paises.unshift('Portugal');
console.log(paises);

/*4*/
paises.push('Espanha');
console.log(paises);

/*5*/
const ultimosTres = paises.splice(10, 13);
console.log(ultimosTres);

/*6*/
const paisesHifen = paises.join(" - ");
console.log(paisesHifen);

