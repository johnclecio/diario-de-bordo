# 📔 Diário de Bordo — PWA

Aplicação web desenvolvida para registrar, organizar e gerenciar atividades diárias. O projeto utiliza tecnologias web nativas e os conceitos de Progressive Web Apps (PWA), permitindo instalação no dispositivo, funcionamento offline e armazenamento local dos dados.

## 🚀 Funcionalidades

- **Criar registros:** adicionar atividades com título, descrição e data.
- **Listar registros:** visualizar todas as atividades cadastradas.
- **Remover registros:** excluir atividades da lista.
- **Persistência de dados:** armazenamento utilizando `localStorage`.
- **Funcionamento offline:** acesso à aplicação mesmo sem conexão com a internet.
- **Instalação:** possibilidade de instalar a aplicação como um aplicativo.
- **Interface responsiva:** adaptação para dispositivos móveis e computadores.

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Web App Manifest
- Service Worker
- Cache API
- LocalStorage

## 📂 Estrutura do projeto

```text
diario-de-bordo/
│
├── index.html
├── style.css
├── script.js
├── manifest.json
├── service-worker.js
│
├── icons/
│   ├── icon-192x192.png
│   ├── icon-512x512.png
│   └── favicon.ico
│
└── screenshot/
    ├── home.png
    
```

## ⚙️ Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/johnclecio/diario-de-bordo.git
```

2. Entre na pasta:

```bash
cd diario-de-bordo
```

3. Abra o projeto utilizando um servidor local, como a extensão **Live Server** do Visual Studio Code.

4. Acesse o endereço disponibilizado pelo servidor no navegador.

> **Importante:** para utilizar os recursos de PWA, como Service Worker e instalação, execute o projeto em `localhost` ou em um domínio com HTTPS. Não abra diretamente pelo arquivo HTML.

## 📱 Progressive Web App (PWA)

O projeto implementa os três pilares fundamentais de uma PWA:

- **Manifest:** configura nome, ícones, cores e modo de exibição da aplicação.
- **Service Worker:** realiza o armazenamento em cache dos arquivos necessários para permitir o funcionamento offline.
- **Persistência local:** utiliza `localStorage` para manter os registros salvos no navegador.

## 🧪 Testes realizados

- Verificação do registro e ativação do Service Worker.
- Teste de funcionamento offline.
- Verificação da persistência dos dados após atualizar a página.
- Validação do Manifest.
- Teste de instalação pelo navegador Chrome.
- Execução de auditoria utilizando Lighthouse.

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido como exercício prático para consolidar conhecimentos em desenvolvimento web, manipulação do DOM, armazenamento local e implementação de Progressive Web Apps.

## 👨‍💻 Autor

**John Lima**

Estudante de Engenharia de Software.

- GitHub: [@johnclecio](https://github.com/johnclecio)

---

Desenvolvido com HTML, CSS e JavaScript.
