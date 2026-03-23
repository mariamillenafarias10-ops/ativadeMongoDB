const API = "http://localhost:3000/ingredientes";

const inputBusca = document.getElementById("campoBusca");
inputBusca.addEventListener("input", buscar);
window.onload = buscar;

async function buscar() {
    try {
        const res = await fetch(API);
        const dados = await res.json();

        const texto = inputBusca.value.toLowerCase();
        const lista = document.getElementById("lista");
        lista.innerHTML = "";

        dados.forEach(item => {
            const ingredientesEncontrados = [];

            (item.partes || []).forEach(parte => {
                (parte.ingredientes || []).forEach(ing => {
                    if (!texto || ing.nome.toLowerCase().includes(texto)) {
                        ingredientesEncontrados.push(
                            `${ing.nome} - ${ing.quantidade}${ing.unidade} - R$ ${ing.custo}`
                        );
                    }
                });
            });

            if (ingredientesEncontrados.length > 0) {
                const li = document.createElement("li");

                li.innerHTML = `
          <strong>${item.produto}</strong><br>
          <p>Preço do produto: R$ ${item.precoVenda}</p>
          <p>Lucro do produto: R$ ${item.lucro}</p>
          <p>Ingredientes encontrados:</p>
          <ul>
            ${ingredientesEncontrados.map(i => `<li>${i}</li>`).join("")}
          </ul>
          <button onclick="deletar('${item._id}')">Excluir</button>
          <button onclick="atualizar('${item._id}')">Editar</button>
        `;

                lista.appendChild(li);
            }
        });

    } catch (err) {
        console.error("Erro ao buscar:", err);
    }



}




async function deletar(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    buscar();
}




async function atualizar(id) {
    const novoPreco = prompt("Novo preço de venda:");
    const novaQtd = prompt("Nova quantidade produzida:");

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            precoVenda: Number(novoPreco),
            quantidadeProduzida: Number(novaQtd)
        })
    });

    buscar();
}


