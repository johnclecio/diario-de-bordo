
// =========================
// SERVICE WORKER
// =========================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(() => {
                console.log('Service Worker registrado!');
            })
            .catch((error) => {
                console.error('Erro ao registrar:', error);
            });
    });
}

// =========================
// INSTALAÇÃO DO PWA
// =========================

let deferredPrompt;

const botaoInstalar = document.querySelector('.header__install-button');

// Capturar evento de instalação
window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();

    deferredPrompt = event;

    botaoInstalar.style.display = 'inline-block';

    console.log('Aplicativo disponível para instalação!');
});

// Clicar no botão instalar
botaoInstalar.addEventListener('click', async () => {

    if (!deferredPrompt) {
        console.log('Instalação não disponível.');
        return;
    }

    deferredPrompt.prompt();

    const resultado = await deferredPrompt.userChoice;

    console.log('Resultado:', resultado.outcome);

    deferredPrompt = null;

    botaoInstalar.style.display = 'none';
});

// Detectar instalação
window.addEventListener('appinstalled', () => {
    console.log('Aplicativo instalado!');

    botaoInstalar.style.display = 'none';
});

// 
                const tituloInput = document.querySelector('.main__form-input--titulo');
                const descricaoInput = document.querySelector('.main__form-input--descricao');
                const dataInput = document.querySelector('.main__form-input--data');
                const adicionarBtn = document.querySelector('.main__form-button');
                const lista = document.querySelector('.main__list-tarefas');

                const tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

                const salvarTarefas = () => {
                    localStorage.setItem('tarefas', JSON.stringify(tarefas));
                };

                const criarTarefasElement = (card, index) => {

                    const li = document.createElement('li');
                    li.className = 'tarefa';

                    const titulo = document.createElement('h3');
                    titulo.textContent = card.titulo;

                    const descricao = document.createElement('p');
                    descricao.textContent = card.descricao;

                    const data = document.createElement('p');
                    data.textContent = `Data: ${card.data}`;

                    const removerBtn = document.createElement('button');
                    removerBtn.textContent = 'Remover';
                    removerBtn.className = 'tarefa__remover';

                    removerBtn.addEventListener('click', () => {
                        removerTarefa(index);
                    });

                    li.append(titulo, descricao, data, removerBtn);

                    lista.appendChild(li);
                };
                const renderizarTarefas = () => {
                    lista.innerHTML = '';

                    tarefas.forEach((card, index) => {
                        criarTarefasElement(card, index);
                    });
                };

                const removerTarefa = (index) => {
                    tarefas.splice(index, 1);

                    salvarTarefas();
                    renderizarTarefas();
                };

                adicionarBtn.addEventListener('click', () => {

                    const titulo = tituloInput.value.trim();
                    const descricao = descricaoInput.value.trim();
                    const data = dataInput.value;

                    if (!titulo || !descricao || !data) {
                        alert('Preencha todos os campos!');
                        return;
                    }

                    const novaTarefa = {
                        titulo,
                        descricao,
                        data
                    };

                    tarefas.push(novaTarefa);

                    salvarTarefas();
                    renderizarTarefas();

                    tituloInput.value = '';
                    descricaoInput.value = '';
                    dataInput.value = '';
                });

                renderizarTarefas();    