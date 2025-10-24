function calcular(){
    var num = parseFloat(document.getElementById("numero").value);
    
    var i = 0;
    while(i <=10){
        document.writeln(num + " x " + i + " = " + Math.floor(num * i) +"<br/>");

        //incrementar
        i++;
        
    }
}