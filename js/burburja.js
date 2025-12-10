window.alert("A continuación ingrese 3 números");
let lista = []
for (i=0; i<3; i++) {
    contadornum = i + 1;
    var num = parseFloat(prompt(`Ingrese número ${contadornum} :`));
    lista.push(num);
}

do{
n = 0;
for (i = 1; i < lista.length; i++)
    if (lista[i-1] > lista[i]){
        temp = lista[i-1];
        lista[i-1]=lista[i];
        lista[i]=temp;
        n=i;
    }
    
} while (n != 0);
    
if ( lista[0] == lista[lista.length - 1] ) {
    document.write("Los números son iguales");
}
else {
    document.write(`El número menor es ${lista[0]}`);
    document.write(`El número mayor es ${lista[lista.length - 1]}`);
}