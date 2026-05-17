const API= 'http://localhost:3000/receitas'

const form = document.getElementById('formReceita')

const listaReceitas = document.getElementById('listaReceitas')

const loading= document.getElementById('loading')

const botaoSalvar = document.getElementById('botaoSalvar')

let receitaEditandoId = null

const nome = document.getElementById('nome');

const ingredientes = document.getElementById('ingredientes');

const modo_preparo = document.getElementById('modo_preparo');

const tempo_preparo = document.getElementById('tempo_preparo');

function mostrarLoading(){
    loading.style.display = 'block'
}

function esconderLoading(){
    loading.style.display = 'none'
}

async function carregarReceitas() {
    mostrarLoading()

    const resposta = await fetch(API)

    const receitas = await resposta.json()
    listaReceitas.innerHTML= ''

    receitas.forEach(receita => {
        const card = document.createElement('div')
        card.classList.add('card');

        card.innerHTML = `
                <h3>${receita.nome}</h3>

                <p>
                    <strong>ingredientes:</strong>
                    ${receita.ingredientes}
                </p>

                <p>
                    <strong>Modo de Preparo:</strong>
                    ${receita.modo_preparo}
                </p>

                <p>
                    <strong>Tempo de Preparo:</strong>
                    ${receita.tempo_preparo}
                </p>
                `;
                const btnEditar = document.createElement('button');
                btnEditar.textContent = 'Editar';

                btnEditar.addEventListener('click', () =>{editarReceita(
                    receita.id,
                    receita.nome,
                    receita.ingredientes,
                    receita.modo_preparo,
                    receita.tempo_preparo
                );
            });
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent= 'Excluir'

        btnExcluir.addEventListener('click', () => {
            removerReceita(receita.id);
        })
        
        card.appendChild(btnEditar);
        card.appendChild(btnExcluir)
        listaReceitas.appendChild(card);
    });
    esconderLoading()
}

form.addEventListener('submit', async (e)=>{
    e.preventDefault()

    mostrarLoading()
    try{
        const receita = {
           nome: nome.value,
           ingredientes: ingredientes.value,
           modo_preparo: modo_preparo.value,
           tempo_preparo: tempo_preparo.value
     }

        if (receitaEditandoId){
         const response = await fetch(`${API}/${receitaEditandoId}`,{
             method: 'PATCH',

                headers:{
                    'Content-Type': 'application/json'
                },

             body: JSON.stringify(receita)
         });

         const data = await response.json();
         console.log("resposta do patch:",data);
        
         botaoSalvar.innerText= 'Salvar Receita'
         receitaEditandoId = null
        }

        else{
         await fetch(API,{
             method: 'POST',
           headers:{
             'Content-Type':'application/json'
           },
          
              body: JSON.stringify(receita)
            })
        }
     form.reset()

        carregarReceitas()
    } catch(erro){
    console.error("erro ao salvar:",erro);
    alert(erro.message);
    }   finally{
      esconderLoading();
    }
});

function editarReceita(
    id,
    nomeReceita,
    ingredientesVal,
    modoPreparo,
    tempoPreparo
) {
    receitaEditandoId = id

    nome.value= nomeReceita
    ingredientes.value= ingredientesVal
    modo_preparo.value=modoPreparo
    tempo_preparo.value=tempoPreparo

    botaoSalvar.innerText= 'Atualizar Receita'
}

async function removerReceita(id) {
    
    mostrarLoading()

    await fetch(`${API}/${id}`,{
        method: 'DELETE'
    })

    carregarReceitas()
}

carregarReceitas()