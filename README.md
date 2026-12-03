
## Missão Patinhas 

Trata-se de uma plataforma cuja o funcionamento se baseia na colaboração entre usuários Por meio de um cadastro básico com dados pessoais, como endereço de email, e senha o usuário pode registrar uma ocorrência na categoria” Perdido “ou “encontrado”.
Para efetivar o registro, basta efetivar com uma fotografia, do animal descrever suas características físicas (como porte) adicionar observações gerais e informações e localização exata, onde ele foi visto ou perdido. 
E irá seguir para um mural onde, terá informações de outros animais 
Para maior visibilidade do anúncio, a plataforma conta com dois tipos de Planos Pagos que são o Básico que a taxa é 9,99 por anúncio e o Premium que 12,99 por anúncio.

## Porque foi construído
É uma aplicação desenvolvida para auxiliar pessoas reencontrar seus animais perdido ou encontra um animal em situação de abandono.
#Instrução de Instalação 

## Como executar o projeto 
1. clone ou abaixe esse repositório 
2. abra index.html no navegador ou usando extensão Live server, no VS code.
   
## Identidade Visual 
Identidade Visual: O símbolo do Missão Patinhas foi criado com traços minimalistas e acolhedores para representar o propósito da plataforma de forma imediata:

Pegada: Pin de Localização:A base da pegada assume o formato de um marcador de mapa (*pin*), conectando o universo pet à localização exata onde o animal foi visto ou perdido.
Coração e Caminho: No centro, um coração em espaço negativo transmite cuidado, afeto e empatia, enquanto a trilha sinuosa na base simboliza a jornada de reencontro e o caminho de volta para casa.
Cores e Legibilidade: O uso predominante do **verde** sobre fundo branco garante alto contraste, transmite confiança e mantém ótima leitura nos cards e telas da plataforma. 
 
## Ferramentas Utilizadas
Para o desenvolvimento dessa aplicação nós utilizamos 
1. Trello-  Para Organização da Equipe e divisão de Tarefas 
2. Figma-  Para Desenhar e fazer o Design 
3. Vscode- Para codificar o HTML O CSS e JAVA SCRIPT.
4. Git Hub- Para fazer s subidas dos códigos e o controle de versão.

## Estrturas das Pastas do Projetos  

```
missão-patinhas/
├── index.html                    # Mural público inicial (filtros Perdido/Encontrado, busca por região e destaques)
├── assets/
│   ├── favicon.png               # Ícone oficial da aba do navegador
│   ├── logo-missao-patinhas.png  # Logo oficial da Missão Patinhas
│   └── badges/                   # Selos visuais dos planos Básico (R$ 9,99) e Premium (R$ 12,99)
├── pages/
│   ├── login.html                # Tela de Login (E-mail/Senha e Google)
│   ├── cadastro.html             # Cadastro básico do usuário (dados pessoais, senha e LGPD)
│   ├── cadastro-pet.html         # Cadastro do pet (foto, porte, observações, categoria Perdido/Encontrado e local exato)
│   ├── planos.html               # Comparativo e contratação de destaque: Básico (R$ 9,99) e Premium (R$ 12,99)
│   └── mural.html                # Área Logada (Mural, Meus Pets/Ocorrências, Chat e Perfil)
├── css/
│   ├── inicio.css                # Estilos do mural público e cards de ocorrência
│   ├── auth.css                  # Estilos das páginas de Login e Cadastro
│   ├── cadastro-pet.css          # Estilos da tela de cadastro do pet e prévia de foto/localização
│   ├── planos.css                # Estilos dos planos Básico (R$ 9,99) e Premium (R$ 12,99)
│   └── mural.css                 # Estilos da área logada
├── js/
│   ├── inicio.js                 # Renderização do mural, filtros (Perdido/Encontrado), busca por local e destaques
│   ├── login.js                  # Login via Firebase Auth e recuperação de senha
│   ├── cadastrologin.js          # Cadastro básico do usuário com validação de senha e LGPD
│   ├── cadastro-pet.js           # Lógica do cadastro de pet (foto, porte, obs, Perdido/Encontrado e localização exata)
│   ├── planos.js                 # Lógica de seleção e ativação dos planos Básico (9,99) e Premium (12,99) por anúncio
│   ├── mural.js                  # Gestão dos pets cadastrados pelo usuário, detalhes, chat e perfil
│   └── gerar-env.js              # Gera js/firebase-env.js a partir do .env / Vercel
├── firestore.rules               # Regras de segurança e privacidade LGPD do Cloud Firestore
├── .env.example                  # Modelo das variáveis de ambiente do Firebase
├── vercel.json                   # Configuração de build automático na Vercel
├── .gitignore                    # Arquivos ignorados pelo Git (.env, node_modules, etc.)
└── README.md                     # Documentação do repositório
```
## Impactos Alinhados a ODS 
9. Industria Inovação e Infraestrutura
11. Cidades Comunidade Sustentáveis
15. Vidas Terrestre.  
