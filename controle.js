let alunos = [];

document.getElementById("btnCadastrar").addEventListener("click", cadastrarAluno);
document.getElementById("btnRemover").addEventListener("click", removerAluno);

function cadastrarAluno(){
    let nome = document.getElementById("nome").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);

    if(nome === "" || nota1 === "" || nota2 === ""){
        alert("Preencha todos os campos")
        return;
    }

    if(nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10){
        alert("As notas devem estar entre 0 e 10.");
        return;
    }

    let aluno = {
        nome : nome,
        media : (nota1 + nota2)/2
    };

    alunos.push(aluno)
    limparInputs();
    exibirAlunosAprovados(alunos);
    exibirAlunosReprovados(alunos);
    exibirTop5Com10(alunos);
}

function removerAluno() {
    let nomeParaRemover = document.getElementById("nomeRemover").value.trim();

    if (nomeParaRemover === "") {
        alert("Digite o nome do aluno que deseja remover.");
        return;
    }

    let totalAntes = alunos.length;
    alunos = alunos.filter(aluno => aluno.nome.toLowerCase() !== nomeParaRemover.toLowerCase());

    if (alunos.length === totalAntes) {
        alert("Aluno não encontrado!");
    } else {
        alert("Aluno removido com sucesso!");
    }

    exibirAlunosAprovados(alunos);
    exibirAlunosReprovados(alunos);
    exibirTop5Com10(alunos);
}

function limparInputs(){
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nomeRemover").value = "";
}

function exibirAlunosAprovados(alunos){
    let alunosAprovados = [];
    for(let i = 0; i < alunos.length; i++){
        if(alunos[i].media >= 7){
            alunosAprovados.push(alunos[i])
        }
    }

    let textoAprovados = alunosAprovados.map(a => `Nome: ${a.nome} Média: ${a.media} Status: Aprovado`).join("<br>");
    document.getElementById("listaAprovados").innerHTML = textoAprovados;
}

function exibirAlunosReprovados(alunos){
    let alunosReprovados = [];
    for(let i = 0; i < alunos.length; i++){
        if(alunos[i].media < 7){
            alunosReprovados.push(alunos[i])
        }
    }

    let textoReprovados = alunosReprovados.map(a => `Nome: ${a.nome} Média: ${a.media} Status: Reprovado`).join("<br>");
    document.getElementById("listaReprovados").innerHTML = textoReprovados;
}

function exibirTop5Com10(alunos){
    let alunostop5Com10 = [];

    alunostop5Com10 = alunos.filter(n => n.media === 10);

    alunostop5Com10 = alunostop5Com10.slice(0,5);

    let textoTop5 = alunostop5Com10.map(a => `Nome: ${a.nome} Média: ${a.media} Status: Aprovado`).join("<br>");
    document.getElementById("listaTop5Com10").innerHTML = textoTop5;
}