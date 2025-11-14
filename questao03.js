function cadastrarUsuario(){
    const nome = document.getElementById("nome").value;
    const data_nascimento = document.getElementById("dataNasc").value;
    const rua = document.getElementById("rua").value;
    const numero = document.getElementById("numero").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("uf").value;
    const resultado = document.getElementById("resultado");
    resultado.innerText = `${nome} nasceu no dia ${data_nascimento} e mora na rua ${rua}, número ${numero}, na cidade ${cidade} do estado ${estado}.`;
    resultado.style.color = "green";
    resultado.style.fontSize = "24px";


}