import type { Area } from '@/content/types';

export const nichos: Area = {
  slug: 'nichos',
  nome: 'Nichos & emergentes',
  descricao:
    'Áreas emergentes e de nicho: Web3, IoT, AR/VR, Technical Writing, DevRel e Prompt Engineering.',
  icone: 'cpu',
  carreiras: [
    // --- blockchain-web3 ---
    {
      slug: 'blockchain-web3',
      nome: 'Blockchain / Web3',
      resumo:
        'Desenvolve contratos inteligentes, dApps e protocolos descentralizados em blockchains como Ethereum.',
      demanda: 'nicho',
      faixaSalarialBR: 'R$ 6.000 – R$ 30.000',
      salarioBR: {
        junior: 'R$ 6.000 – R$ 10.000',
        pleno: 'R$ 10.000 – R$ 20.000',
        senior: 'R$ 20.000 – R$ 30.000',
        fonte: 'Glassdoor BR, LinkedIn Salary, pesquisas Web3 Brasil 2025',
        atualizadoEm: '2025-01',
        observacao:
          'Mercado volátil, fortemente atrelado ao ciclo cripto. Empresas internacionais pagam em USD/USDC e podem superar R$ 40.000 equivalentes.',
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=blockchain%20developer&location=Brasil',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=blockchain',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-blockchain',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/brasil-blockchain-developer-vagas-SRCH_IL.0,6_IN36_KO7,27.htm',
        },
      ],
      tempoEstimado: {
        total: '12–18 meses',
        porFase: {
          iniciante: '3–4 meses',
          intermediario: '5–6 meses',
          avancado: '4–8 meses',
        },
      },
      faq: [
        {
          pergunta: 'Preciso saber programar antes de entrar em Web3?',
          resposta:
            'Sim. A base mínima recomendada é JavaScript/TypeScript e noções de programação orientada a objetos. Solidity tem sintaxe parecida com JS/C++, então desenvolvedores com alguma experiência avançam muito mais rápido.',
        },
        {
          pergunta: 'Qual é a linguagem mais importante para blockchain?',
          resposta:
            'Solidity é obrigatória para Ethereum e a maioria das EVM-compatible chains (Polygon, BNB Chain, Arbitrum). Para blockchains alternativas, Rust é essencial (Solana, NEAR). JavaScript/TypeScript é necessário para o front-end Web3 com ethers.js ou wagmi.',
        },
        {
          pergunta: 'O mercado de Web3 no Brasil é estável?',
          resposta:
            'O mercado é cíclico e muito influenciado pelo preço das criptomoedas. Em períodos de alta (bull market) há muitas vagas; em baixa (bear market) as contratações caem. Por isso, muitos desenvolvedores brasileiros buscam empresas internacionais que pagam em dólar ou stablecoins.',
        },
        {
          pergunta: 'Como funciona a remuneração em Web3?',
          resposta:
            'Parte das empresas paga em moeda local (BRL), mas projetos DeFi e DAOs frequentemente remuneram em tokens ou stablecoins (USDC, DAI). Devs sênior em protocolos DeFi internacionais podem ganhar equivalente a USD 80.000–150.000/ano.',
        },
        {
          pergunta: 'Auditoria de smart contracts é uma área separada?',
          resposta:
            'Sim. Auditores de segurança de contratos inteligentes são altamente valorizados e especializados. Plataformas como Code4rena e Immunefi oferecem bug bounties onde auditores ganham por vulnerabilidades encontradas. É uma especialização que exige experiência prévia como dev Solidity.',
        },
        {
          pergunta: 'Vale a pena tirar certificação em blockchain?',
          resposta:
            'O mercado de Web3 valoriza muito mais portfólio (contratos deployados, projetos no GitHub, contribuições a protocolos) do que certificações formais. Certificações da Blockchain Council têm baixo reconhecimento entre as principais empresas do setor.',
        },
        {
          pergunta: 'Quais são as maiores empresas de Web3 no Brasil?',
          resposta:
            'Mercado Bitcoin, Foxbit, Hashdex, Parfin e Liqi são exemplos de empresas nativas de cripto no Brasil. Além disso, exchanges globais como Coinbase, Binance e Kraken contratam brasileiros remotamente.',
        },
        {
          pergunta: 'Web3 e blockchain são a mesma coisa?',
          resposta:
            'Não exatamente. Blockchain é a tecnologia de ledger distribuído. Web3 é o conjunto de aplicações descentralizadas construídas sobre blockchains, incluindo DeFi, NFTs, DAOs e identidade auto-soberana (DID). Todo Web3 usa blockchain, mas blockchain tem aplicações além do Web3 (supply chain, saúde, votação etc.).',
        },
      ],
      roadmap: [
        {
          id: 'bc-fundamentos-cripto',
          titulo: 'Criptografia e fundamentos',
          descricao:
            'Hash functions (SHA-256, Keccak), criptografia assimétrica (ECDSA), Merkle trees, wallets HD (BIP-32/39/44) e assinatura de transações.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Khan Academy — Criptografia (gratuito, PT-BR disponível)',
              url: 'https://pt.khanacademy.org/computing/computer-science/cryptography',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Ethereum — documentação criptografia (PT-BR)',
              url: 'https://ethereum.org/pt-br/developers/docs/accounts/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Bitcoin Whitepaper — Satoshi Nakamoto',
              url: 'https://bitcoin.org/bitcoin.pdf',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Mastering Bitcoin — Andreas Antonopoulos (gratuito no GitHub)',
              url: 'https://github.com/bitcoinbook/bitcoinbook',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Canal Bitcoin Brasil — fundamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@BitcoinBrasil',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Cryptohack — desafios práticos de criptografia (gratuito)',
              url: 'https://cryptohack.org/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-ethereum-basico',
          titulo: 'Ethereum e EVM',
          descricao:
            'Arquitetura Ethereum, Ethereum Virtual Machine (EVM), gas e opcodes, contas EOA vs contratos, transações, blocos e mempool.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Ethereum — documentação oficial PT-BR',
              url: 'https://ethereum.org/pt-br/developers/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'EVM Codes — referência de opcodes interativa',
              url: 'https://www.evm.codes/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'MIT OpenCourseWare — Blockchain and Money',
              url: 'https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Ethereum Foundation — canal YouTube (tutoriais)',
              url: 'https://www.youtube.com/@EthereumFoundation',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Mastering Ethereum — Antonopoulos & Wood (gratuito no GitHub)',
              url: 'https://github.com/ethereumbook/ethereumbook',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-javascript-web3',
          titulo: 'JavaScript / TypeScript para Web3',
          descricao:
            'Fundamentos de JS/TS necessários para desenvolver dApps: async/await, promises, módulos ESM, Node.js e ferramentas de build.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'JavaScript.info — guia completo gratuito PT-BR',
              url: 'https://javascript.info/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'TypeScript — documentação oficial',
              url: 'https://www.typescriptlang.org/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Rocketseat — cursos JS/TS gratuitos (PT-BR)',
              url: 'https://www.rocketseat.com.br/discover',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Node.js — documentação oficial PT-BR',
              url: 'https://nodejs.org/pt-br/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'bc-redes-consenso',
          titulo: 'Redes blockchain e mecanismos de consenso',
          descricao:
            'Proof of Work, Proof of Stake, DPoS, BFT; L1 (Ethereum, Solana, BNB Chain) vs L2 (Arbitrum, Optimism, zkSync); bridges e interoperabilidade.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Ethereum — Proof of Stake explicado (PT-BR)',
              url: 'https://ethereum.org/pt-br/developers/docs/consensus-mechanisms/pos/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'L2Beat — métricas e dados de L2s (gratuito)',
              url: 'https://l2beat.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Blockchain Basics — Coursera (auditável gratuito)',
              url: 'https://www.coursera.org/learn/blockchain-basics',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Finematics — DeFi e blockchain explicados (YouTube)',
              url: 'https://www.youtube.com/@Finematics',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Whiteboard Crypto — canal educativo (YouTube)',
              url: 'https://www.youtube.com/@WhiteboardCrypto',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-ambiente-dev',
          titulo: 'Ambiente de desenvolvimento Web3',
          descricao:
            'Configuração de carteiras (MetaMask), testnets (Sepolia, Mumbai), faucets, Etherscan, Remix IDE e primeiros deploys.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'MetaMask — guia de configuração (PT-BR)',
              url: 'https://support.metamask.io/pt-br/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Remix IDE — ambiente online para Solidity',
              url: 'https://remix.ethereum.org/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Alchemy University — Web3 Dapp Week (gratuito)',
              url: 'https://university.alchemy.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Etherscan — guia de uso para desenvolvedores',
              url: 'https://docs.etherscan.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Canal Dapp University (YouTube EN)',
              url: 'https://www.youtube.com/@DappUniversity',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-git-github',
          titulo: 'Git e colaboração open source',
          descricao:
            'Controle de versão com Git, contribuição a projetos open source de blockchain, uso de GitHub e npm para pacotes Web3.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Pro Git — livro gratuito em PT-BR',
              url: 'https://git-scm.com/book/pt-br/v2',
              tipo: 'livro',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'GitHub Skills — laboratórios interativos gratuitos',
              url: 'https://skills.github.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-solidity',
          titulo: 'Solidity e smart contracts',
          descricao:
            'Linguagem Solidity: tipos, modificadores, eventos, herança, interfaces; padrões ERC-20, ERC-721, ERC-1155; OpenZeppelin; testes com Hardhat/Foundry.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'CryptoZombies — curso interativo Solidity (PT-BR)',
              url: 'https://cryptozombies.io/pt',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Solidity — documentação oficial',
              url: 'https://docs.soliditylang.org/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'OpenZeppelin — contratos auditados e guias',
              url: 'https://docs.openzeppelin.com/contracts/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hardhat — documentação e tutoriais',
              url: 'https://hardhat.org/tutorial',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Foundry Book — testes avançados de contratos',
              url: 'https://book.getfoundry.sh/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Patrick Collins — Solidity Full Course (YouTube)',
              url: 'https://www.youtube.com/@PatrickAlphaC',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-ethers-wagmi',
          titulo: 'ethers.js, viem e wagmi',
          descricao:
            'Interação com contratos via ethers.js v6 e viem; hooks React para Web3 com wagmi; ConnectKit/RainbowKit para conexão de carteiras.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'ethers.js v6 — documentação oficial',
              url: 'https://docs.ethers.org/v6/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'wagmi — documentação React Web3',
              url: 'https://wagmi.sh/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'viem — documentação TypeScript-first',
              url: 'https://viem.sh/docs/getting-started',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'RainbowKit — UI para conexão de carteiras',
              url: 'https://www.rainbowkit.com/docs/introduction',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Alchemy University — full-stack Web3 (gratuito)',
              url: 'https://university.alchemy.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-ipfs-armazenamento',
          titulo: 'Armazenamento descentralizado (IPFS, Filecoin)',
          descricao:
            'IPFS: pins, CIDs, gateways; Filecoin para armazenamento permanente; Pinata e NFT.Storage; metadata de NFTs em JSON conforme padrão ERC-721.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'IPFS — documentação oficial',
              url: 'https://docs.ipfs.tech/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Pinata — guia para pinning de NFTs',
              url: 'https://docs.pinata.cloud/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Filecoin — documentação e primeiros passos',
              url: 'https://docs.filecoin.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Simply Explained — IPFS explicado (YouTube)',
              url: 'https://www.youtube.com/@savjee',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-testes-seguranca',
          titulo: 'Testes e segurança de smart contracts',
          descricao:
            'Vulnerabilidades comuns (reentrância, overflow, front-running, oracle manipulation); fuzzing com Foundry; análise estática com Slither; padrões de upgrade (proxy).',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'SWC Registry — catálogo de vulnerabilidades Solidity',
              url: 'https://swcregistry.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Damn Vulnerable DeFi — desafios de segurança Web3',
              url: 'https://www.damnvulnerabledefi.xyz/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Slither — análise estática de Solidity (open-source)',
              url: 'https://github.com/crytic/slither',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Trail of Bits — guias de segurança Solidity (gratuito)',
              url: 'https://blog.trailofbits.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Ethernaut — wargame de segurança Ethereum (gratuito)',
              url: 'https://ethernaut.openzeppelin.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'OpenZeppelin — proxy upgrade pattern',
              url: 'https://docs.openzeppelin.com/upgrades-plugins/1.x/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-defi',
          titulo: 'DeFi — Protocolos e Finanças Descentralizadas',
          descricao:
            'AMMs (Uniswap V3), lending (Aave, Compound), stablecoins algorítmicas, liquidações, flash loans, MEV e integrações via fork local (Anvil).',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Uniswap V3 — documentação e whitepaper',
              url: 'https://docs.uniswap.org/concepts/uniswap-protocol',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Aave — documentação de desenvolvedor',
              url: 'https://docs.aave.com/developers/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Finematics — DeFi explained (YouTube)',
              url: 'https://www.youtube.com/@Finematics',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DeFi Developer Roadmap — GitHub (gratuito)',
              url: 'https://github.com/OffcierCia/DeFi-Developer-Road-Map',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Alchemy — DeFi tutorials (gratuito)',
              url: 'https://docs.alchemy.com/docs/how-to-code-a-simple-amm',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Flash Loans — tutorial Aave (gratuito)',
              url: 'https://docs.aave.com/developers/guides/flash-loans',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-nfts-daos',
          titulo: 'NFTs e DAOs',
          descricao:
            'ERC-721 e ERC-1155 avançados; marketplaces (Seaport protocol); governança on-chain com Governor; Snapshot para votação off-chain; Gnosis Safe.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'OpenSea — developer docs e Seaport protocol',
              url: 'https://docs.opensea.io/reference/api-overview',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'OpenZeppelin Governor — governança on-chain',
              url: 'https://docs.openzeppelin.com/contracts/4.x/governance',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Snapshot — guia para governança off-chain',
              url: 'https://docs.snapshot.org/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Patrick Collins — NFT Hardhat tutorial (YouTube)',
              url: 'https://www.youtube.com/@PatrickAlphaC',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Buildspace — projetos guiados NFT/DAO (gratuito)',
              url: 'https://buildspace.so/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-auditoria',
          titulo: 'Auditoria e segurança avançada',
          descricao:
            'Auditorias profissionais de contratos, bug bounties (Immunefi, Code4rena), relatórios de auditoria, formal verification com Certora Prover.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Immunefi — plataforma de bug bounties Web3',
              url: 'https://immunefi.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Code4rena — competições de auditoria (gratuito)',
              url: 'https://code4rena.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Certora Prover — verificação formal de contratos',
              url: 'https://docs.certora.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Smart Contract Security — Cyfrin Updraft (gratuito)',
              url: 'https://updraft.cyfrin.io/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Sherlock — plataforma de auditorias e contests',
              url: 'https://www.sherlock.xyz/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Secureum — bootcamp gratuito de segurança Ethereum',
              url: 'https://secureum.substack.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bc-layer2-multichain',
          titulo: 'Layer 2 e desenvolvimento multichain',
          descricao:
            'Rollups (Optimistic e ZK), Arbitrum, Optimism, zkSync, Polygon; bridges cross-chain; Hardhat/Foundry com múltiplas redes; The Graph para indexação.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Arbitrum — documentação para desenvolvedores',
              url: 'https://docs.arbitrum.io/for-devs/quickstart-solidity-hardhat',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'zkSync — documentação ERA',
              url: 'https://docs.zksync.io/build',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'The Graph — protocolo de indexação para Web3',
              url: 'https://thegraph.com/docs/en/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Chainlink — oráculos e data feeds',
              url: 'https://docs.chain.link/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'L2Beat — análise de L2s (gratuito)',
              url: 'https://l2beat.com/scaling/summary',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Certified Blockchain Developer – Ethereum (CBDE)',
          provedor: 'Blockchain Training Alliance',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 299,
          url: 'https://blockchaintrainingalliance.com/products/cbde',
          etapa: 'ferramentas',
          observacao:
            'Reconhecimento limitado no mercado técnico; portfólio de projetos tem mais peso que certificações formais em Web3.',
        },
        {
          nome: 'Cyfrin Updraft — Smart Contract Security Course',
          provedor: 'Cyfrin',
          nivel: 'profissional',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://updraft.cyfrin.io/',
          etapa: 'especializacao',
          observacao:
            'Curso gratuito de Patrick Collins, amplamente reconhecido na comunidade Ethereum como referência em segurança.',
        },
        {
          nome: 'Alchemy University — Ethereum Developer Bootcamp',
          provedor: 'Alchemy',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://university.alchemy.com/',
          etapa: 'fundamentos',
          observacao:
            'Certificado digital gratuito ao concluir o bootcamp; bem reconhecido em startups Web3.',
        },
      ],
    },

    // --- iot ---
    {
      slug: 'iot',
      nome: 'IoT (Internet das Coisas)',
      resumo:
        'Conecta dispositivos físicos à internet, desenvolvendo firmware, protocolos e plataformas de IoT.',
      demanda: 'nicho',
      faixaSalarialBR: 'R$ 4.000 – R$ 18.000',
      salarioBR: {
        junior: 'R$ 4.000 – R$ 7.000',
        pleno: 'R$ 7.000 – R$ 12.000',
        senior: 'R$ 12.000 – R$ 18.000',
        fonte: 'Glassdoor BR, LinkedIn Salary, pesquisas de mercado IoT 2025',
        atualizadoEm: '2025-01',
        observacao:
          'Profissionais com expertise em AWS IoT / Azure IoT Hub e edge computing tendem ao topo da faixa. Indústria 4.0 e agro-IoT são setores que mais contratam no Brasil.',
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=engenheiro%20IoT&location=Brasil',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=IoT',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-embedded',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/brasil-iot-engineer-vagas-SRCH_IL.0,6_IN36_KO7,19.htm',
        },
      ],
      tempoEstimado: {
        total: '12–18 meses',
        porFase: {
          iniciante: '4–5 meses',
          intermediario: '5–6 meses',
          avancado: '3–7 meses',
        },
      },
      faq: [
        {
          pergunta: 'Preciso saber eletrônica para trabalhar com IoT?',
          resposta:
            'Depende do foco. Para desenvolvimento de firmware e prototipagem, noções básicas de eletrônica (tensão, corrente, resistência, GPIOs, I2C, SPI, UART) são essenciais. Para IoT em nível de plataforma/cloud, programação e integração de APIs são mais importantes que hardware.',
        },
        {
          pergunta: 'Qual linguagem de programação é mais usada em IoT?',
          resposta:
            'C e C++ dominam no firmware (microcontroladores). Python é muito usado com Raspberry Pi e em prototipagem rápida com MicroPython/CircuitPython. JavaScript (Node.js) aparece em gateways IoT. Para cloud IoT, as linguagens da plataforma escolhida (Java, Go, Python) são relevantes.',
        },
        {
          pergunta: 'Qual a diferença entre Arduino, ESP32 e Raspberry Pi?',
          resposta:
            'Arduino e ESP32 são microcontroladores, ideais para tarefas de tempo real com consumo de energia baixo; o ESP32 adiciona Wi-Fi e Bluetooth nativos. Raspberry Pi é um microcomputador com sistema operacional completo (Linux), mais potente mas com consumo maior. Em projetos reais, eles se complementam: ESP32 na ponta, Raspberry Pi como gateway local.',
        },
        {
          pergunta: 'O mercado de IoT no Brasil está crescendo?',
          resposta:
            'Sim, especialmente em agronegócio (monitoramento de lavouras, rastreamento de gado), indústria (Indústria 4.0, manutenção preditiva), smart cities e saúde (wearables, monitoramento remoto de pacientes). A ANATEL registrou mais de 25 milhões de conexões M2M/IoT no Brasil em 2024.',
        },
        {
          pergunta: 'MQTT ou HTTP para IoT? Quando usar cada um?',
          resposta:
            'MQTT é protocolo padrão para IoT: leve, baseado em publish/subscribe, funciona bem em redes instáveis e com dispositivos de bateria. HTTP é mais pesado mas amplamente suportado; use para integrações com APIs REST. CoAP é alternativa ao HTTP para ambientes extremamente restritos.',
        },
        {
          pergunta: 'Como funciona edge computing em IoT?',
          resposta:
            'Edge computing processa dados no dispositivo ou gateway local, antes de enviar à nuvem. Reduz latência, uso de banda e custos de cloud. Ferramentas como AWS Greengrass, Azure IoT Edge e Eclipse Mosquitto permitem rodar lógica de negócio próxima ao dispositivo.',
        },
        {
          pergunta: 'Quais são os maiores riscos de segurança em IoT?',
          resposta:
            'Dispositivos com credenciais padrão expostos, firmware não atualizado (sem OTA), comunicação não criptografada, ausência de autenticação mútua (certificados X.509) e superfície de ataque física. O OWASP IoT Top 10 lista as vulnerabilidades mais críticas.',
        },
        {
          pergunta: 'Preciso de certificação para trabalhar com IoT?',
          resposta:
            'Não há certificação única dominante no mercado IoT. As mais relevantes são as certificações de cloud (AWS IoT Core learning plans, Microsoft Azure IoT Developer) e certificações de hardware como Certified LoRaWAN Network Associate. Portfólio de projetos documentados vale mais.',
        },
      ],
      roadmap: [
        {
          id: 'iot-fundamentos-eletronicos',
          titulo: 'Eletrônica básica para IoT',
          descricao:
            'Lei de Ohm, circuitos básicos, GPIOs, protocolos seriais (I2C, SPI, UART), sensores analógicos e digitais, pull-up/pull-down, protoboard e multímetro.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Khan Academy — Eletrônica (gratuito PT-BR)',
              url: 'https://pt.khanacademy.org/science/electrical-engineering',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Brincando com Ideias — canal ESP32/Arduino PT-BR (YouTube)',
              url: 'https://www.youtube.com/@BrincandocomIdeias',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Filipeflop — tutoriais Arduino e ESP32 em PT-BR',
              url: 'https://www.filipeflop.com/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Sparkfun — guias de eletrônica para iniciantes (gratuito)',
              url: 'https://learn.sparkfun.com/tutorials',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Adafruit Learning System — tutoriais gratuitos',
              url: 'https://learn.adafruit.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-microcontroladores',
          titulo: 'Microcontroladores — Arduino e ESP32',
          descricao:
            'Programação em C/C++ para Arduino; IDE do Arduino; ESP32 com Wi-Fi e Bluetooth; projetos básicos com LEDs, displays, sensores de temperatura e umidade.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Arduino — documentação e referência oficial',
              url: 'https://www.arduino.cc/reference/pt/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Espressif — documentação oficial do ESP32',
              url: 'https://docs.espressif.com/projects/esp-idf/en/latest/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Wokwi — simulador Arduino/ESP32 online gratuito',
              url: 'https://wokwi.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Arduino ProjectHub — projetos da comunidade',
              url: 'https://create.arduino.cc/projecthub',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Curto Circuito — canal YouTube PT-BR ESP32',
              url: 'https://www.youtube.com/@CurtoCircuito',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Random Nerd Tutorials — tutoriais ESP32 gratuitos',
              url: 'https://randomnerdtutorials.com/projects-esp32/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-protocolos',
          titulo: 'Protocolos de comunicação IoT',
          descricao:
            'MQTT (broker, QoS, tópicos, retain), CoAP, HTTP/REST para IoT, AMQP; redes sem fio: Wi-Fi, Bluetooth BLE, Zigbee, LoRaWAN, NB-IoT e LTE-M.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'MQTT — documentação oficial e guia de início',
              url: 'https://mqtt.org/getting-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'HiveMQ — MQTT Essentials (série gratuita)',
              url: 'https://www.hivemq.com/mqtt-essentials/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LoRa Alliance — guia LoRaWAN para iniciantes',
              url: 'https://lora-alliance.org/about-lorawan/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Eclipse Mosquitto — broker MQTT open-source',
              url: 'https://mosquitto.org/documentation/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Canal Maker Hero — IoT e MQTT PT-BR (YouTube)',
              url: 'https://www.youtube.com/@MakerHero',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'iot-python-micropython',
          titulo: 'Python e MicroPython para IoT',
          descricao:
            'Python no Raspberry Pi; MicroPython e CircuitPython em microcontroladores; bibliotecas de sensores, automação e scripts de coleta de dados.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'MicroPython — documentação oficial',
              url: 'https://docs.micropython.org/en/latest/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Raspberry Pi — documentação oficial (gratuito)',
              url: 'https://www.raspberrypi.com/documentation/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'CircuitPython — guia Adafruit (gratuito)',
              url: 'https://learn.adafruit.com/welcome-to-circuitpython',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Real Python — Python para Raspberry Pi',
              url: 'https://realpython.com/python-raspberry-pi/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-linux-embedded',
          titulo: 'Linux embarcado e sistemas operacionais de tempo real',
          descricao:
            'Shell scripting, systemd, GPIO via Linux, RTOS (FreeRTOS), threads e filas em sistemas embarcados, cross-compilation e toolchains.',
          etapa: 'fundamentos',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'FreeRTOS — documentação oficial e exemplos',
              url: 'https://www.freertos.org/Documentation/RTOS_book.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'The Linux Command Line — livro gratuito',
              url: 'https://linuxcommand.org/tlcl.php',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Buildroot — sistema de build para Linux embarcado',
              url: 'https://buildroot.org/docs.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Bootlin — cursos de Linux embarcado (alguns gratuitos)',
              url: 'https://bootlin.com/training/',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-cloud-aws',
          titulo: 'AWS IoT Core',
          descricao:
            'AWS IoT Core: device registry, message broker, regras, shadow de dispositivos, AWS Greengrass para edge; integração com Lambda, DynamoDB e Timestream.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'AWS IoT Core — documentação oficial PT-BR',
              url: 'https://docs.aws.amazon.com/pt_br/iot/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'AWS Skill Builder — IoT Learning Plan (gratuito)',
              url: 'https://explore.skillbuilder.aws/learn/public/learning_plan/view/92/iot-learning-plan',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'AWS IoT Greengrass — documentação edge',
              url: 'https://docs.aws.amazon.com/greengrass/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Tutorials Dojo — guias AWS IoT (gratuito)',
              url: 'https://tutorialsdojo.com/amazon-web-services-aws-cheat-sheets/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'AWS — canal YouTube com tutoriais IoT',
              url: 'https://www.youtube.com/@amazonwebservices',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-azure-iot',
          titulo: 'Azure IoT Hub e Azure IoT Edge',
          descricao:
            'Azure IoT Hub: provisionamento de dispositivos (DPS), mensagens D2C e C2D, rotas, Azure IoT Edge para workloads na borda, Azure Stream Analytics e Time Series Insights.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Azure IoT Hub — documentação Microsoft PT-BR',
              url: 'https://learn.microsoft.com/pt-br/azure/iot-hub/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Azure IoT Edge — documentação Microsoft',
              url: 'https://learn.microsoft.com/pt-br/azure/iot-edge/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Microsoft Learn — Azure IoT Developer (gratuito)',
              url: 'https://learn.microsoft.com/pt-br/training/paths/develop-azure-iot-solutions/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Azure IoT Central — plataforma SaaS IoT',
              url: 'https://learn.microsoft.com/pt-br/azure/iot-central/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'iot-dados-dashboards',
          titulo: 'Ingestão de dados, séries temporais e dashboards',
          descricao:
            'InfluxDB para séries temporais; Grafana para visualização; Kafka para streaming em alta escala; Node-RED para fluxos IoT sem código; MQTT to database pipelines.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Node-RED — documentação e primeiros passos',
              url: 'https://nodered.org/docs/getting-started/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'InfluxDB — guia de início rápido',
              url: 'https://docs.influxdata.com/influxdb/cloud/get-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Grafana — documentação oficial',
              url: 'https://grafana.com/docs/grafana/latest/getting-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Confluent — Kafka para IoT (artigos gratuitos)',
              url: 'https://developer.confluent.io/learn-kafka/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ThingsBoard — plataforma IoT open-source',
              url: 'https://thingsboard.io/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-seguranca',
          titulo: 'Segurança em IoT',
          descricao:
            'Autenticação mútua (TLS/certificados X.509), OTA updates seguros, criptografia no dispositivo, OWASP IoT Top 10, hardening de firmware e gestão de chaves.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'OWASP IoT Security Testing Guide',
              url: 'https://owasp.org/www-project-iot-security-testing-guide/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'NIST — IoT Cybersecurity Program',
              url: 'https://www.nist.gov/programs-projects/nist-cybersecurity-iot-program',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'AWS — melhores práticas de segurança IoT',
              url: 'https://docs.aws.amazon.com/iot/latest/developerguide/security-best-practices.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Mozilla IoT Security Principles (gratuito)',
              url: 'https://iot.mozilla.org/principles/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Expliot Framework — testes de segurança IoT',
              url: 'https://gitlab.com/expliot_framework/expliot',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-machine-learning-edge',
          titulo: 'Machine Learning em IoT (TinyML)',
          descricao:
            'TensorFlow Lite Micro, Edge Impulse, modelos de detecção de anomalias em dispositivos, inferência no dispositivo vs na nuvem e quantização de modelos.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Edge Impulse — plataforma TinyML (gratuito)',
              url: 'https://docs.edgeimpulse.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'TensorFlow Lite Micro — documentação oficial',
              url: 'https://www.tensorflow.org/lite/microcontrollers',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'TinyML — DeepLearning.AI (curso pago, com audit gratuito)',
              url: 'https://www.coursera.org/specializations/iot-machine-learning',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Pete Warden — TinyML blog (gratuito)',
              url: 'https://petewarden.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Harvard — TinyML edX (gratuito para auditar)',
              url: 'https://www.edx.org/professional-certificate/harvardx-tiny-machine-learning',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'iot-industria40',
          titulo: 'Indústria 4.0 e IIoT',
          descricao:
            'Industrial IoT (IIoT), OPC-UA para automação industrial, manutenção preditiva, gêmeos digitais (Azure Digital Twins), integração com SCADA e sistemas legados.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'OPC Foundation — OPC-UA especificação e guias',
              url: 'https://opcfoundation.org/developer-tools/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Azure Digital Twins — documentação Microsoft PT-BR',
              url: 'https://learn.microsoft.com/pt-br/azure/digital-twins/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'FIWARE — plataforma smart cities/IIoT open-source',
              url: 'https://www.fiware.org/developers/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Fraunhofer — guias Indústria 4.0 (gratuito)',
              url: 'https://www.iese.fraunhofer.de/en/fields_of_competence/industrie-4-0.html',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Brasil Mais Produtivo — Indústria 4.0 (PT-BR)',
              url: 'https://www.gov.br/mdic/pt-br/assuntos/industria/industria-40',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'iot-agro',
          titulo: 'Agro-IoT e smart agriculture',
          descricao:
            'Sensores de solo, clima e irrigação; LoRaWAN em áreas rurais sem cobertura celular; plataformas como Telit e Harvest; rastreamento de gado e máquinas agrícolas.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Embrapii — IoT para agronegócio (PT-BR)',
              url: 'https://embrapii.org.br/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'TTN (The Things Network) — LoRaWAN para agro',
              url: 'https://www.thethingsnetwork.org/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Libelium — guias de sensores ambientais',
              url: 'https://www.libelium.com/resources/top_50_iot_sensor_applications_ranking/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Canal AgroDigital — IoT no campo (YouTube PT-BR)',
              url: 'https://www.youtube.com/results?search_query=IoT+agronegocio+brasil',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'AWS Certified IoT Learning Plan',
          provedor: 'AWS',
          nivel: 'associate',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://explore.skillbuilder.aws/learn/public/learning_plan/view/92/iot-learning-plan',
          etapa: 'ferramentas',
          observacao:
            'Não há exame de certificação dedicado a IoT na AWS; a trilha cobre os serviços relevantes e gera badge digital.',
        },
        {
          nome: 'Microsoft Certified: Azure IoT Developer Specialty',
          provedor: 'Microsoft',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/azure-iot-developer-specialty/',
          etapa: 'ferramentas',
          observacao:
            'Certificação mais reconhecida no mercado corporativo IoT; exige experiência prévia com Azure.',
        },
        {
          nome: 'Certified LoRaWAN Network Associate (CLNA)',
          provedor: 'LoRa Alliance',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 300,
          url: 'https://lora-alliance.org/lora-alliance-membership/certification/',
          etapa: 'especializacao',
          observacao:
            'Relevante para projetos de smart cities e agro-IoT que usam LoRaWAN; reconhecimento crescente no Brasil.',
        },
      ],
    },

    // --- ar-vr ---
    {
      slug: 'ar-vr',
      nome: 'AR / VR',
      resumo:
        'Desenvolve experiências de realidade aumentada e virtual para games, treinamentos e aplicações industriais.',
      demanda: 'nicho',
      faixaSalarialBR: 'R$ 5.000 – R$ 22.000',
      salarioBR: {
        junior: 'R$ 5.000 – R$ 8.000',
        pleno: 'R$ 8.000 – R$ 15.000',
        senior: 'R$ 15.000 – R$ 22.000',
        fonte: 'Glassdoor BR, LinkedIn Salary, pesquisas de mercado XR 2025',
        atualizadoEm: '2025-01',
        observacao:
          'Mercado ainda incipiente no Brasil; a maioria das oportunidades sênior é remota para empresas internacionais. Apple Vision Pro e Meta Quest 3 impulsionam contratações em 2024–2025.',
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=realidade%20virtual%20aumentada&location=Brasil',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=realidade+virtual',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-unity',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/brasil-vr-developer-vagas-SRCH_IL.0,6_IN36_KO7,19.htm',
        },
      ],
      tempoEstimado: {
        total: '12–20 meses',
        porFase: {
          iniciante: '4–5 meses',
          intermediario: '5–7 meses',
          avancado: '3–8 meses',
        },
      },
      faq: [
        {
          pergunta: 'Unity ou Unreal Engine para AR/VR?',
          resposta:
            'Unity é mais usado em VR/AR no geral, tem maior ecossistema de assets e documentação para XR, e é predominante em jogos mobile/VR independente. Unreal Engine tem gráficos mais fotorrealistas e é preferido em produções AAA, simulações industriais e visualizações arquitetônicas. Para quem está começando, Unity tem curva de aprendizado menor.',
        },
        {
          pergunta: 'Preciso ter um headset VR para desenvolver?',
          resposta:
            'Para desenvolvimento inicial não é obrigatório. Emuladores como o Meta Quest Link permitem testar no PC. Para AR mobile (ARCore/ARKit), qualquer smartphone moderno serve. Mas para testes reais de UX e performance, ter acesso a um headset (Meta Quest 2, que custa menos) é muito importante.',
        },
        {
          pergunta: 'Quais são as principais aplicações profissionais de XR no Brasil?',
          resposta:
            'Treinamento industrial (simulação de procedimentos de risco), educação, arquitetura e engenharia (BIM em VR), saúde (cirurgia simulada, terapia de fobias), varejo (try-on virtual) e marketing experiencial são os principais setores. Games VR ainda têm mercado limitado no Brasil.',
        },
        {
          pergunta: 'WebXR vale a pena aprender?',
          resposta:
            'Sim, especialmente para experiências de AR/VR acessíveis sem instalação, via navegador. É ideal para marketing, experiências educacionais e demos corporativos. Three.js, A-Frame e Babylon.js são as principais bibliotecas. A desvantagem é performance inferior a apps nativos.',
        },
        {
          pergunta: 'O Apple Vision Pro muda o mercado de XR?',
          resposta:
            'Sim. Com visionOS, a Apple entrou no mercado de mixed reality com foco em produtividade e enterprise. Empresas estão contratando desenvolvedores visionOS (SwiftUI + RealityKit). É uma especialização nova com pouca concorrência e alta remuneração no mercado internacional.',
        },
        {
          pergunta: 'Qual a diferença entre AR, VR e MR?',
          resposta:
            'VR (Realidade Virtual) imersiva substitui completamente o ambiente físico por um digital. AR (Realidade Aumentada) sobrepõe elementos digitais ao mundo real (ex: Pokémon GO). MR (Realidade Mista) permite interação entre objetos digitais e físicos em tempo real (ex: HoloLens, Apple Vision Pro). XR é o termo guarda-chuva para os três.',
        },
        {
          pergunta: 'Como é o mercado de trabalho para dev XR no Brasil?',
          resposta:
            'É um nicho com poucas vagas formais no Brasil, mas em crescimento. A maioria dos profissionais trabalha em estúdios de games, agências de marketing experiencial, empresas de simulação industrial ou remotamente para o exterior. Freelance e projetos pontuais são comuns nessa área.',
        },
      ],
      roadmap: [
        {
          id: 'arvr-fundamentos-matematica',
          titulo: 'Matemática 3D — vetores, matrizes e quaternions',
          descricao:
            'Vetores 2D/3D, produto escalar e vetorial, matrizes de transformação (translação, rotação, escala), quaternions para rotação sem gimbal lock e sistemas de coordenadas.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: '3Blue1Brown — Essence of Linear Algebra (YouTube)',
              url: 'https://www.youtube.com/@3blue1brown',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Khan Academy — Álgebra Linear (gratuito PT-BR)',
              url: 'https://pt.khanacademy.org/math/linear-algebra',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Unity — matemática 3D para jogos (documentação)',
              url: 'https://docs.unity3d.com/Manual/VectorCookbook.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Freya Holmér — Math for Game Devs (YouTube)',
              url: 'https://www.youtube.com/@acegikmo',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Immersive Math — livro interativo gratuito',
              url: 'https://immersivemath.com/ila/index.html',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-unity-basico',
          titulo: 'Unity — fundamentos',
          descricao:
            'Interface do Unity Editor, GameObjects, componentes, cenas, scripts em C#, física, colisões, animações básicas, prefabs, asset store e build para plataformas.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Unity Learn — cursos oficiais gratuitos (PT-BR disponível)',
              url: 'https://learn.unity.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Unity — documentação oficial',
              url: 'https://docs.unity3d.com/Manual/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Brackeys — Unity para iniciantes (YouTube)',
              url: 'https://www.youtube.com/@Brackeys',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Gabriel Aguiar — Unity PT-BR (YouTube)',
              url: 'https://www.youtube.com/@GabrielAguiarProd',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'C# para Unity — Curso em vídeo (PT-BR gratuito)',
              url: 'https://www.cursoemvideo.com/curso/curso-de-csharp/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Unity Asset Store — assets gratuitos para aprendizado',
              url: 'https://assetstore.unity.com/?free=true',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-conceitos-xr',
          titulo: 'Conceitos fundamentais de XR',
          descricao:
            'Tracking (inside-out, outside-in), 6DoF vs 3DoF, campo de visão (FoV), IPD, latência e motion sickness, frame rate mínimo para VR (72–120fps), comfort guidelines.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Meta — VR Design Guidelines (gratuito)',
              url: 'https://developer.oculus.com/resources/vr-best-practices/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Unity XR — documentação oficial',
              url: 'https://docs.unity3d.com/Manual/XR.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Valem Tutorials — XR com Unity (YouTube)',
              url: 'https://www.youtube.com/@ValemTutorials',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Apple Vision Pro — Human Interface Guidelines',
              url: 'https://developer.apple.com/design/human-interface-guidelines/spatial-layout',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'XR Bootcamp — recursos gratuitos para iniciantes',
              url: 'https://xrbootcamp.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-hardware',
          titulo: 'Ecossistema de hardware XR',
          descricao:
            'Meta Quest 2/3/Pro, Apple Vision Pro, HTC Vive, PlayStation VR2, HoloLens 2; smartphones com ARCore e ARKit; configuração de ambiente de desenvolvimento para cada plataforma.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Meta Quest — developer documentation',
              url: 'https://developer.oculus.com/documentation/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Apple Vision Pro — developer documentation',
              url: 'https://developer.apple.com/visionos/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ARCore — supported devices (Google)',
              url: 'https://developers.google.com/ar/devices',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Microsoft HoloLens 2 — developer guide',
              url: 'https://learn.microsoft.com/en-us/hololens/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-modelagem-3d',
          titulo: 'Modelagem 3D e assets',
          descricao:
            'Blender para modelagem, UV mapping e baking; formatos (glTF, FBX, OBJ); otimização de polígonos para XR (LOD, occlusion culling); texturas PBR e shaders básicos.',
          etapa: 'fundamentos',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Blender — documentação oficial (gratuito)',
              url: 'https://docs.blender.org/manual/pt/dev/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Blender Guru — tutoriais gratuitos (YouTube)',
              url: 'https://www.youtube.com/@blenderguru',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Sketchfab — biblioteca de modelos 3D gratuitos',
              url: 'https://sketchfab.com/features/free-3d-models',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Poly Pizza — modelos 3D low-poly gratuitos',
              url: 'https://poly.pizza/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-openxr-xri',
          titulo: 'OpenXR e XR Interaction Toolkit (Unity)',
          descricao:
            'Padrão OpenXR para portabilidade entre plataformas; Unity XR Interaction Toolkit (XRI): locomotion, hands, interactables, sockets; input system e XR Device Simulator.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Unity XR Interaction Toolkit — documentação',
              url: 'https://docs.unity3d.com/Packages/com.unity.xr.interaction.toolkit@3.0/manual/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'OpenXR — Khronos Group specification',
              url: 'https://www.khronos.org/openxr/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Unity Learn — Create with VR (curso gratuito)',
              url: 'https://learn.unity.com/course/create-with-vr',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Dilmer Valecillos — Unity XR tutorials (YouTube)',
              url: 'https://www.youtube.com/@dilmerv',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Valem — XRI 3.0 completo (YouTube)',
              url: 'https://www.youtube.com/@ValemTutorials',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-arcore-arkit',
          titulo: 'AR mobile — ARCore e ARKit',
          descricao:
            'ARCore (Android/Unity): plane detection, hit testing, anchors, cloud anchors, face tracking, depth API; ARKit (iOS): RealityKit, SCNKit, anchors, people occlusion e LiDAR.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'ARCore — documentação Google',
              url: 'https://developers.google.com/ar/develop',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ARKit — documentação Apple',
              url: 'https://developer.apple.com/augmented-reality/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Unity AR Foundation — docs e tutoriais',
              url: 'https://docs.unity3d.com/Packages/com.unity.xr.arfoundation@5.1/manual/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Google — codelabs ARCore (gratuito)',
              url: 'https://developers.google.com/ar/develop/unity-arf/getting-started-ar-foundation',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Justin P. Barnett — AR tutorials Unity (YouTube)',
              url: 'https://www.youtube.com/@JustinPBarnett',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-webxr',
          titulo: 'WebXR e A-Frame',
          descricao:
            'WebXR Device API para AR/VR no navegador; A-Frame como framework declarativo HTML; Three.js para 3D web; Babylon.js; casos de uso para experiências sem instalação.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'WebXR — MDN (documentação PT-BR)',
              url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/WebXR_Device_API',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'A-Frame — documentação oficial',
              url: 'https://aframe.io/docs/1.5.0/introduction/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Three.js — documentação e exemplos',
              url: 'https://threejs.org/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Immersive Web — exemplos WebXR (gratuito)',
              url: 'https://immersive-web.github.io/webxr-samples/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-performance',
          titulo: 'Otimização de performance para XR',
          descricao:
            'Frame rate mínimo (72–120fps para VR), batching, occlusion culling, LOD (Level of Detail), lightmapping, draw calls, profiler do Unity e GPU profiling para Meta Quest.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Meta — Quest performance optimization guide',
              url: 'https://developer.oculus.com/documentation/unity/unity-perf/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Unity — Manual de otimização (gratuito)',
              url: 'https://docs.unity3d.com/Manual/OptimizingGraphicsPerformance.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Unity Learn — Art that performs (curso gratuito)',
              url: 'https://learn.unity.com/tutorial/fixing-performance-problems-2019-3',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Turbo Makes Games — otimização Unity (YouTube)',
              url: 'https://www.youtube.com/@TurboMakesGames',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-ux-espacial',
          titulo: 'UX para experiências espaciais',
          descricao:
            'Design de interfaces 3D, conforto do usuário em VR, prevenção de motion sickness, affordances espaciais, acessibilidade em XR e prototipagem com ferramentas como Figma XR e Gravity Sketch.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Apple — Spatial Design guidelines',
              url: 'https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Meta — Presence Platform design docs',
              url: 'https://developer.oculus.com/resources/vr-best-practices/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'XR UX — Podcast e artigos gratuitos',
              url: 'https://www.xruxpodcast.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Road to VR — artigos de UX e tendências XR',
              url: 'https://www.roadtovr.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Gravity Sketch — prototipagem 3D em VR',
              url: 'https://www.gravitysketch.com/education/',
              tipo: 'pratica',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-visionos',
          titulo: 'visionOS e Apple Vision Pro',
          descricao:
            'SwiftUI para visionOS, RealityKit e Reality Composer Pro, volumes e immersive spaces, hand tracking, eye tracking, SharePlay para experiências compartilhadas.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Apple — visionOS developer documentation',
              url: 'https://developer.apple.com/visionos/learn/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'WWDC24 — sessões visionOS (gratuitas)',
              url: 'https://developer.apple.com/wwdc24/',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hacking with Swift — visionOS tutorials',
              url: 'https://www.hackingwithswift.com/quick-start/swiftui',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Stewart Lynch — visionOS SwiftUI (YouTube)',
              url: 'https://www.youtube.com/@StewartLynch',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'arvr-publicacao',
          titulo: 'Publicação, distribuição e enterprise XR',
          descricao:
            'Meta Horizon Store e App Lab; SteamVR; distribuição enterprise (MDM para Quest); Apple App Store para visionOS; licenciamento e precificação de experiências XR B2B.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Meta — guia de publicação no Horizon Store',
              url: 'https://developer.oculus.com/resources/publish-mobile-submission/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SteamVR — guia para desenvolvedores',
              url: 'https://partner.steamgames.com/doc/features/steamvr',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Meta for Work — enterprise deployment',
              url: 'https://forwork.meta.com/developer/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Road to VR — mercado enterprise XR (artigos)',
              url: 'https://www.roadtovr.com/category/enterprise/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Unity Certified Associate: Game Developer',
          provedor: 'Unity Technologies',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 150,
          url: 'https://unity.com/products/unity-certifications',
          etapa: 'ferramentas',
          observacao:
            'Certificação mais reconhecida no mercado de Unity; cobre fundamentos que se aplicam diretamente a XR.',
        },
        {
          nome: 'Unity Certified Professional: Programmer',
          provedor: 'Unity Technologies',
          nivel: 'profissional',
          formato: 'prova',
          custoUSD: 250,
          url: 'https://unity.com/products/unity-certifications',
          etapa: 'especializacao',
          observacao:
            'Nível profissional para devs Unity com experiência; valorizado em estúdios de simulação e games XR.',
        },
      ],
    },

    // --- technical-writer ---
    {
      slug: 'technical-writer',
      nome: 'Technical Writer',
      resumo:
        'Cria documentação técnica de qualidade: guias, API docs, tutoriais e release notes para produtos de software.',
      demanda: 'nicho',
      faixaSalarialBR: 'R$ 4.000 – R$ 16.000',
      salarioBR: {
        junior: 'R$ 4.000 – R$ 6.500',
        pleno: 'R$ 6.500 – R$ 11.000',
        senior: 'R$ 11.000 – R$ 16.000',
        fonte: 'Glassdoor BR, LinkedIn Salary, STC Salary Survey 2024',
        atualizadoEm: '2025-01',
        observacao:
          'Profissionais com inglês avançado e experiência em API docs podem trabalhar remotamente para empresas americanas, chegando a USD 90.000–130.000/ano.',
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=technical%20writer&location=Brasil',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=redator+tecnico',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-technical-writer',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/brasil-technical-writer-vagas-SRCH_IL.0,6_IN36_KO7,23.htm',
        },
      ],
      tempoEstimado: {
        total: '8–14 meses',
        porFase: {
          iniciante: '3–4 meses',
          intermediario: '3–5 meses',
          avancado: '2–5 meses',
        },
      },
      faq: [
        {
          pergunta: 'Preciso saber programar para ser Technical Writer?',
          resposta:
            'Não é obrigatório saber programar fluentemente, mas entender código é essencial para documentar APIs, SDKs e ferramentas de desenvolvimento. Saber ler e executar exemplos de código em Python, JavaScript ou outra linguagem comum aumenta muito sua empregabilidade. Cursos de lógica de programação e API basics são suficientes para começar.',
        },
        {
          pergunta: 'O inglês é obrigatório para Technical Writer?',
          resposta:
            'Para trabalhar em empresas internacionais ou grandes fintechs/techs no Brasil, inglês avançado é praticamente obrigatório. A maioria da documentação de referência, guias de estilo e ferramentas do mercado está em inglês. Profissionais bilíngues têm salários significativamente maiores.',
        },
        {
          pergunta: 'Qual é a diferença entre Technical Writer e UX Writer?',
          resposta:
            'Technical Writer documenta produtos para públicos técnicos (guias de API, manuais de desenvolvedor, runbooks). UX Writer cria os textos dentro da interface do produto (botões, mensagens de erro, onboarding). As áreas se sobrepõem em conteúdo de ajuda e microcopy, e muitos profissionais transitam entre elas.',
        },
        {
          pergunta: 'O que é "docs as code" e por que é importante?',
          resposta:
            'Docs as code significa tratar documentação com as mesmas ferramentas de desenvolvimento: controle de versão (Git), revisão por pull request, CI/CD para publicação e escrita em formatos como Markdown ou reStructuredText. É a abordagem padrão em empresas de tech, então dominar Git e workflows colaborativos é essencial.',
        },
        {
          pergunta: 'Quais ferramentas um Technical Writer usa no dia a dia?',
          resposta:
            'Git e GitHub/GitLab para controle de versão de docs; Docusaurus, MkDocs ou Sphinx para sites de documentação; OpenAPI/Swagger para API docs; Confluence para documentação interna; Figma para comunicação com designers; ferramentas de screenshot e gravação de tela (Snagit, Loom) para tutoriais visuais.',
        },
        {
          pergunta: 'Existe mercado para Technical Writer no Brasil?',
          resposta:
            'O mercado brasileiro ainda é pequeno comparado ao americano, mas cresce com a expansão do setor de SaaS e fintechs. Empresas como Totvs, PicPay, Loft, Nuvemshop e as subsidiárias de Google, Microsoft e Amazon contratam TWs. A maioria das oportunidades está em São Paulo e no modelo remoto.',
        },
        {
          pergunta: 'Como montar portfólio de Technical Writing sem experiência?',
          resposta:
            'Contribua para projetos open source documentando código não documentado (many OSS projects need this); crie um site com amostras de documentação que você escrever para APIs públicas (ex: documentar a API do GitHub ou Spotify); participe do programa Google Season of Docs; faça cursos com projetos e publique no portfólio.',
        },
        {
          pergunta: 'API docs é uma especialização dentro do Technical Writing?',
          resposta:
            'Sim, e é a mais valorizada. Documentar APIs REST, GraphQL e SDKs exige conhecimento de HTTP, autenticação (OAuth, JWT), formatos JSON/XML e ferramentas como Postman e Swagger. Technical Writers com foco em API docs ganham 30–50% a mais que generalistas no mercado americano.',
        },
      ],
      roadmap: [
        {
          id: 'tw-escrita-tecnica',
          titulo: 'Escrita técnica — fundamentos',
          descricao:
            'Clareza, concisão e completude; estilos técnicos (active voice, second person); estrutura de documentos; guias de estilo Microsoft e Google; revisão e edição técnica.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Google Technical Writing — curso gratuito',
              url: 'https://developers.google.com/tech-writing',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Microsoft Writing Style Guide (gratuito)',
              url: 'https://learn.microsoft.com/en-us/style-guide/welcome/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Google Developer Style Guide (gratuito)',
              url: 'https://developers.google.com/style',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Write the Docs — Beginner\'s Guide to Docs',
              url: 'https://www.writethedocs.org/guide/writing/beginners-guide-to-docs/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Technical Writing 101 — Udemy (pago)',
              url: 'https://www.udemy.com/course/technical-writing-and-editing/',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Graça Simões — comunicação técnica PT-BR (YouTube)',
              url: 'https://www.youtube.com/results?search_query=escrita+tecnica+portugues',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'tw-tipos-documentacao',
          titulo: 'Tipos de documentação técnica',
          descricao:
            'Guias de início rápido (quickstart), tutoriais, how-tos, referências, runbooks/playbooks, changelogs e release notes; diagrama de Diataxis para organização de docs.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Diataxis — framework de documentação (gratuito)',
              url: 'https://diataxis.fr/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Write the Docs — guia de tipos de docs',
              url: 'https://www.writethedocs.org/guide/writing/docs-principles/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Stripe Docs — exemplo de docs de alta qualidade',
              url: 'https://stripe.com/docs',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Twilio Docs — referência de excelência em API docs',
              url: 'https://www.twilio.com/docs',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Good Docs Project — templates gratuitos',
              url: 'https://thegooddocsproject.dev/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-markdown-git',
          titulo: 'Markdown, Git e docs como código',
          descricao:
            'Markdown avançado (tabelas, admonitions, code blocks, callouts); reStructuredText; Git para documentação (branches, PRs); GitHub/GitLab Actions para CI/CD de docs.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Markdown Guide — referência completa gratuita',
              url: 'https://www.markdownguide.org/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Pro Git — livro gratuito PT-BR',
              url: 'https://git-scm.com/book/pt-br/v2',
              tipo: 'livro',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Write the Docs — Docs as Code guide',
              url: 'https://www.writethedocs.org/guide/docs-as-code/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'GitHub Skills — intro to GitHub (gratuito)',
              url: 'https://skills.github.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Vale Linter — linter para escrita técnica (open-source)',
              url: 'https://vale.sh/docs/vale-cli/installation/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-noções-programacao',
          titulo: 'Noções de programação para TWs',
          descricao:
            'Lógica de programação, HTTP e APIs REST (métodos, status codes, autenticação), JSON e XML, linha de comando (bash básico) e execução de exemplos de código.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Postman — aprender APIs (gratuito)',
              url: 'https://learning.postman.com/docs/getting-started/introduction/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'HTTP — MDN documentação PT-BR',
              url: 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Curso em Vídeo — Algoritmos e Lógica (gratuito PT-BR)',
              url: 'https://www.cursoemvideo.com/curso/curso-de-algoritmo/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'JSONPlaceholder — API de treino para TWs',
              url: 'https://jsonplaceholder.typicode.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'The Linux Command Line — básico gratuito',
              url: 'https://linuxcommand.org/tlcl.php',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-ferramentas-docs',
          titulo: 'Ferramentas de documentação — Docusaurus e MkDocs',
          descricao:
            'Docusaurus 3 (React-based), MkDocs com Material theme, Sphinx para Python; configuração de site de docs, navegação, search, versioning e deploy automático.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Docusaurus — documentação oficial',
              url: 'https://docusaurus.io/docs',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'MkDocs Material — documentação e setup',
              url: 'https://squidfunk.github.io/mkdocs-material/getting-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Sphinx — documentação para projetos Python',
              url: 'https://www.sphinx-doc.org/en/master/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ReadTheDocs — hospedagem gratuita de docs',
              url: 'https://docs.readthedocs.io/en/stable/tutorial/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'James Q Quick — Docusaurus tutorial (YouTube)',
              url: 'https://www.youtube.com/@JamesQQuick',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-api-docs',
          titulo: 'Documentação de APIs com OpenAPI e Swagger',
          descricao:
            'Especificação OpenAPI 3.x (paths, schemas, parameters, security), Swagger UI e Editor, Redoc, Postman para docs; autenticação (Bearer, API Key, OAuth 2.0) e exemplos de requests/responses.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'OpenAPI Specification — documentação gratuita',
              url: 'https://swagger.io/specification/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'idratherbewriting — API Documentation Course (gratuito)',
              url: 'https://idratherbewriting.com/learnapidoc/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Swagger Editor — editor online gratuito',
              url: 'https://editor.swagger.io/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Redoc — documentação de API open-source',
              url: 'https://redocly.com/docs/redoc/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Postman — documentação e API testing',
              url: 'https://learning.postman.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'APIs You Won\'t Hate — livro e blog (referência)',
              url: 'https://apisyouwonthate.com/',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-confluence-notion',
          titulo: 'Documentação interna — Confluence e Notion',
          descricao:
            'Confluence para wikis corporativas (templates, macros, espaços, permissões); Notion para equipes ágeis; documentação de processos, runbooks e ADRs (Architecture Decision Records).',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Confluence — documentação Atlassian (gratuito)',
              url: 'https://support.atlassian.com/confluence-cloud/resources/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Notion — guia para equipes técnicas',
              url: 'https://www.notion.so/help/guides',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ADR — Architecture Decision Records (gratuito)',
              url: 'https://adr.github.io/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Jira — integração com Confluence (Atlassian)',
              url: 'https://university.atlassian.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-ux-writing',
          titulo: 'UX Writing e microcopy',
          descricao:
            'Textos de interface (UI copy): botões, mensagens de erro, tooltips, onboarding e empty states; voz e tom do produto; testes A/B de copy; colaboração com designers no Figma.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'UX Writing Hub — recursos gratuitos',
              url: 'https://uxwritinghub.com/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Microcopy — livro Kinneret Yifrah (referência)',
              url: 'https://www.microcopybook.com/',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Nielsen Norman Group — UX Writing articles (gratuito)',
              url: 'https://www.nngroup.com/topic/writing/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'UX Writing BR — comunidade PT-BR',
              url: 'https://www.uxwriting.com.br/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'tw-localizacao',
          titulo: 'Localização e internacionalização de docs',
          descricao:
            'Conceitos de i18n e L10n, ferramentas de tradução (Crowdin, Phrase), manutenção de docs multilíngues, glossários técnicos, translation memories e trabalho com equipes de tradução.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Crowdin — plataforma de localização (freemium)',
              url: 'https://support.crowdin.com/enterprise/getting-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Localization Guide — Mozilla (gratuito)',
              url: 'https://mozilla-l10n.github.io/documentation/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Docusaurus i18n — guia oficial',
              url: 'https://docusaurus.io/docs/i18n/introduction',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Localization World — recursos e comunidade',
              url: 'https://localizationworld.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-metricas',
          titulo: 'Métricas de documentação e melhoria contínua',
          descricao:
            'Analytics para docs (Google Analytics, Plausible, Hotjar); métricas de satisfação (CSAT, NPS para docs); feedback de usuários; testes de usabilidade de documentação e melhoria iterativa.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Splunk — measuring documentation quality (artigo)',
              url: 'https://www.writethedocs.org/videos/na/2017/measuring-the-impact-of-your-documentation-krystle-berlanga/',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Write the Docs — conferências e talks gratuitas',
              url: 'https://www.writethedocs.org/videos/',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Google Analytics 4 — documentação oficial',
              url: 'https://support.google.com/analytics/answer/10089681',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hotjar — mapa de calor para páginas de docs',
              url: 'https://help.hotjar.com/hc/en-us/categories/115001323967',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'tw-portifolio',
          titulo: 'Portfólio e carreira como Technical Writer',
          descricao:
            'Construção de portfólio: amostras de escrita, contribuições open source (Google Season of Docs), blog técnico pessoal; currículo para TW, entrevistas e desafios de escrita técnica.',
          etapa: 'especializacao',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Google Season of Docs — programa de contribuição',
              url: 'https://developers.google.com/season-of-docs',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Write the Docs — como montar portfólio de TW',
              url: 'https://www.writethedocs.org/guide/starting-a-new-job/portfolio/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Tom Johnson — idratherbewriting career advice',
              url: 'https://idratherbewriting.com/category-jobapis/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Dev.to — publicar artigos técnicos gratuitamente',
              url: 'https://dev.to/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hashnode — blog técnico gratuito',
              url: 'https://hashnode.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Google Technical Writing Certification',
          provedor: 'Google',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://developers.google.com/tech-writing',
          etapa: 'fundamentos',
          observacao:
            'Certificado gratuito, amplamente reconhecido como ponto de partida. Não substitui portfólio, mas valida conhecimentos básicos.',
        },
        {
          nome: 'Certified Professional Technical Communicator (CPTC) — Foundation',
          provedor: 'STC (Society for Technical Communication)',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 500,
          url: 'https://www.stc.org/certification/',
          etapa: 'especializacao',
          observacao:
            'Principal certificação formal de Technical Writing; maior reconhecimento nos EUA que no Brasil. Exige experiência comprovada.',
        },
        {
          nome: 'Technical Writing — Udemy Bootcamp',
          provedor: 'Udemy',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 30,
          url: 'https://www.udemy.com/course/technical-writing-and-editing/',
          etapa: 'fundamentos',
          observacao:
            'Certificado de conclusão de curso; não é certificação formal, mas útil para portfólio de iniciantes.',
        },
      ],
    },

    // --- devrel ---
    {
      slug: 'devrel',
      nome: 'DevRel / Developer Advocate',
      resumo:
        'Representa a empresa na comunidade de desenvolvedores por meio de conteúdo, palestras e contribuições open source.',
      demanda: 'nicho',
      faixaSalarialBR: 'R$ 7.000 – R$ 25.000',
      salarioBR: {
        junior: 'R$ 7.000 – R$ 11.000',
        pleno: 'R$ 11.000 – R$ 18.000',
        senior: 'R$ 18.000 – R$ 25.000',
        fonte: 'Glassdoor BR, LinkedIn Salary, State of Developer Relations 2024',
        atualizadoEm: '2025-01',
        observacao:
          'Muitas posições são remotas para empresas americanas; nesse caso, salários podem chegar a USD 120.000–180.000/ano. Benefícios frequentemente incluem viagens para conferências.',
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=developer%20relations%20advocate&location=Brasil',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=developer+advocate',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-developer-advocate',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/brasil-developer-advocate-vagas-SRCH_IL.0,6_IN36_KO7,25.htm',
        },
      ],
      tempoEstimado: {
        total: '2–4 anos (incluindo experiência técnica anterior)',
        porFase: {
          iniciante: '6–12 meses',
          intermediario: '12–18 meses',
          avancado: '6–18 meses',
        },
      },
      faq: [
        {
          pergunta: 'Preciso ser programador para entrar em DevRel?',
          resposta:
            'Sim, na maioria das empresas. DevRel é uma função de transição para desenvolvedores que gostam de ensinar e se comunicar. A base técnica sólida é essencial para ganhar credibilidade na comunidade, criar demos e conteúdo técnico relevante. Sem experiência prática como dev, é difícil ter impacto real.',
        },
        {
          pergunta: 'Qual é a diferença entre Developer Advocate, Developer Evangelist e Community Manager?',
          resposta:
            'Developer Advocate foca em representar os devs dentro da empresa e defender os interesses deles (two-way advocacy). Developer Evangelist tem foco mais externo: disseminar o produto para novos devs. Community Manager cuida do relacionamento com a comunidade existente. Na prática, muitas empresas usam os termos de forma intercambiável.',
        },
        {
          pergunta: 'DevRel é uma carreira de longo prazo ou trampolim para outro cargo?',
          resposta:
            'As duas coisas acontecem. Muitos DevRel sênior constroem carreiras longas e se tornam Head of Developer Relations, VP of DevRel ou CTO. Outros usam como trampolim para PM (Product Manager), Technical Sales ou fundação de startups. A visibilidade que DevRel gera abre muitas portas.',
        },
        {
          pergunta: 'Preciso saber criar vídeos e dar palestras?',
          resposta:
            'São habilidades muito valorizadas, mas não todas de uma vez. Alguns DevRels se destacam mais por escrita (blog, documentação), outros por vídeos, outros por palestras. A maioria desenvolve o conjunto completo ao longo do tempo. O mais importante inicialmente é ter conteúdo técnico de qualidade.',
        },
        {
          pergunta: 'Como medir o sucesso em DevRel?',
          resposta:
            'As métricas variam por empresa, mas incluem: crescimento da comunidade (Discord, fórum), downloads de SDK/API, adoção de features, traffic de docs, qualidade e quantidade de conteúdo produzido, NPS de eventos, e em alguns casos, influenced revenue (deals em que o DevRel teve papel). O modelo SPACE é amplamente usado.',
        },
        {
          pergunta: 'DevRel no Brasil é diferente dos EUA?',
          resposta:
            'Sim. No Brasil, o mercado é menor e as posições são mais raras, concentradas em São Paulo. A maioria das oportunidades sênior bem remuneradas é em empresas americanas com trabalho remoto. Em PT-BR há menos conteúdo de referência, o que também significa menos concorrência para quem cria conteúdo de qualidade.',
        },
        {
          pergunta: 'Vale a pena criar canal no YouTube e blog para entrar em DevRel?',
          resposta:
            'Sim, muito. Um portfólio de conteúdo técnico publicado é a principal forma de demonstrar capacidade e se destacar. Empresas procuram DevRels que já têm presença na comunidade. Blogs como Hashnode e Dev.to e canal no YouTube são excelentes pontos de partida.',
        },
        {
          pergunta: 'Quais empresas contratam DevRel no Brasil?',
          resposta:
            'Stripe, Twilio, MongoDB, HashiCorp, GitHub, GitLab, Cloudflare, Databricks e startups de API/infraestrutura frequentemente contratam DevRels remotos no Brasil. Entre empresas brasileiras, Loft, Nubank, PicPay e Neon têm ou tiveram posições de DevRel.',
        },
      ],
      roadmap: [
        {
          id: 'dr-base-tecnica',
          titulo: 'Base técnica como desenvolvedor',
          descricao:
            'Experiência prática como desenvolvedor (ao menos 2 anos recomendados); conhecimento de APIs, cloud, databases; capacidade de construir demos funcionais; contribuição a projetos open source.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'GitHub — guia de contribuição open source',
              url: 'https://opensource.guide/pt/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'freeCodeCamp — cursos gratuitos de desenvolvimento',
              url: 'https://www.freecodecamp.org/portuguese/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Postman — APIs para devs (gratuito)',
              url: 'https://learning.postman.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'First Contributions — seu primeiro PR open source',
              url: 'https://firstcontributions.github.io/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Dev.to — comunidade de devs para publicar aprendizados',
              url: 'https://dev.to/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dr-o-que-e-devrel',
          titulo: 'O que é Developer Relations',
          descricao:
            'Funções em DevRel (Advocate, Evangelist, Community, Docs), o triângulo DevRel (produto, comunidade, conteúdo), métricas SPACE e AAARR adaptado para DevRel, exemplos de programas de sucesso.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'DevRel.co — recursos e artigos gratuitos',
              url: 'https://devrel.co/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DevRel.com.br — comunidade brasileira',
              url: 'https://devrel.com.br/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'State of Developer Relations 2024 — relatório anual',
              url: 'https://www.stateofdeveloperrelations.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DevRel Collective — Slack e recursos gratuitos',
              url: 'https://devrelcollective.fun/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Orbit — modelo de comunidade e engajamento',
              url: 'https://orbit.love/blog/developer-marketing',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'The Business Value of DevRel — artigo Mary Thengvall',
              url: 'https://www.marythengvall.com/blog/2019/5/1/what-is-developer-relations-and-why-should-you-care',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dr-comunicacao',
          titulo: 'Comunicação e apresentação em público',
          descricao:
            'Oratória para eventos técnicos, estrutura de apresentações (storytelling técnico), submissão de propostas (CFPs), workshops hands-on e demos ao vivo sem falhar.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Toastmasters — clube de oratória (presencial e online)',
              url: 'https://www.toastmasters.org/',
              tipo: 'pratica',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'TED — como dar uma great talk (guia gratuito)',
              url: 'https://www.ted.com/participate/organize-a-local-tedx-event/tedx-organizer-guide/speakers-program/prepare-your-speaker/3-steps-to-a-great-ted-talk',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Nerd For Tech — submissão de CFPs (Medium)',
              url: 'https://medium.com/nerd-for-tech/how-to-submit-a-great-conference-talk-proposal-cfp-c1f108b47e5e',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Canal TED (YouTube) — palestras como referência',
              url: 'https://www.youtube.com/@TED',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DevBR — eventos e CFPs no Brasil (comunidade)',
              url: 'https://comunidade.devbr.net/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'dr-escrita-tecnica',
          titulo: 'Escrita técnica para DevRel',
          descricao:
            'Blog posts técnicos de alto impacto, tutoriais, changelogs, README memoráveis; SEO técnico; plataformas (Hashnode, Dev.to, Medium) e publicação no blog da empresa.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Google Technical Writing — curso gratuito',
              url: 'https://developers.google.com/tech-writing',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hashnode — plataforma de blog técnico gratuita',
              url: 'https://hashnode.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Dev.to — comunidade e blog técnico',
              url: 'https://dev.to/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Awesome README — exemplos de READMEs excelentes',
              url: 'https://github.com/matiassingers/awesome-readme',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SEO para devs — Ahrefs blog gratuito',
              url: 'https://ahrefs.com/blog/technical-seo/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dr-conteudo-video',
          titulo: 'Produção de conteúdo em vídeo',
          descricao:
            'Configuração básica de estúdio (microfone, câmera, iluminação), OBS Studio para gravação e streaming, edição com DaVinci Resolve ou Kdenlive, YouTube Analytics e estratégia de conteúdo.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'OBS Studio — documentação e guia oficial (gratuito)',
              url: 'https://obsproject.com/wiki/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DaVinci Resolve — edição de vídeo gratuita',
              url: 'https://www.blackmagicdesign.com/br/products/davinciresolve/training',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'YouTube Creator Academy — curso oficial gratuito',
              url: 'https://creatoracademy.youtube.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Loom — gravação rápida de demos técnicas',
              url: 'https://www.loom.com/blog/how-to-make-tutorial-videos',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Fireship — referência de conteúdo técnico conciso (YouTube)',
              url: 'https://www.youtube.com/@Fireship',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dr-comunidade',
          titulo: 'Construção e gestão de comunidade',
          descricao:
            'Criação e moderação de Discord e fórum; organização de meetups e hackathons; gestão de embaixadores e programas de champions; ferramentas (Common Room, Orbit, Bevy).',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Discord — guia para criadores de comunidade',
              url: 'https://discord.com/community',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Common Room — platform de inteligência de comunidade',
              url: 'https://www.commonroom.io/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Bevy — plataforma de meetups virtuais e presenciais',
              url: 'https://www.bevy.com/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'CMX Hub — recursos de community management',
              url: 'https://cmxhub.com/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Meetup.com — organizar eventos técnicos gratuitos',
              url: 'https://www.meetup.com/ptbr/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'dr-demos-amostras',
          titulo: 'Demos técnicas e sample apps',
          descricao:
            'Construção de sample apps impressionantes, starterkits, boilerplates e repositórios de exemplos; design de fluxo "hello world" para novos usuários; contribuição para SDKs.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Awesome Lists — referência de projetos de demonstração',
              url: 'https://github.com/sindresorhus/awesome',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'GitHub — melhores práticas para sample repos',
              url: 'https://github.com/github/docs/blob/main/CONTRIBUTING.md',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Stripe — exemplos de DX excelente em SDKs',
              url: 'https://github.com/stripe-samples',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Twilio — repositório de demos (referência)',
              url: 'https://github.com/TwilioDevEd',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Glitch — deploy rápido de demos técnicas (gratuito)',
              url: 'https://glitch.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dr-metricas',
          titulo: 'Métricas e estratégia em DevRel',
          descricao:
            'Modelo SPACE para DevRel, KPIs de comunidade, attribution de receita, relatórios executivos, OKRs para DevRel, ferramentas de análise (Common Room, Orbit) e defesa de orçamento.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'DevRel Qualified Leads — Mary Thengvall (artigo)',
              url: 'https://www.marythengvall.com/blog/2020/3/5/devrel-qualified-leads-the-secret-to-devrel-roi',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Developer Relations — livro Mary Thengvall (referência)',
              url: 'https://www.devrelbook.com/',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Orbit — modelo de engajamento de comunidade',
              url: 'https://orbit.love/blog/developer-relations-metrics',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DX Tips — newsletter semanal gratuita sobre DevRel',
              url: 'https://dxtips.io/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dr-developer-experience',
          titulo: 'Developer Experience (DX)',
          descricao:
            'Princípios de DX: onboarding, documentação, SDKs, error messages, changelog, developer portals; como auditar e melhorar a DX de um produto; ferramentas de feedback.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'DX at Scale — livro e recursos Stripe (referência)',
              url: 'https://stripe.com/blog/developer-experience',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Luca Steeb — DX metrics and developer portals',
              url: 'https://www.lucasteeb.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'APIs You Won\'t Hate — DX para APIs',
              url: 'https://apisyouwonthate.com/',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Bumble Bee DX Podcast — episódios gratuitos',
              url: 'https://bumblebee.dev/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Developer Portal Awards — referências de portais (gratuito)',
              url: 'https://www.developerportalwards.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dr-lideranca',
          titulo: 'Liderança em DevRel — Head of DevRel',
          descricao:
            'Construção e gestão de time de DevRel, estratégia de programa de desenvolvedores, orçamento de eventos e conteúdo, partnership com produto e marketing, relatórios de board.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'The Business Value of Developer Relations — livro',
              url: 'https://www.apress.com/gp/book/9781484237472',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'DevRel Weekly — newsletter gratuita',
              url: 'https://devrelweekly.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SlashData — relatórios de ecossistema dev (alguns gratuitos)',
              url: 'https://www.slashdata.co/free-resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hoopy — DevRel consultancy resources',
              url: 'https://hoopy.io/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Google Technical Writing Certification',
          provedor: 'Google',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://developers.google.com/tech-writing',
          etapa: 'fundamentos',
          observacao:
            'Útil como complemento ao portfólio de DevRel; valida habilidades de escrita técnica.',
        },
        {
          nome: 'AWS Certified Cloud Practitioner',
          provedor: 'AWS',
          nivel: 'iniciante',
          formato: 'prova',
          custoUSD: 100,
          url: 'https://aws.amazon.com/pt/certification/certified-cloud-practitioner/',
          etapa: 'fundamentos',
          observacao:
            'DevRels em empresas de cloud ou SaaS se beneficiam de certificações de cloud para aumentar credibilidade técnica.',
        },
      ],
    },

    // --- solutions-engineer ---
    {
      slug: 'solutions-engineer',
      nome: 'Solutions / Sales Engineer',
      resumo:
        'Apoia o processo comercial de empresas de tecnologia com expertise técnica, demos e implementações — a ponte entre o produto e o cliente.',
      demanda: 'media',
      faixaSalarialBR: 'R$ 7.000 – R$ 28.000',
      salarioBR: {
        junior: 'R$ 7.000 – R$ 11.000',
        pleno: 'R$ 11.000 – R$ 18.000',
        senior: 'R$ 18.000 – R$ 28.000',
        fonte: 'Glassdoor BR, LinkedIn Salary Insights e pesquisa salarial Revelo 2025',
        atualizadoEm: '2025-01',
        observacao:
          'Remuneração variável (comissão ou bônus sobre deals fechados) pode acrescentar 20–50 % ao total. Empresas americanas com escritório no Brasil frequentemente pagam em dólar ou oferecem equity.',
      },
      tempoEstimado: {
        total: '12–24 meses',
        porFase: {
          iniciante: '4–6 meses',
          intermediario: '4–8 meses',
          avancado: '4–10 meses',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=solutions+engineer&location=Brasil',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=solutions%20engineer',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-solutions-engineer',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Emprego/brasil-solutions-engineer-vagas-SRCH_IL.0,6_IN36_KO7,25.htm',
        },
      ],
      faq: [
        {
          pergunta: 'O que faz um Solutions Engineer no dia a dia?',
          resposta:
            'Um SE trabalha lado a lado com o time de vendas para entender os requisitos técnicos do cliente, montar provas de conceito (PoC), conduzir demonstrações do produto e responder perguntas técnicas durante o ciclo de venda. Após a venda, pode apoiar o onboarding inicial até a passagem para Customer Success.',
        },
        {
          pergunta: 'Preciso ter experiência em vendas para ser SE?',
          resposta:
            'Não é obrigatório, mas ajuda muito. O SE parte de uma base técnica sólida e aprende as nuances de vendas consultivas na prática. Cursos como o de SPIN Selling e metodologias como MEDDIC cobrem o que você precisa saber do lado comercial.',
        },
        {
          pergunta: 'Qual a diferença entre Solutions Engineer, Sales Engineer e Pre-Sales?',
          resposta:
            'Os termos são usados de forma intercambiável. "Pre-Sales" enfatiza o papel antes da assinatura do contrato; "Sales Engineer" é mais comum no contexto de hardware ou telecom; "Solutions Engineer" é o título preferido em SaaS e cloud. Na prática, as responsabilidades se sobrepõem bastante.',
        },
        {
          pergunta: 'Qual é o maior diferencial para ser contratado como SE?',
          resposta:
            'Comunicação clara de conceitos técnicos para audiências não-técnicas aliada a domínio real do produto ou plataforma. Portfólios com demos gravadas, projetos de integração ou contribuições técnicas abertas ajudam muito na seleção.',
        },
        {
          pergunta: 'É possível trabalhar remotamente como Solutions Engineer?',
          resposta:
            'Sim. Empresas de software B2B frequentemente contratam SEs remotos no Brasil para atender clientes de toda a América Latina. Inglês fluente abre oportunidades em empresas americanas com equipes distribuídas globalmente.',
        },
        {
          pergunta: 'Quanto um SE júnior ganha no Brasil em 2025?',
          resposta:
            'Entre R$ 7.000 e R$ 11.000 mensais de salário fixo. Com variável (bônus/comissão), o pacote total pode chegar a R$ 14.000–R$ 16.000 em empresas de médio e grande porte.',
        },
        {
          pergunta: 'Quais setores mais contratam Solutions Engineers no Brasil?',
          resposta:
            'Fintechs, empresas de cibersegurança, plataformas de dados e analytics, provedores de cloud (AWS, GCP, Azure), SaaS de RH/ERP e startups de IA são os maiores empregadores de SEs no Brasil em 2025.',
        },
        {
          pergunta: 'Solutions Engineer é um bom trampolim para outras carreiras?',
          resposta:
            'Sim. A experiência de SE abre portas para Product Manager (você entende cliente e produto), Customer Success Manager, Head of Sales Engineering ou até cofundador de startup — por conta do contato direto com dores de mercado.',
        },
      ],
      roadmap: [
        // ── FUNDAMENTOS ──────────────────────────────────────────────────
        {
          id: 'se-base-tecnica',
          titulo: 'Base técnica e fundamentos de produto',
          descricao:
            'Entendimento profundo de APIs REST/GraphQL, autenticação (OAuth 2.0, API keys), SDKs, webhooks e arquitetura de sistemas SaaS. Capacidade de ler e executar código em pelo menos uma linguagem (Python, JavaScript ou similar).',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'APIs REST — documentação interativa Postman (gratuito)',
              url: 'https://learning.postman.com/docs/getting-started/introduction/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'CS50P — Python for Everybody (Harvard, gratuito)',
              url: 'https://cs50.harvard.edu/python/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Stripe Engineering Blog — casos reais de integração',
              url: 'https://stripe.com/blog/engineering',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Auth0 — introdução a OAuth 2.0 e identidade (gratuito)',
              url: 'https://auth0.com/docs/get-started',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Postman API Fundamentals Student Expert (gratuito)',
              url: 'https://academy.postman.com/postman-api-fundamentals-student-expert-certification-1',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Arquitetura de SaaS — a16z Guide (artigo gratuito)',
              url: 'https://a16z.com/saas-metrics-2-0-defining-measuring-your-business/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-comunicacao-tecnica',
          titulo: 'Comunicação técnica e storytelling',
          descricao:
            'Como adaptar linguagem técnica para executivos, devs e usuários de negócio. Estrutura de apresentações, narrativa de produto e gestão de objeções técnicas.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Apresentações técnicas — Google Tech Writing One (gratuito)',
              url: 'https://developers.google.com/tech-writing/one',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Storytelling com dados — livro Cole Nussbaumer',
              url: 'https://www.amazon.com.br/Storytelling-com-dados-Cole-Nussbaumer/dp/8550804681',
              tipo: 'livro',
              gratuito: false,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Talk Like TED — livro Carmine Gallo',
              url: 'https://www.amazon.com.br/dp/0312914998',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'SE Collective — recursos e comunidade (gratuito)',
              url: 'https://www.sec.club/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Comunicação executiva para técnicos — YouTube PT-BR',
              url: 'https://www.youtube.com/@TI_Exame',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'se-ciclo-vendas',
          titulo: 'Ciclo de vendas B2B e qualificação',
          descricao:
            'Etapas do funil B2B (discovery, demo, PoC, proposta, fechamento), metodologias de qualificação (MEDDIC, BANT), personas de compra e tomadores de decisão.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'MEDDIC Academy — guia gratuito de qualificação',
              url: 'https://meddicacademy.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'HubSpot Sales Training — Inbound Sales (gratuito)',
              url: 'https://academy.hubspot.com/courses/inbound-sales',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SPIN Selling — Neil Rackham (livro de referência)',
              url: 'https://www.amazon.com.br/SPIN-Selling-Neil-Rackham/dp/0070511136',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Challenger Sale — Dixon & Adamson (livro)',
              url: 'https://www.amazon.com.br/Challenger-Sale-Control-Customer-Conversation/dp/1591844355',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Vendas B2B tech — Canal Meetime YouTube PT-BR',
              url: 'https://www.youtube.com/@meetime',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Gong Revenue Intelligence — blog gratuito com dados de vendas',
              url: 'https://www.gong.io/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-descoberta',
          titulo: 'Discovery e mapeamento de requisitos',
          descricao:
            'Conduzir calls de discovery para mapear stack do cliente, dores, critérios de sucesso e obstáculos técnicos. Técnicas de perguntas abertas e escuta ativa.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Winning with MEDDICC — livro Andy Whyte (referência)',
              url: 'https://www.amazon.com.br/Winning-MEDDICC-Pete-Crosby/dp/1544515731',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Sales Hacker — artigos de discovery gratuitos',
              url: 'https://www.saleshacker.com/tag/discovery/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Miro — template de discovery call gratuito',
              url: 'https://miro.com/templates/discovery-call/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Discovery em SaaS — podcast Cortex Vendas (PT-BR)',
              url: 'https://open.spotify.com/show/6BfRUCFXpfNwnBdJ5mlCYn',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'se-demos',
          titulo: 'Demonstrações de produto e storytelling técnico',
          descricao:
            'Estrutura de demo (situação → problema → impacto → solução), ambiente de demo isolado, personalização por persona e tratamento de objeções ao vivo.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Great Demo! — livro Peter Cohan (referência em SaaS demos)',
              url: 'https://www.amazon.com.br/Great-Demo-Compelling-Demonstrations-Software/dp/1479759031',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Consensus — blog gratuito sobre demo best practices',
              url: 'https://goconsensus.com/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Loom — gravação de demos assíncronas (plano gratuito)',
              url: 'https://www.loom.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Walnut — ambiente de demo interativo (trial gratuito)',
              url: 'https://www.walnut.io/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Demo Engineering — podcast SE Community Podcast',
              url: 'https://www.youtube.com/@SolutionsEngineeringPodcast',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-poc',
          titulo: 'Provas de conceito (PoC) e pilotos técnicos',
          descricao:
            'Planejamento, critérios de sucesso, execução e avaliação de PoCs. Como evitar PoCs sem fim e garantir alinhamento com o champion técnico.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'PoC Planning Template — Notion gratuito',
              url: 'https://www.notion.com/templates/poc-plan',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Definindo critérios de sucesso para PoC — artigo Gartner',
              url: 'https://www.gartner.com/en/sales/topics/proof-of-concept',
              tipo: 'artigo',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'GitHub — exemplos de projetos de integração open-source',
              url: 'https://github.com/topics/integration',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Docker para ambientes de demo isolados — documentação',
              url: 'https://docs.docker.com/get-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        // ── FERRAMENTAS ──────────────────────────────────────────────────
        {
          id: 'se-crm-tools',
          titulo: 'CRM e ferramentas de sales tech',
          descricao:
            'Salesforce, HubSpot CRM, Salesloft ou Outreach — registro de atividades, gestão de pipeline e relatórios. Integração com ferramentas de demo e analytics.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Salesforce Trailhead — trilha Sales Cloud gratuita',
              url: 'https://trailhead.salesforce.com/content/learn/modules/sales-cloud-basics',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'HubSpot CRM — Academia gratuita completa',
              url: 'https://academy.hubspot.com/courses/hubspot-crm-overview',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'CRM para times técnicos — blog Outreach',
              url: 'https://www.outreach.io/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Gong — introdução a Revenue Intelligence (gratuito)',
              url: 'https://www.gong.io/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Modelos de CRM para SEs — Notion Templates',
              url: 'https://www.notion.com/templates/sales',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-integracao-api',
          titulo: 'Integrações, APIs e scripting',
          descricao:
            'Construção de integrações rápidas via REST, GraphQL, webhooks e iPaaS (Zapier, Make, n8n). Scripts em Python ou Node.js para automações de demo.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'n8n — automações open-source (gratuito self-hosted)',
              url: 'https://docs.n8n.io/getting-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Zapier University — cursos gratuitos de automação',
              url: 'https://zapier.com/resources/guides',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Postman — Collections e ambientes de teste (gratuito)',
              url: 'https://learning.postman.com/docs/collections/using-collections/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Python para automações — Automate the Boring Stuff (gratuito)',
              url: 'https://automatetheboringstuff.com/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Make (Integromat) — documentação e tutoriais',
              url: 'https://www.make.com/en/help/tutorials',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Integrações com IA — n8n + LLM (YouTube PT-BR)',
              url: 'https://www.youtube.com/@n8n-io',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-cloud-plataformas',
          titulo: 'Cloud e plataformas SaaS relevantes',
          descricao:
            'Fundamentos de AWS, Azure ou GCP; Kubernetes básico; bancos de dados relacionais e NoSQL. Capacidade de configurar ambientes de demo em cloud em minutos.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'AWS Cloud Practitioner Essentials — gratuito (SkillBuilder)',
              url: 'https://explore.skillbuilder.aws/learn/course/134/aws-cloud-practitioner-essentials',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Google Cloud Skills Boost — trilha gratuita de fundamentos',
              url: 'https://www.cloudskillsboost.google/paths/9',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Microsoft Azure Fundamentals AZ-900 — Microsoft Learn',
              url: 'https://learn.microsoft.com/pt-br/training/paths/azure-fundamentals-describe-cloud-concepts/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Docker Getting Started — documentação oficial',
              url: 'https://docs.docker.com/get-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-apresentacoes',
          titulo: 'Ferramentas de apresentação e enablement',
          descricao:
            'Criação de decks impactantes (pitch técnico, RFI/RFP), materiais de enablement e batalha cards para objeções comuns.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Pitch.com — ferramenta de apresentação colaborativa (freemium)',
              url: 'https://pitch.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Canva para apresentações técnicas — templates gratuitos',
              url: 'https://www.canva.com/presentations/templates/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Highspot — guia de Sales Enablement (gratuito)',
              url: 'https://www.highspot.com/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Seismic — templates de battle cards e enablement',
              url: 'https://seismic.com/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Apresentações de produto SaaS — YouTube PT-BR',
              url: 'https://www.youtube.com/@RockContentBrasil',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'se-proposta-tecnica',
          titulo: 'Proposta técnica e resposta a RFP/RFI',
          descricao:
            'Documentação de arquitetura de solução, templates de Statement of Work (SoW), diagramas de integração e cálculo de ROI/TCO para o cliente.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Lucidchart — diagramas de arquitetura (plano gratuito)',
              url: 'https://www.lucidchart.com/pages/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Excalidraw — diagramas colaborativos open-source gratuito',
              url: 'https://excalidraw.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ROI Calculator template para SEs — SE Collective',
              url: 'https://www.sec.club/resources',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'RFPIO — guia de resposta a RFP (gratuito)',
              url: 'https://www.responsive.io/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        // ── ESPECIALIZAÇÃO ───────────────────────────────────────────────
        {
          id: 'se-segmento',
          titulo: 'Especialização por segmento ou produto',
          descricao:
            'Aprofundamento em um vertical (fintech, saúde, varejo, manufatura) ou linha de produto (segurança, dados, IA generativa). Conhecimento de regulatórios relevantes (LGPD, PCI-DSS, HIPAA).',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'LGPD — guia completo ANPD PT-BR (gratuito)',
              url: 'https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/guia-orientativo-para-definicoes-dos-agentes-de-tratamento-de-dados-pessoais.pdf',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Fintech Brazil — relatórios de mercado gratuitos',
              url: 'https://fintechbrazil.com.br/relatorios/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Gartner Magic Quadrant — versões gratuitas disponibilizadas por vendors',
              url: 'https://www.gartner.com/en/research/magic-quadrant',
              tipo: 'artigo',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'AI for SE — como vender soluções de IA generativa',
              url: 'https://www.deeplearning.ai/short-courses/ai-for-everyone/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'PCI-DSS Overview — documentação oficial gratuita',
              url: 'https://www.pcisecuritystandards.org/document_library/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-lideranca',
          titulo: 'Liderança de equipe de SE e gestão de território',
          descricao:
            'Gestão de pipeline conjunto com AEs, coaching de SEs juniores, forecast técnico, definição de estratégia de PoC e participação em QBRs.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Gainsight — Customer Success University (gratuito)',
              url: 'https://university.gainsight.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'The Manager\'s Path — livro Camille Fournier',
              url: 'https://www.amazon.com.br/Managers-Path-Leaders-Navigating-Growth/dp/1491973897',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Forecast e pipeline review — Clari Blog (gratuito)',
              url: 'https://www.clari.com/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SE Leadership Podcast — YouTube',
              url: 'https://www.youtube.com/@SolutionsEngineeringPodcast',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-pos-venda',
          titulo: 'Pós-venda, onboarding técnico e expansão',
          descricao:
            'Handoff estruturado para Customer Success, suporte ao onboarding técnico, identificação de oportunidades de upsell/cross-sell e participação em QBRs do cliente.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Customer Success — livro Nick Mehta (referência de mercado)',
              url: 'https://www.amazon.com.br/Customer-Success-Innovative-Companies-Reducing/dp/1119167965',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'SuccessHACKER — recursos gratuitos de CS e onboarding',
              url: 'https://successhacker.co/resources/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Totango — guias de onboarding técnico (gratuito)',
              url: 'https://www.totango.com/blog/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Upsell e expansão — Intercom Academy (gratuito)',
              url: 'https://www.intercom.com/blog/sales/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'se-freelance-consultoria',
          titulo: 'Atuação como consultor independente ou freelancer',
          descricao:
            'Estruturação de proposta de consultoria técnica, precificação de projetos, contratos e construção de reputação no mercado como SE independente.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Toptal — como se posicionar como consultor técnico',
              url: 'https://www.toptal.com/insights',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Consultoria de TI — Canal Renato Asse (YouTube PT-BR)',
              url: 'https://www.youtube.com/@renatoasse',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Modelo de proposta comercial técnica — Notion Template',
              url: 'https://www.notion.com/templates/consulting-proposal',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LinkedIn para consultores B2B — guia gratuito',
              url: 'https://business.linkedin.com/sales-solutions/resources',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Salesforce Certified Sales Cloud Consultant',
          provedor: 'Salesforce',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://trailhead.salesforce.com/credentials/salescloudconsultant',
          etapa: 'ferramentas',
          observacao:
            'Muito valorizada em empresas que usam Salesforce como CRM principal. Requer experiência prática na plataforma.',
        },
        {
          nome: 'HubSpot Sales Software Certification',
          provedor: 'HubSpot Academy',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://academy.hubspot.com/courses/sales-software',
          etapa: 'ferramentas',
          observacao: 'Gratuita, reconhecida em startups e scale-ups. Boa para quem está começando.',
        },
        {
          nome: 'AWS Certified Cloud Practitioner',
          provedor: 'Amazon Web Services',
          nivel: 'iniciante',
          formato: 'prova',
          custoUSD: 100,
          url: 'https://aws.amazon.com/pt/certification/certified-cloud-practitioner/',
          etapa: 'ferramentas',
          observacao: 'Valida conhecimento de cloud que SEs de produtos AWS/SaaS-cloud precisam dominar.',
        },
        {
          nome: 'Postman API Fundamentals Student Expert',
          provedor: 'Postman',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://academy.postman.com/postman-api-fundamentals-student-expert-certification-1',
          etapa: 'fundamentos',
          observacao: 'Gratuita, demonstra domínio de APIs REST — habilidade central para SEs de plataformas tech.',
        },
      ],
    },

    // --- prompt-engineer ---
    {
      slug: 'prompt-engineer',
      nome: 'Prompt Engineer',
      resumo:
        'Especializa-se em projetar, otimizar e avaliar prompts para modelos de linguagem em produtos de IA — combinando linguística, lógica e conhecimento de LLMs para extrair o máximo dos modelos.',
      demanda: 'media',
      faixaSalarialBR: 'R$ 5.000 – R$ 22.000',
      salarioBR: {
        junior: 'R$ 5.000 – R$ 8.500',
        pleno: 'R$ 8.500 – R$ 14.000',
        senior: 'R$ 14.000 – R$ 22.000',
        fonte: 'Glassdoor BR, LinkedIn Salary Insights e levantamento TI Inside 2025',
        atualizadoEm: '2025-01',
        observacao:
          'Cargo em plena consolidação no Brasil. Empresas americanas que contratam remotamente podem pagar em USD (USD 70k–USD 140k/ano para sênior). Profissionais que acumulam ML Engineering ou Product Management têm faixas superiores.',
      },
      tempoEstimado: {
        total: '8–18 meses',
        porFase: {
          iniciante: '3–5 meses',
          intermediario: '3–6 meses',
          avancado: '2–7 meses',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=prompt+engineer&location=Brasil',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=prompt%20engineer',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-prompt-engineer',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Emprego/brasil-prompt-engineer-vagas-SRCH_IL.0,6_IN36_KO7,22.htm',
        },
      ],
      faq: [
        {
          pergunta: 'Prompt Engineering é uma carreira de longo prazo ou vai sumir?',
          resposta:
            'O campo está evoluindo — modelos cada vez melhores reduzem a necessidade de "mágica" em prompts simples, mas aumentam a demanda por engenheiros capazes de construir sistemas de IA complexos (RAG, agentes, evals). Quem entende os fundamentos de LLMs e sistemas de avaliação tende a migrar naturalmente para ML Engineering ou AI Product Management, carreiras com ótima perspectiva.',
        },
        {
          pergunta: 'Preciso saber programar para ser Prompt Engineer?',
          resposta:
            'Programação básica em Python é altamente recomendada e cada vez mais exigida. Mesmo funções não-técnicas de PE (copywriting de IA, curadoria de datasets) se beneficiam de saber chamar APIs, escrever scripts de avaliação e usar ferramentas como LangChain ou LlamaIndex.',
        },
        {
          pergunta: 'Qual é a diferença entre Prompt Engineer e ML Engineer?',
          resposta:
            'ML Engineers constroem e treinam modelos; Prompt Engineers trabalham no nível da interface com modelos prontos (design de prompts, sistemas de recuperação, evals). Na prática, funções sênior de PE frequentemente se sobrepõem com AI Engineering e requerem Python avançado, RAG e fine-tuning.',
        },
        {
          pergunta: 'Quais modelos de LLM devo aprender primeiro?',
          resposta:
            'Comece com a API da OpenAI (GPT-4o) e da Anthropic (Claude) — as mais usadas em produtos comerciais no Brasil. Complemente com modelos open-source via Ollama (Llama, Mistral) para entender inferência local e redução de custos.',
        },
        {
          pergunta: 'Como montar um portfólio de Prompt Engineer?',
          resposta:
            'Publique projetos no GitHub com: (1) um chatbot com RAG sobre base de dados customizada; (2) um pipeline de avaliação de outputs de LLM com métricas; (3) um agente autônomo para uma tarefa específica; (4) um estudo comparativo de técnicas (zero-shot vs. few-shot vs. CoT). Escreva posts técnicos explicando cada projeto.',
        },
        {
          pergunta: 'Qual a diferença entre few-shot e zero-shot prompting?',
          resposta:
            'Zero-shot é quando você instrui o modelo sem fornecer exemplos — confia no conhecimento pré-treinado. Few-shot inclui exemplos de entrada/saída no prompt para demonstrar o padrão esperado. Chain-of-thought é uma variação que pede raciocínio passo a passo e melhora muito tarefas de lógica e matemática.',
        },
        {
          pergunta: 'Quanto ganha um Prompt Engineer sênior no Brasil em 2025?',
          resposta:
            'Entre R$ 14.000 e R$ 22.000 mensais em empresas brasileiras de tecnologia. Posições remotas em empresas americanas podem pagar USD 80k–USD 130k/ano (equivalente a R$ 40k–R$ 65k/mês na cotação atual). Funções de "AI Engineer" que incluem PE tendem a ter faixas mais altas.',
        },
        {
          pergunta: 'Quais setores mais contratam Prompt Engineers no Brasil?',
          resposta:
            'Fintechs e bancos digitais (chatbots financeiros, análise de documentos), healthtechs (resumo de prontuários), legaltech (análise de contratos), e-commerce (geração de descrições), edtechs (tutores de IA) e startups de IA generativa são os maiores empregadores no Brasil em 2025.',
        },
      ],
      roadmap: [
        // ── FUNDAMENTOS ──────────────────────────────────────────────────
        {
          id: 'pe-llm-fundamentos',
          titulo: 'Como funcionam os LLMs',
          descricao:
            'Arquitetura transformer, tokenização, embeddings, janela de contexto, temperatura, top-p, top-k. Diferenças entre modelos (GPT-4o, Claude 3.5 Sonnet, Gemini 1.5, Llama 3). Conceito de pré-treinamento, RLHF e instruction tuning.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Prompt Engineering Guide — documentação gratuita em PT-BR',
              url: 'https://www.promptingguide.ai/pt',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: '3Blue1Brown — Transformers explicados visualmente (YouTube)',
              url: 'https://www.youtube.com/@3blue1brown',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Anthropic — documentação de prompting e modelos PT-BR',
              url: 'https://docs.anthropic.com/pt-BR/docs/build-with-claude/prompt-engineering/overview',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'ChatGPT Prompt Engineering for Developers — DeepLearning.AI (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Attention Is All You Need — paper original transformers (gratuito)',
              url: 'https://arxiv.org/abs/1706.03762',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Inteligência Artificial na Prática — canal PT-BR (YouTube)',
              url: 'https://www.youtube.com/@IAnapr%C3%A1tica',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'pe-python-api',
          titulo: 'Python e APIs de LLM',
          descricao:
            'Python básico/intermediário, chamadas à API da OpenAI e Anthropic, gestão de variáveis de ambiente, streaming de respostas, contagem de tokens e custo de inferência.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'OpenAI API — documentação oficial (gratuito)',
              url: 'https://platform.openai.com/docs/introduction',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Anthropic SDK Python — documentação oficial',
              url: 'https://github.com/anthropics/anthropic-sdk-python',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Python para IA — curso gratuito Kaggle',
              url: 'https://www.kaggle.com/learn/python',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Automate the Boring Stuff with Python — livro gratuito online',
              url: 'https://automatetheboringstuff.com/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Python para Iniciantes — Curso em Vídeo (YouTube PT-BR)',
              url: 'https://www.youtube.com/@CursoemVideo',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'OpenAI Cookbook — exemplos práticos gratuitos',
              url: 'https://cookbook.openai.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'pe-tecnicas-basicas',
          titulo: 'Técnicas de prompting essenciais',
          descricao:
            'Zero-shot, few-shot, chain-of-thought (CoT), self-consistency, role prompting, system prompts vs. user prompts, delimitadores e formatação de saídas (JSON, Markdown, XML).',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Anthropic Prompt Library — exemplos reais PT-BR',
              url: 'https://docs.anthropic.com/pt-BR/prompt-library/library',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Chain-of-Thought Prompting — paper Google Brain (gratuito)',
              url: 'https://arxiv.org/abs/2201.11903',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Prompting Guide — técnicas avançadas (gratuito)',
              url: 'https://www.promptingguide.ai/techniques',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LearnPrompting.org — curso interativo gratuito',
              url: 'https://learnprompting.org/pt/docs/intro',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'OpenAI Prompt Engineering — guia oficial (gratuito)',
              url: 'https://platform.openai.com/docs/guides/prompt-engineering',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Engenharia de Prompt — blog Medium PT-BR',
              url: 'https://medium.com/blog-do-zouza/engenharia-de-prompt-tecnicas-fundamentais-7ac7b98b56c7',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'pe-seguranca-etica',
          titulo: 'Segurança, ética e limitações de LLMs',
          descricao:
            'Hallucinations, bias, prompt injection, jailbreaks, toxicidade, privacidade de dados e conformidade com LGPD. Uso responsável de IA em contextos empresariais.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'AI Safety Fundamentals — curso gratuito BlueDot Impact',
              url: 'https://aisafetyfundamentals.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'OWASP Top 10 para LLMs — documentação gratuita',
              url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LGPD e IA — guia ANPD PT-BR',
              url: 'https://www.gov.br/anpd/pt-br/assuntos/noticias/publicacoes-1/guia-orientativo-ia.pdf',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Responsible AI — Microsoft Learn PT-BR',
              url: 'https://learn.microsoft.com/pt-br/azure/machine-learning/concept-responsible-ml',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Anthropic — princípios de IA responsável (Constitution AI)',
              url: 'https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'pe-avaliacao-outputs',
          titulo: 'Avaliação e métricas de outputs',
          descricao:
            'Evals quantitativos (BLEU, ROUGE, BERTScore) e qualitativos (LLM-as-judge, rubrica humana). Frameworks de avaliação (OpenAI Evals, DeepEval, Promptfoo). A/B testing de prompts.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'DeepEval — framework open-source de avaliação de LLMs',
              url: 'https://docs.confident-ai.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LLM Evaluation — guia Weights & Biases (gratuito)',
              url: 'https://wandb.ai/site/articles/llm-evaluation-guide',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'OpenAI Evals — framework open-source gratuito',
              url: 'https://github.com/openai/evals',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Promptfoo — ferramenta de teste de prompts open-source',
              url: 'https://www.promptfoo.dev/docs/intro/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Evaluating and Debugging Generative AI — DeepLearning.AI (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/evaluating-debugging-generative-ai/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'pe-contexto-memoria',
          titulo: 'Gestão de contexto e memória',
          descricao:
            'Janelas de contexto longas, compressão de contexto, sumarização de histórico, memória de curto e longo prazo em conversas, e estratégias de chunking para documentos longos.',
          etapa: 'fundamentos',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Anthropic — Context Window e caching PT-BR',
              url: 'https://docs.anthropic.com/pt-BR/docs/build-with-claude/caching/prompt-caching',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'LangChain Memory — documentação oficial',
              url: 'https://python.langchain.com/docs/concepts/memory/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lost in the Middle — paper sobre atenção em contextos longos',
              url: 'https://arxiv.org/abs/2307.03172',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Chunking para RAG — guia Pinecone (gratuito)',
              url: 'https://www.pinecone.io/learn/chunking-strategies/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        // ── FERRAMENTAS ──────────────────────────────────────────────────
        {
          id: 'pe-rag',
          titulo: 'RAG — Retrieval-Augmented Generation',
          descricao:
            'Embeddings, vector databases (Pinecone, Weaviate, Qdrant, pgvector), indexação de documentos, similaridade semântica, reranking e avaliação de pipelines RAG.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Building and Evaluating Advanced RAG — DeepLearning.AI (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/building-and-evaluating-advanced-rag/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Pinecone — guia de embeddings e RAG (gratuito)',
              url: 'https://www.pinecone.io/learn/retrieval-augmented-generation/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LlamaIndex — documentação oficial gratuita',
              url: 'https://docs.llamaindex.ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'pgvector — extensão PostgreSQL para embeddings (gratuita)',
              url: 'https://github.com/pgvector/pgvector',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'RAG do zero em Python — YouTube PT-BR',
              url: 'https://www.youtube.com/results?search_query=RAG+python+portugues',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Qdrant — documentação e tutoriais gratuitos',
              url: 'https://qdrant.tech/documentation/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'pe-langchain-frameworks',
          titulo: 'LangChain, LlamaIndex e orquestração de LLMs',
          descricao:
            'Chains, agents, tools, callbacks e memory no LangChain. Pipelines de dados com LlamaIndex. Comparação e quando usar cada framework.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'LangChain — documentação oficial Python',
              url: 'https://python.langchain.com/docs/introduction/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LangChain for LLM Application Development — DeepLearning.AI (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LangGraph — documentação de agentes multi-step',
              url: 'https://langchain-ai.github.io/langgraph/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LlamaIndex — curso gratuito DeepLearning.AI',
              url: 'https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'IA com LangChain em PT-BR — Playlist YouTube',
              url: 'https://www.youtube.com/results?search_query=langchain+python+portugues',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'pe-agentes',
          titulo: 'Agentes de IA e function calling',
          descricao:
            'ReAct, Reflexion, tool use (function calling), multi-agent frameworks (AutoGen, CrewAI, LangGraph). Planejamento, ciclos de feedback e limites de agentes autônomos.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'AI Agents in LangGraph — DeepLearning.AI (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Anthropic — Tool Use (Function Calling) PT-BR',
              url: 'https://docs.anthropic.com/pt-BR/docs/build-with-claude/tool-use',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'CrewAI — documentação de agentes colaborativos',
              url: 'https://docs.crewai.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'AutoGen — Microsoft framework multi-agent (gratuito)',
              url: 'https://microsoft.github.io/autogen/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ReAct: Synergizing Reasoning and Acting — paper gratuito',
              url: 'https://arxiv.org/abs/2210.03629',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Agentes de IA do zero — YouTube PT-BR',
              url: 'https://www.youtube.com/results?search_query=agentes+ia+python+portugues',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'pe-observabilidade',
          titulo: 'Observabilidade e monitoramento de LLMs em produção',
          descricao:
            'Logging de chamadas a LLMs, rastreamento de custos, latência, taxa de erro e detecção de degradação de qualidade. Ferramentas: LangSmith, Langfuse, Helicone.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'LangSmith — documentação de observabilidade LangChain',
              url: 'https://docs.smith.langchain.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Langfuse — plataforma open-source de observabilidade de LLMs',
              url: 'https://langfuse.com/docs',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Helicone — monitoramento de custos e performance (freemium)',
              url: 'https://www.helicone.ai/docs',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LLM em produção — curso Weights & Biases (gratuito)',
              url: 'https://www.wandb.courses/courses/steering-language-models',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'pe-ferramentas-no-code',
          titulo: 'Ferramentas no-code e low-code de IA',
          descricao:
            'Flowise, n8n AI, Dify, Botpress e Voiceflow para criação rápida de pipelines e chatbots baseados em LLMs sem programação extensiva.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Flowise — documentação open-source (gratuito)',
              url: 'https://docs.flowiseai.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Dify — plataforma LLM open-source (documentação gratuita)',
              url: 'https://docs.dify.ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'n8n + IA — automações com LLMs (gratuito self-hosted)',
              url: 'https://docs.n8n.io/advanced-ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Construindo chatbots com Flowise — YouTube PT-BR',
              url: 'https://www.youtube.com/results?search_query=flowise+chatbot+portugues',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        // ── ESPECIALIZAÇÃO ───────────────────────────────────────────────
        {
          id: 'pe-fine-tuning',
          titulo: 'Fine-tuning e adaptação de modelos',
          descricao:
            'Quando usar fine-tuning vs. prompting, preparação de dataset (JSONL), LoRA/QLoRA, fine-tuning via OpenAI e Anthropic APIs, avaliação pós-treinamento e custo-benefício.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Fine-tuning de LLMs — DeepLearning.AI curso gratuito',
              url: 'https://www.deeplearning.ai/short-courses/finetuning-large-language-models/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'OpenAI — guia de fine-tuning (gratuito)',
              url: 'https://platform.openai.com/docs/guides/fine-tuning',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'QLoRA — paper de fine-tuning eficiente (gratuito)',
              url: 'https://arxiv.org/abs/2305.14314',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hugging Face — PEFT e LoRA (documentação gratuita)',
              url: 'https://huggingface.co/docs/peft/conceptual_guides/lora',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Fine-tuning com dados brasileiros — tutorial GitHub',
              url: 'https://github.com/topics/fine-tuning-llm',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Unsloth — fine-tuning rápido e gratuito (open-source)',
              url: 'https://github.com/unslothai/unsloth',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'pe-guardails-seguranca',
          titulo: 'Guardrails, safety e sistemas de moderação',
          descricao:
            'Implementação de guardrails para controle de outputs (NeMo Guardrails, Guardrails.ai), detecção de toxicidade, PII redaction, classificadores de conteúdo e políticas de uso aceitável.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Guardrails AI — documentação open-source',
              url: 'https://docs.guardrailsai.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'NVIDIA NeMo Guardrails — documentação gratuita',
              url: 'https://docs.nvidia.com/nemo/guardrails/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Building Safe Systems with AI — DeepLearning.AI (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/red-teaming-llm-applications/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Microsoft Presidio — PII detection open-source',
              url: 'https://microsoft.github.io/presidio/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'pe-sistemas-producao',
          titulo: 'Sistemas de IA generativa em produção',
          descricao:
            'Arquitetura de pipelines de produção: caching semântico, roteamento de modelos (pequeno vs. grande), fallbacks, gestão de custos, latência e SLAs. MLOps para LLMs.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Building Systems with the ChatGPT API — DeepLearning.AI (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/building-systems-with-chatgpt/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LLMOps — curso Weights & Biases (gratuito)',
              url: 'https://www.wandb.courses/courses/llmops-building-with-llms',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Semantic Caching — guia Redis (gratuito)',
              url: 'https://redis.io/docs/latest/develop/get-started/semantic-search/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LiteLLM — roteamento de modelos open-source',
              url: 'https://docs.litellm.ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'IA em produção no Brasil — blog iFood Tech',
              url: 'https://medium.com/ifood-tech',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'pe-multimodal',
          titulo: 'Prompting multimodal e IA generativa de imagem/áudio',
          descricao:
            'Prompts para modelos de visão (GPT-4o Vision, Claude 3.5 Sonnet), geração de imagens (DALL-E 3, Stable Diffusion, Midjourney), Whisper para áudio e integração multimodal em pipelines.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Preprocessing Unstructured Data for LLM Applications — DeepLearning.AI',
              url: 'https://www.deeplearning.ai/short-courses/preprocessing-unstructured-data-for-llm-applications/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Anthropic — Vision capabilities (documentação)',
              url: 'https://docs.anthropic.com/pt-BR/docs/build-with-claude/vision',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Stable Diffusion — guia completo gratuito Stability AI',
              url: 'https://stability.ai/learn',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Whisper — documentação OpenAI (gratuito)',
              url: 'https://platform.openai.com/docs/guides/speech-to-text',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'IA multimodal no Brasil — YouTube canal DataHackers PT-BR',
              url: 'https://www.youtube.com/@DataHackers',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Certified Prompt Engineer (CPE)',
          provedor: 'PromptingGuide.ai / DAIR.AI',
          nivel: 'associate',
          formato: 'curso-certificado',
          custoUSD: 0,
          url: 'https://www.promptingguide.ai/',
          etapa: 'fundamentos',
          observacao:
            'Ainda sem certificação formal amplamente reconhecida nesse guia; conclua todos os módulos e use o portfólio de projetos como evidência de competência.',
        },
        {
          nome: 'DeepLearning.AI — Prompt Engineering Specialization',
          provedor: 'DeepLearning.AI / Coursera',
          nivel: 'associate',
          formato: 'curso-certificado',
          custoUSD: 49,
          url: 'https://www.deeplearning.ai/courses/',
          etapa: 'fundamentos',
          observacao:
            'Série de short courses gratuitos para auditar (certificado pago). Amplamente reconhecida no mercado por vir da Andrew Ng / DeepLearning.AI.',
        },
        {
          nome: 'AWS Certified Machine Learning — Specialty',
          provedor: 'Amazon Web Services',
          nivel: 'profissional',
          formato: 'prova',
          custoUSD: 300,
          url: 'https://aws.amazon.com/pt/certification/certified-machine-learning-specialty/',
          etapa: 'especializacao',
          observacao:
            'Cobre modelos de ML em produção na AWS, incluindo Amazon Bedrock e SageMaker. Valorizada para SEs e Prompt Engineers que trabalham no ecossistema AWS.',
        },
        {
          nome: 'Google Professional Machine Learning Engineer',
          provedor: 'Google Cloud',
          nivel: 'profissional',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://cloud.google.com/learn/certification/machine-learning-engineer',
          etapa: 'especializacao',
          observacao:
            'Relevante para Prompt Engineers que atuam com Vertex AI e Gemini no GCP. Exige experiência sólida com Python e ML em produção.',
        },
      ],
    },

  ],
};
