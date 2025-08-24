function mensagem()
{
 alert("Exemplo de mensagem \ncom função alert \n acionada pelo clique \nno botão");
};

function calc_quadrado()
{
  var numero;
 // alert("Teste de exibição de mensagem");
  numero = prompt("Informe o número");
  if (numero==null) {
	  alert("Operação cancelada");
  }
  else {
	  alert("O quadrado do número digitado é: "+(numero * numero));  
  };
  
};

function calc_cubo()
{
  var numero;
  numero = prompt("Informe o número");
  if (numero==null) {
	  alert("Operação cancelada");
  }
  else {
	  alert("O cubo do número " + numero + " é: " +(numero * numero * numero));  
	   };
};

function comparar_numeros()
{
  var num1, num2;
  num1 = prompt("Informe o primeiro número");
  if (num1==null) {
	  alert("Operação cancelada");
  }
  else {
	  num2 = prompt("Informe o segundo número"); 
      if (num2==null) {
	     alert("Operação cancelada"); }     
      else {
		 num1=Number(num1);
         num2=Number(num2);
	     if (num1>num2) {
		    alert("Número " + num1 + " é maior que número "+ num2); }
	     else if (num1<num2) {
		    alert("Número " + num2 + " é maior que número "+ num1); }
		 else {	
	        alert("Os dois números são iguais -> " + num1 + " = " + num2);  
              };
      };
  };
  
};


function mensagem_abertura()
{
	alert("Seja bem vindo a uma página com JavaScript!!!\n\nBela porcaria!!!");
	alert("Segunda mensagem!!!!");
	alert("Chega de mensagem!!!!"); 
	alert("Nova mensagem de exemplo!!!!!");
};

function somar_numeros()
{
  var num1, num2;
  num1 = prompt("Informe o primeiro número");
  if ((num1==null) || isNaN(num1)) {
	  alert("Operação cancelada");
  }
  else {
	  num2 = prompt("Informe o segundo número"); 
      if ((num2==null) || isNaN(num2))  {
	     alert("Operação cancelada"); }     
      else {
	     alert("A soma de " + num1 + " com " + num2 + " é = " + (Number(num1)+Number(num2)));
      };
  };
};

function contar_1_a_10()
{
	var numero = 1;
	while (numero < 11) {
		alert("Número " + numero);
		numero++;
	};
};

function mostrarTabuada() {
    var numero = prompt("Digite um número para ver a tabuada:");

    // Verifica se o usuário cancelou ou deixou em branco
    if (numero === null || numero.trim() === "") {
        alert("Conteúdo inválido");
        return;
    }

    // Converte para número
    numero = Number(numero);

    // Verifica se é um número inteiro válido
    if (isNaN(numero) || !Number.isInteger(numero)) {
        alert("Conteúdo inválido");
        return;
    }

    // Exibe a tabuada
    for (var i = 1; i <= 10; i++) {
        document.write(numero + " x " + i + " = " + (numero * i) + "<br>");
    };
};
