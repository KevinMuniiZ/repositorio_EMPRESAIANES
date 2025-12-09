const Api = "http://localhost:8080";

async function cadastrarSetores(event){
	event?.preventDefault();
	const nomeSet = document.getElementById("nomeSet").value.trim();
	
	try{
		const res = await fetch(`${Api}/setores/salvar`, {
			method:"POST",
			headers:{"Content-Type":"application/json"},
			body:JSON.stringify({nomeSet:nomeSet})
		});
		if (!res.ok) throw new Error(res.status);
		alert("cadastrado com sucesso");
		document.getElementById("cadastroForm").reset();
		
	}catch(err){
		alert("erro ao cadastrar");
		console.error(err);
	}
}

async function cadastrarFuncionario() {
  const nomefunc = document.getElementById("nomefunc").value.trim();
  const salario = document.getElementById("salario").value;
  const id = document.getElementById("idsetor").value;  
  const setores = { idSet: id };
  try {
	const res = await fetch(`${Api}/funcionarios/salvar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nomefunc,salario, setores })
    });
    if (!res.ok) throw new Error(res.status);
    alert("Funcionário cadastrado com sucesso!");
    document.getElementById("cadastroForm").reset();
  } catch (err) {
    alert("Erro ao cadastrar funcionário!");
    console.error(err);
  }
}


// Função para listar todos os funcionários
function listarFuncionarios() {
    fetch('http://localhost:8080/funcionarios/listar')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erro HTTP: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // Limpa a tabela antes de adicionar novos dados
            const tbody = document.getElementById('funcionarios-tabela').querySelector('tbody');
            tbody.innerHTML = '';

            if (data.length === 0) {
                alert('Nenhum funcionário encontrado.');
                return;
            }

            // Exibe os funcionários na tabela
            data.forEach(funcionario => {
                // Extrair apenas o nome do setor, se existir
                const nomeSetor = funcionario.setores ? funcionario.setores.nomeSet : 'Sem setor';

                const linha = document.createElement('tr');
                linha.innerHTML = `
                    <td>${funcionario.idfunc}</td>
                    <td>${funcionario.nomefunc}</td>
                    <td>R$ ${funcionario.salario.toFixed(2)}</td>
                    <td>${nomeSetor}</td>
                `;
                tbody.appendChild(linha);
            });
        })
        .catch(error => {
            console.error('Erro ao listar funcionários:', error);
            alert('Erro ao carregar a lista de funcionários!');
        });
}



