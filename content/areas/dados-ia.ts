import type { Area } from '@/content/types';

export const dadosIA: Area = {
  slug: 'dados-ia',
  nome: 'Dados & IA',
  descricao:
    'Análise, engenharia e ciência de dados, machine learning e inteligência artificial.',
  icone: 'chart-dots',
  carreiras: [
    // --- analista-dados ---
    {
      slug: 'analista-dados',
      nome: 'Analista de dados',
      resumo:
        'Coleta, limpa e visualiza dados para apoiar decisões de negócio com dashboards e relatórios.',
      demanda: 'alta',
      faixaSalarialBR: 'R$ 3.500 – R$ 14.000',
      salarioBR: {
        junior: 'R$ 3.500–5.500',
        pleno: 'R$ 5.500–9.000',
        senior: 'R$ 9.000–14.000',
        fonte: 'Glassdoor / LinkedIn Salary Insights Brasil 2025',
        atualizadoEm: '2025-06',
        observacao:
          'Salários mais altos em empresas de tecnologia e fintechs. Profissionais com Power BI e SQL avançado costumam ter remuneração acima da média.',
      },
      tempoEstimado: {
        total: '10–16 meses para sair do zero ao nível pleno',
        porFase: {
          iniciante: '3–4 meses para fundamentos (SQL, Excel, estatística básica)',
          intermediario: '4–6 meses dominando Python, pandas e ferramentas de BI',
          avancado: '3–6 meses em storytelling, Cloud e projetos reais no portfólio',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=analista%20de%20dados',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=analista%20de%20dados',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-analista-dados',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/analista-de-dados-vagas-SRCH_KO0,17.htm',
        },
      ],
      faq: [
        {
          pergunta: 'Preciso saber programar para ser analista de dados?',
          resposta:
            'Python é muito valorizado, mas não é obrigatório para uma vaga júnior. SQL e Power BI são os requisitos mais comuns. Com o tempo, aprender pandas e numpy vai ampliar muito suas possibilidades.',
        },
        {
          pergunta: 'Qual a diferença entre analista de dados e cientista de dados?',
          resposta:
            'O analista foca em extrair, limpar e visualizar dados para responder perguntas de negócio. O cientista vai além, construindo modelos preditivos com machine learning. Há sobreposição, mas o cientista exige mais matemática e programação avançada.',
        },
        {
          pergunta: 'Power BI ou Tableau? Qual aprender primeiro?',
          resposta:
            'No mercado brasileiro, Power BI domina em quantidade de vagas e é mais acessível para iniciantes. Tableau tem mais presença em empresas multinacionais e americanas. Aprenda Power BI primeiro e adicione Tableau depois se o seu alvo forem empresas globais.',
        },
        {
          pergunta: 'Quanto tempo leva para conseguir o primeiro emprego como analista de dados?',
          resposta:
            'Com dedicação diária de 2–3 horas, a maioria das pessoas consegue a primeira vaga em 8–12 meses. Ter um portfólio no GitHub com projetos reais (análises de dados públicos brasileiros, por exemplo) acelera muito o processo.',
        },
        {
          pergunta: 'Quais bancos de dados devo aprender?',
          resposta:
            'Comece com PostgreSQL (gratuito, muito usado no mercado) e aprenda as particularidades do BigQuery ou Redshift se quiser trabalhar com cloud. O MySQL também é comum em empresas menores. O mais importante é dominar o SQL em si — a sintaxe muda pouco entre os bancos.',
        },
        {
          pergunta: 'É necessário ter graduação em exatas para virar analista de dados?',
          resposta:
            'Não é obrigatório. Muitas empresas valorizam portfólio e habilidades práticas acima da formação. Cursos de tecnologia, estatística ou administração ajudam, mas existem analistas bem-sucedidos com formação em jornalismo, ciências sociais e outras áreas.',
        },
        {
          pergunta: 'O mercado de analista de dados no Brasil está saturado?',
          resposta:
            'Não. A demanda ainda supera a oferta de profissionais qualificados. O que está mais competitivo é a faixa júnior sem portfólio. Quem tem projetos práticos, SQL sólido e uma ferramenta de BI dominada consegue se destacar.',
        },
        {
          pergunta: 'Quais certificações valem mais para analistas de dados?',
          resposta:
            'O Google Data Analytics Professional Certificate (Coursera) é excelente para iniciantes e reconhecido globalmente. O PL-300 (Power BI) da Microsoft é o mais valorizado para quem foca em BI no Brasil. O DP-900 da Microsoft é uma boa porta de entrada para cloud.',
        },
      ],
      roadmap: [
        {
          id: 'ad-sql',
          titulo: 'SQL e bancos relacionais',
          descricao:
            'Consultas, joins, agregações, subqueries, CTEs e otimização de queries em PostgreSQL ou BigQuery.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'SQL para análise de dados — Mode Analytics',
              url: 'https://mode.com/sql-tutorial/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Introdução ao SQL — Khan Academy (PT-BR)',
              url: 'https://pt.khanacademy.org/computing/computer-programming/sql',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'SQL — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'SQLZoo — prática interativa de SQL',
              url: 'https://sqlzoo.net/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'PostgreSQL Tutorial — site completo',
              url: 'https://www.postgresqltutorial.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LeetCode — SQL Practice (gratuito)',
              url: 'https://leetcode.com/problemset/database/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ad-excel-sheets',
          titulo: 'Excel / Google Sheets avançado',
          descricao:
            'Tabelas dinâmicas, PROCV/ÍNDICE-CORRESP, fórmulas condicionais e Power Query básico.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Excel — Microsoft Learn (PT-BR)',
              url: 'https://support.microsoft.com/pt-br/excel',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google Sheets — Guia de funções',
              url: 'https://support.google.com/docs/table/25273?hl=pt-BR',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Excel e Google Sheets — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'ExcelJet — fórmulas e dicas gratuitas',
              url: 'https://exceljet.net/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — Data Cleaning (gratuito)',
              url: 'https://www.kaggle.com/learn/data-cleaning',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ad-estatistica-basica',
          titulo: 'Estatística básica e pensamento analítico',
          descricao:
            'Média, mediana, desvio padrão, distribuições, correlação e como interpretar métricas de negócio.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Estatística — Khan Academy (PT-BR)',
              url: 'https://pt.khanacademy.org/math/statistics-probability',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'StatQuest with Josh Starmer — Estatística (YouTube)',
              url: 'https://www.youtube.com/@statquest',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Think Stats (livro gratuito online)',
              url: 'https://greenteapress.com/thinkstats2/html/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Escola de Dados — Guias de estatística para dados',
              url: 'https://escoladedados.org/tutoriais/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'ad-python-pandas',
          titulo: 'Python para análise (pandas, numpy)',
          descricao:
            'DataFrames, manipulação e limpeza de dados, merge, groupby, visualização com matplotlib/seaborn.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Pandas — documentação oficial',
              url: 'https://pandas.pydata.org/docs/getting_started/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Python para análise de dados — Escola de Dados',
              url: 'https://escoladedados.org/tutoriais/python-para-analise-de-dados/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Python Data Science Handbook (livro gratuito online)',
              url: 'https://jakevdp.github.io/PythonDataScienceHandbook/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Python para Dados — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Kaggle — Curso de Python gratuito',
              url: 'https://www.kaggle.com/learn/python',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — Curso de Pandas gratuito',
              url: 'https://www.kaggle.com/learn/pandas',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ad-coleta-qualidade',
          titulo: 'Coleta, limpeza e qualidade de dados',
          descricao:
            'Identificação de outliers, dados faltantes, duplicatas, padronização e validação de pipelines de dados.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Kaggle — Data Cleaning (gratuito)',
              url: 'https://www.kaggle.com/learn/data-cleaning',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Great Expectations — documentação oficial',
              url: 'https://docs.greatexpectations.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hashtag Treinamentos — Limpeza de dados com Python (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Tidy Data — Hadley Wickham (artigo clássico)',
              url: 'https://vita.had.co.nz/papers/tidy-data.pdf',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ad-bi',
          titulo: 'Ferramentas de BI e visualização',
          descricao:
            'Power BI (líder no BR), Tableau ou Looker. Modelagem dimensional e criação de dashboards.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Power BI — Microsoft Learn (PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/power-bi/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Tableau Public — tutoriais',
              url: 'https://www.tableau.com/learn/training',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Power BI — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Kaggle — Curso de Data Visualization gratuito',
              url: 'https://www.kaggle.com/learn/data-visualization',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DAX Guide — referência completa de DAX',
              url: 'https://dax.guide/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Looker Studio — tutoriais Google (PT-BR)',
              url: 'https://support.google.com/looker-studio?hl=pt-BR',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'ad-narrativa-dados',
          titulo: 'Storytelling com dados',
          descricao:
            'Como comunicar insights com clareza, escolher o gráfico certo e construir narrativas visuais que influenciam decisões.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Storytelling with Data — blog gratuito',
              url: 'https://www.storytellingwithdata.com/blog',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Fundamentals of Data Visualization — Claus Wilke (livro gratuito)',
              url: 'https://clauswilke.com/dataviz/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Data Storytelling — Escola de Dados (PT-BR)',
              url: 'https://escoladedados.org/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google — Data Visualization Course (Coursera)',
              url: 'https://www.coursera.org/learn/visualize-data',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ad-metricas-negocio',
          titulo: 'Métricas de negócio e KPIs',
          descricao:
            'Entender NPS, CAC, LTV, churn, funil de conversão e como traduzir perguntas de negócio em análises.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Metrics & KPIs — Atlassian (artigo gratuito)',
              url: 'https://www.atlassian.com/data/kpis',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Product Analytics — Amplitude Academy',
              url: 'https://academy.amplitude.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Análise de Cohort e funil — Escola de Dados (PT-BR)',
              url: 'https://escoladedados.org/tutoriais/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Código Fonte TV — Métricas de produto (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'ad-estatistica',
          titulo: 'Estatística aplicada e testes A/B',
          descricao:
            'Distribuições, testes de hipótese, intervalos de confiança, valor-p e como rodar experimentos controlados.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'StatQuest with Josh Starmer — Estatística e ML (YouTube)',
              url: 'https://www.youtube.com/@statquest',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Think Stats (livro gratuito)',
              url: 'https://greenteapress.com/thinkstats2/html/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — Curso de Pandas e Estatística',
              url: 'https://www.kaggle.com/learn/pandas',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Escola de Dados — Guias de estatística',
              url: 'https://escoladedados.org/tutoriais/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Trustworthy Online Controlled Experiments (livro)',
              url: 'https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ad-cloud-dados',
          titulo: 'Dados na cloud (BigQuery, Redshift)',
          descricao:
            'Consultar e analisar dados em cloud data warehouses, entender custos, particionamento e otimização de queries.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'BigQuery — documentação Google Cloud (PT-BR)',
              url: 'https://cloud.google.com/bigquery/docs?hl=pt-br',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Amazon Redshift — documentação AWS (PT-BR)',
              url: 'https://docs.aws.amazon.com/pt_br/redshift/latest/mgmt/welcome.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google Cloud — Skills Boost (sandbox gratuito)',
              url: 'https://www.cloudskillsboost.google/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — BigQuery na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'dbt — documentação oficial (transformações no DW)',
              url: 'https://docs.getdbt.com/docs/introduction',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ad-portfolio',
          titulo: 'Portfólio e projetos práticos',
          descricao:
            'Projetos com dados públicos brasileiros (IBGE, Kaggle, dados.gov.br), publicados no GitHub e Medium/dev.to.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Dados Abertos — Portal dados.gov.br',
              url: 'https://dados.gov.br/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Kaggle Datasets — conjuntos de dados para projetos',
              url: 'https://www.kaggle.com/datasets',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Como montar um portfólio de dados — Escola de Dados',
              url: 'https://escoladedados.org/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'GitHub — guia de início rápido para portfólio',
              url: 'https://docs.github.com/pt/get-started/quickstart',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Google Data Analytics Professional Certificate',
          provedor: 'Google / Coursera',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 49,
          url: 'https://www.coursera.org/professional-certificates/google-data-analytics',
          etapa: 'fundamentos',
          observacao: 'Reconhecido globalmente, ótimo ponto de entrada para a carreira.',
        },
        {
          nome: 'Microsoft Power BI Data Analyst (PL-300)',
          provedor: 'Microsoft',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/power-bi-data-analyst-associate/',
          etapa: 'ferramentas',
          observacao: 'Certificação mais valorizada para analistas de BI no Brasil.',
        },
        {
          nome: 'Azure Data Fundamentals (DP-900)',
          provedor: 'Microsoft',
          nivel: 'iniciante',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/azure-data-fundamentals/',
          etapa: 'fundamentos',
          observacao: 'Boa porta de entrada para o ecossistema de dados Microsoft.',
        },
        {
          nome: 'Google Advanced Data Analytics Professional Certificate',
          provedor: 'Google / Coursera',
          nivel: 'associate',
          formato: 'curso-certificado',
          custoUSD: 49,
          url: 'https://www.coursera.org/professional-certificates/google-advanced-data-analytics',
          etapa: 'especializacao',
          observacao: 'Cobre estatística, Python e machine learning básico.',
        },
      ],
    },

    // --- cientista-dados ---
    {
      slug: 'cientista-dados',
      nome: 'Cientista de dados',
      resumo:
        'Constrói modelos preditivos e extrai insights profundos de grandes volumes de dados com machine learning.',
      demanda: 'alta',
      faixaSalarialBR: 'R$ 6.000 – R$ 22.000',
      salarioBR: {
        junior: 'R$ 6.000–9.000',
        pleno: 'R$ 9.000–15.000',
        senior: 'R$ 15.000–22.000',
        fonte: 'Glassdoor / LinkedIn Salary Insights Brasil 2025',
        atualizadoEm: '2025-06',
        observacao:
          'Fintechs e big techs pagam acima da média. Especialistas em NLP e LLMs são os mais disputados e podem ultrapassar R$ 25.000.',
      },
      tempoEstimado: {
        total: '18–24 meses para dominar a stack completa',
        porFase: {
          iniciante: '4–6 meses para fundamentos (matemática, Python, SQL)',
          intermediario: '6–9 meses em ML clássico, modelagem e experimentos',
          avancado: '6–9 meses em deep learning, MLOps básico e projetos de portfólio',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=cientista%20de%20dados',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=cientista%20de%20dados',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-data-scientist',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/cientista-de-dados-vagas-SRCH_KO0,18.htm',
        },
      ],
      faq: [
        {
          pergunta: 'Preciso de mestrado ou doutorado para ser cientista de dados?',
          resposta:
            'Não é obrigatório. Muitas empresas brasileiras contratam cientistas de dados com graduação e portfólio forte. Pós-graduação é valorizada em pesquisa e grandes empresas de tecnologia, mas o mercado em geral prioriza habilidades práticas e resultados demonstráveis.',
        },
        {
          pergunta: 'Quais linguagens de programação preciso aprender?',
          resposta:
            'Python é praticamente indispensável — é o padrão da indústria para ciência de dados. R é usado em nichos acadêmicos e estatísticos. SQL é essencial para qualquer cientista. Conhecer Scala é um diferencial para quem trabalha com Spark.',
        },
        {
          pergunta: 'Qual a diferença entre cientista de dados e ML engineer?',
          resposta:
            'O cientista foca em experimentação, análise exploratória, seleção de features e treinamento de modelos. O ML engineer foca em colocar esses modelos em produção de forma escalável e confiável. Em empresas menores, uma mesma pessoa faz os dois papéis.',
        },
        {
          pergunta: 'Preciso saber álgebra linear e cálculo para ciência de dados?',
          resposta:
            'Para aplicar modelos de ML clássico (scikit-learn), você consegue começar sem matemática avançada. Para entender deep learning, NLP e criar modelos do zero, álgebra linear e cálculo diferencial são essenciais. Invista nisso progressivamente.',
        },
        {
          pergunta: 'Como monto um portfólio de ciência de dados do zero?',
          resposta:
            'Comece com projetos no Kaggle (competições e notebooks públicos), depois crie análises próprias com dados públicos brasileiros (IBGE, ANS, dados.gov.br). Publique no GitHub com README explicativo e escreva artigos no Medium ou dev.to descrevendo suas abordagens.',
        },
        {
          pergunta: 'O que é overfitting e como evitar?',
          resposta:
            'Overfitting acontece quando o modelo aprende os dados de treino tão bem que não generaliza para dados novos. Combate-se com: divisão treino/validação/teste adequada, regularização (L1/L2), cross-validation, early stopping e aumento do tamanho do dataset.',
        },
        {
          pergunta: 'Quais são as bibliotecas mais importantes para aprender?',
          resposta:
            'Pandas e numpy para manipulação de dados; scikit-learn para ML clássico; matplotlib e seaborn para visualização; PyTorch ou TensorFlow para deep learning; XGBoost e LightGBM para modelos de gradient boosting (muito usados em competições e produção).',
        },
        {
          pergunta: 'Vale a pena participar de competições no Kaggle?',
          resposta:
            'Sim, especialmente no início. Kaggle oferece datasets reais, feedback imediato e exposição a técnicas avançadas através dos notebooks públicos. Você não precisa vencer — o aprendizado e o portfólio construído já valem muito.',
        },
      ],
      roadmap: [
        {
          id: 'cd-python-fundamentos',
          titulo: 'Python e ambiente de dados',
          descricao:
            'Python básico e intermediário, Jupyter Notebooks, ambientes virtuais, pandas, numpy e manipulação de dados.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Python Data Science Handbook (livro gratuito online)',
              url: 'https://jakevdp.github.io/PythonDataScienceHandbook/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — Curso de Python gratuito',
              url: 'https://www.kaggle.com/learn/python',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Python para Dados — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Real Python — tutoriais práticos gratuitos',
              url: 'https://realpython.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DIO — Formação Python Developer (PT-BR)',
              url: 'https://web.dio.me/track/formacao-python-developer',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'cd-fundamentos',
          titulo: 'Matemática e estatística para ML',
          descricao:
            'Álgebra linear, cálculo, probabilidade, estatística inferencial e otimização.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: '3Blue1Brown — Essence of Linear Algebra (YouTube)',
              url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Álgebra linear — Khan Academy (PT-BR)',
              url: 'https://pt.khanacademy.org/math/linear-algebra',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'MIT OpenCourseWare — Linear Algebra (Gilbert Strang)',
              url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'StatQuest with Josh Starmer — Estatística e ML (YouTube)',
              url: 'https://www.youtube.com/@statquest',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Mathematics for Machine Learning — Coursera',
              url: 'https://www.coursera.org/specializations/mathematics-machine-learning',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Probabilidade e estatística — Khan Academy (PT-BR)',
              url: 'https://pt.khanacademy.org/math/statistics-probability',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'cd-sql-dados',
          titulo: 'SQL e exploração de dados',
          descricao:
            'SQL analítico para extração, análise exploratória e joins complexos. Entendimento do ciclo de vida dos dados.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Mode Analytics — SQL Tutorial',
              url: 'https://mode.com/sql-tutorial/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SQL — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'LeetCode — SQL Practice (gratuito)',
              url: 'https://leetcode.com/problemset/database/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — Intro to SQL (gratuito)',
              url: 'https://www.kaggle.com/learn/intro-to-sql',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'cd-eda',
          titulo: 'Análise exploratória de dados (EDA)',
          descricao:
            'Visualização com matplotlib/seaborn/plotly, detecção de padrões, outliers, distribuições e correlações.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Kaggle — Data Visualization (gratuito)',
              url: 'https://www.kaggle.com/learn/data-visualization',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Seaborn — documentação oficial',
              url: 'https://seaborn.pydata.org/tutorial.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Escola de Dados — Análise Exploratória (PT-BR)',
              url: 'https://escoladedados.org/tutoriais/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Plotly — documentação e exemplos gratuitos',
              url: 'https://plotly.com/python/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'cd-feature-engineering',
          titulo: 'Feature engineering e pré-processamento',
          descricao:
            'Encoding categórico, normalização, criação de features, seleção de variáveis e tratamento de dados temporais.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Kaggle — Feature Engineering (gratuito)',
              url: 'https://www.kaggle.com/learn/feature-engineering',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'scikit-learn — Preprocessing guide',
              url: 'https://scikit-learn.org/stable/modules/preprocessing.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hands-On Machine Learning (O\'Reilly) — capítulos gratuitos',
              url: 'https://github.com/ageron/handson-ml3',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — Feature Engineering (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'cd-ml',
          titulo: 'Machine learning clássico',
          descricao:
            'Regressão, classificação, clustering, árvores de decisão, SVM e avaliação de modelos com scikit-learn.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'scikit-learn — documentação oficial',
              url: 'https://scikit-learn.org/stable/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle Learn — Machine Learning (gratuito)',
              url: 'https://www.kaggle.com/learn/machine-learning',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'StatQuest — Machine Learning playlist (YouTube)',
              url: 'https://www.youtube.com/@statquest',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'fast.ai — Practical Machine Learning (gratuito)',
              url: 'https://course.fast.ai/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'ML do Zero — Código Fonte TV (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Machine Learning — Andrew Ng (Coursera)',
              url: 'https://www.coursera.org/specializations/machine-learning-introduction',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'cd-avaliacao-modelos',
          titulo: 'Avaliação e seleção de modelos',
          descricao:
            'Métricas (AUC, F1, RMSE), cross-validation, hiperparâmetros (GridSearch, Optuna), curvas ROC e detecção de overfitting.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'scikit-learn — Model Evaluation guide',
              url: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Optuna — documentação oficial de otimização de hiperparâmetros',
              url: 'https://optuna.readthedocs.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'StatQuest — ROC and AUC (YouTube)',
              url: 'https://www.youtube.com/@statquest',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle Learn — Intermediate Machine Learning',
              url: 'https://www.kaggle.com/learn/intermediate-machine-learning',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'MLflow — rastreamento de experimentos (documentação)',
              url: 'https://mlflow.org/docs/latest/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'cd-gradient-boosting',
          titulo: 'Gradient Boosting (XGBoost, LightGBM)',
          descricao:
            'Os modelos mais usados em competições e produção para dados tabulares. Tuning, interpretação e SHAP values.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'XGBoost — documentação oficial',
              url: 'https://xgboost.readthedocs.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LightGBM — documentação oficial',
              url: 'https://lightgbm.readthedocs.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SHAP — documentação e exemplos',
              url: 'https://shap.readthedocs.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'StatQuest — Gradient Boosting (YouTube)',
              url: 'https://www.youtube.com/@statquest',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — Winning solutions usando XGBoost',
              url: 'https://www.kaggle.com/competitions',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'cd-deep-learning',
          titulo: 'Deep learning',
          descricao:
            'Redes neurais, CNN, RNN, Transformers, PyTorch ou TensorFlow/Keras.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'fast.ai — Practical Deep Learning (gratuito)',
              url: 'https://course.fast.ai/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Deep Learning Book (PT-BR)',
              url: 'https://www.deeplearningbook.com.br/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'PyTorch — tutoriais oficiais',
              url: 'https://pytorch.org/tutorials/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — Deep Learning (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Kaggle Learn — Deep Learning (gratuito)',
              url: 'https://www.kaggle.com/learn/intro-to-deep-learning',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Neural Networks and Deep Learning — Michael Nielsen (livro gratuito)',
              url: 'http://neuralnetworksanddeeplearning.com/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'cd-nlp',
          titulo: 'NLP e modelos de linguagem',
          descricao:
            'Processamento de texto, transformers, embeddings, Hugging Face e aplicações com LLMs.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Hugging Face — curso NLP gratuito',
              url: 'https://huggingface.co/learn/nlp-course',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'spaCy — documentação oficial',
              url: 'https://spacy.io/usage',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — NLP (gratuito)',
              url: 'https://www.kaggle.com/learn/natural-language-processing',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — NLP e Transformers (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'cd-mlops-basico',
          titulo: 'MLOps básico e deploy de modelos',
          descricao:
            'MLflow para rastreamento, criação de APIs com FastAPI, Docker para containerização e deploy básico.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'MLflow — documentação oficial',
              url: 'https://mlflow.org/docs/latest/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Made with ML — guia de MLOps',
              url: 'https://madewithml.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'FastAPI — documentação oficial',
              url: 'https://fastapi.tiangolo.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — Deploy de modelos ML (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Docker — documentação oficial',
              url: 'https://docs.docker.com/get-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'IBM Data Science Professional Certificate',
          provedor: 'IBM / Coursera',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 49,
          url: 'https://www.coursera.org/professional-certificates/ibm-data-science',
          etapa: 'fundamentos',
          observacao: 'Abrangente e reconhecido globalmente, cobre Python, SQL e ML básico.',
        },
        {
          nome: 'AWS Certified Machine Learning – Associate',
          provedor: 'AWS',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 150,
          url: 'https://aws.amazon.com/pt/certification/certified-machine-learning-engineer-associate/',
          etapa: 'especializacao',
          observacao: 'Valida conhecimentos de ML em produção na AWS.',
        },
        {
          nome: 'Google Advanced Data Analytics Professional Certificate',
          provedor: 'Google / Coursera',
          nivel: 'associate',
          formato: 'curso-certificado',
          custoUSD: 49,
          url: 'https://www.coursera.org/professional-certificates/google-advanced-data-analytics',
          etapa: 'ferramentas',
          observacao: 'Cobre estatística, Python, ML e Tableau.',
        },
        {
          nome: 'Databricks Certified Machine Learning Associate',
          provedor: 'Databricks',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://www.databricks.com/learn/certification/machine-learning-associate',
          etapa: 'especializacao',
          observacao: 'Valorizado em empresas que usam a plataforma Databricks.',
        },
      ],
    },

    // --- engenheiro-dados ---
    {
      slug: 'engenheiro-dados',
      nome: 'Engenheiro de dados',
      resumo:
        'Projeta e mantém pipelines, data lakes e data warehouses que alimentam análises e modelos de ML.',
      demanda: 'alta',
      faixaSalarialBR: 'R$ 7.000 – R$ 25.000',
      salarioBR: {
        junior: 'R$ 7.000–10.000',
        pleno: 'R$ 10.000–16.000',
        senior: 'R$ 16.000–25.000',
        fonte: 'Glassdoor / LinkedIn Salary Insights Brasil 2025',
        atualizadoEm: '2025-06',
        observacao:
          'Uma das carreiras de dados com maior crescimento de salário. Especialistas em Spark, Databricks e cloud data warehouse são muito disputados.',
      },
      tempoEstimado: {
        total: '18–24 meses do zero ao nível pleno',
        porFase: {
          iniciante: '4–6 meses para fundamentos (SQL, Python, modelagem de dados)',
          intermediario: '6–9 meses dominando orquestração, Spark e dbt',
          avancado: '6–9 meses em cloud, streaming e arquiteturas avançadas',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=engenheiro%20de%20dados',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=engenheiro%20de%20dados',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-data-engineer',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/engenheiro-de-dados-vagas-SRCH_KO0,19.htm',
        },
      ],
      faq: [
        {
          pergunta: 'Qual a diferença entre engenheiro de dados e analista de dados?',
          resposta:
            'O engenheiro constrói e mantém a infraestrutura que move e armazena dados (pipelines, data lakes, warehouses). O analista usa essa infraestrutura para extrair insights e criar relatórios. O engenheiro é mais focado em código, sistemas distribuídos e confiabilidade.',
        },
        {
          pergunta: 'Preciso saber programar para ser engenheiro de dados?',
          resposta:
            'Sim, programação é central. Python é a linguagem mais usada para pipelines e transformações. SQL avançado é indispensável. Conhecer Scala ajuda para trabalhos com Spark. Engenharia de dados é uma carreira de software especializada em dados.',
        },
        {
          pergunta: 'O que é ETL e ELT? Qual usar?',
          resposta:
            'ETL (Extract, Transform, Load) transforma os dados antes de carregar no destino — era o padrão com data warehouses on-premise. ELT (Extract, Load, Transform) carrega primeiro e transforma no destino, aproveitando o poder computacional de cloud DWs modernos como BigQuery e Snowflake. ELT com dbt é o padrão atual.',
        },
        {
          pergunta: 'Apache Airflow ainda é relevante em 2025?',
          resposta:
            'Sim, Airflow ainda domina o mercado de orquestração. Prefect e Dagster são alternativas mais modernas com APIs mais amigáveis. Para empresas que usam cloud, as plataformas gerenciadas (Cloud Composer, MWAA) facilitam a operação. Aprenda Airflow primeiro, pois é o mais cobrado em vagas.',
        },
        {
          pergunta: 'Qual cloud focar: AWS, GCP ou Azure?',
          resposta:
            'AWS tem a maior fatia de mercado no Brasil. GCP tem o BigQuery, que é muito popular em empresas de dados. Azure domina empresas corporativas (Microsoft). Aprenda os conceitos cloud-agnósticos primeiro e especialização em uma plataforma. AWS ou GCP são as melhores apostas para dados.',
        },
        {
          pergunta: 'O que é dbt e por que todo mundo fala nele?',
          resposta:
            'dbt (data build tool) é uma ferramenta de transformação SQL que aplica práticas de engenharia de software (testes, documentação, versionamento, modularidade) ao desenvolvimento de modelos analíticos. Revolucionou o papel do analytics engineer e hoje é padrão em stacks modernas de dados.',
        },
        {
          pergunta: 'Vale a pena aprender Apache Spark?',
          resposta:
            'Spark é essencial para processamento de grandes volumes de dados (big data). Se você pretende trabalhar com dados em escala ou em empresas que usam Databricks, Spark é indispensável. Para pipelines menores, ferramentas como dbt + DuckDB podem ser suficientes.',
        },
        {
          pergunta: 'O que é arquitetura Lakehouse e por que é importante?',
          resposta:
            'Lakehouse combina a flexibilidade do data lake (armazenar qualquer tipo de dado bruto) com as capacidades analíticas do data warehouse (queries SQL performáticas). Databricks Delta Lake, Apache Iceberg e Apache Hudi são as principais implementações. É a arquitetura dominante para grandes volumes de dados.',
        },
      ],
      roadmap: [
        {
          id: 'ed-fundamentos',
          titulo: 'SQL avançado e modelagem de dados',
          descricao:
            'SQL analítico, modelagem dimensional (Kimball), schemas em estrela e snowflake.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Data Engineering Zoomcamp — DataTalks.Club (gratuito)',
              url: 'https://github.com/DataTalksClub/data-engineering-zoomcamp',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'dbt — documentação oficial',
              url: 'https://docs.getdbt.com/docs/introduction',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'dbt Learn — cursos gratuitos',
              url: 'https://courses.getdbt.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — Engenharia de Dados (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Escola de Dados — tutoriais de engenharia',
              url: 'https://escoladedados.org/tutoriais/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Mode Analytics — SQL Tutorial avançado',
              url: 'https://mode.com/sql-tutorial/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ed-python-engenharia',
          titulo: 'Python para engenharia de dados',
          descricao:
            'Python orientado a dados: leitura de arquivos (CSV, Parquet, JSON), APIs, web scraping, pandas e polars.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Python Data Science Handbook (livro gratuito)',
              url: 'https://jakevdp.github.io/PythonDataScienceHandbook/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Polars — documentação oficial (alternativa moderna ao pandas)',
              url: 'https://docs.pola.rs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hashtag Treinamentos — Python para dados (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Real Python — Data Engineering tutorials',
              url: 'https://realpython.com/tutorials/data-science/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DIO — Formação Python Developer (PT-BR)',
              url: 'https://web.dio.me/track/formacao-python-developer',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'ed-linux-git',
          titulo: 'Linux, Git e boas práticas de engenharia',
          descricao:
            'Linha de comando, shell scripting, controle de versão com Git, revisão de código e desenvolvimento colaborativo.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'The Missing Semester — MIT (Linux e ferramentas)',
              url: 'https://missing.csail.mit.edu/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Pro Git — livro gratuito online (PT-BR)',
              url: 'https://git-scm.com/book/pt-br/v2',
              tipo: 'livro',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Código Fonte TV — Git e GitHub (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Linux Foundation — Introduction to Linux (edX gratuito)',
              url: 'https://www.edx.org/course/introduction-to-linux',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ed-arquiteturas-dados',
          titulo: 'Arquiteturas de dados modernas',
          descricao:
            'Data Lake, Data Warehouse, Lakehouse, Data Mesh, medalhão (Bronze/Silver/Gold) e quando usar cada uma.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Databricks — O que é Lakehouse? (artigo gratuito)',
              url: 'https://www.databricks.com/blog/2020/01/30/what-is-a-data-lakehouse.html',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Data Mesh — Martin Fowler (artigo)',
              url: 'https://martinfowler.com/articles/data-mesh-principles.html',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Fundamentos de Engenharia de Dados — livro O\'Reilly (capítulos gratuitos)',
              url: 'https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — Arquiteturas de dados (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'ed-pipelines',
          titulo: 'Pipelines e orquestração',
          descricao:
            'Apache Airflow, Prefect ou Dagster para orquestrar ETL/ELT. Spark para processamento em escala.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Apache Airflow — documentação oficial',
              url: 'https://airflow.apache.org/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Apache Spark — documentação',
              url: 'https://spark.apache.org/docs/latest/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Prefect — documentação oficial',
              url: 'https://docs.prefect.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — Apache Airflow na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Data Engineering Podcast — episódios gratuitos',
              url: 'https://www.dataengineeringpodcast.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Dagster — documentação oficial',
              url: 'https://docs.dagster.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ed-dbt-transformacoes',
          titulo: 'dbt e analytics engineering',
          descricao:
            'Modelos dbt, testes, documentação, macros Jinja, seeds e snapshots. Boas práticas de transformação SQL.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'dbt Learn — cursos gratuitos oficiais',
              url: 'https://courses.getdbt.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'dbt — documentação oficial',
              url: 'https://docs.getdbt.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'dbt Best Practices — guia oficial',
              url: 'https://docs.getdbt.com/guides/best-practices',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — dbt na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'dbt Community — fórum e artigos gratuitos',
              url: 'https://discourse.getdbt.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ed-docker-infra',
          titulo: 'Docker e infraestrutura básica',
          descricao:
            'Containerização com Docker, Docker Compose, conceitos de redes e volumes para rodar stacks de dados localmente.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Docker — documentação oficial',
              url: 'https://docs.docker.com/get-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — Docker do zero (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Play with Docker — laboratório interativo gratuito',
              url: 'https://labs.play-with-docker.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — Docker na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'ed-cloud-dw',
          titulo: 'Cloud data warehouses',
          descricao:
            'BigQuery, Snowflake, Redshift e Databricks. Otimização de custo e performance.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Snowflake — guia de início rápido',
              url: 'https://quickstarts.snowflake.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'BigQuery — documentação Google Cloud (PT-BR)',
              url: 'https://cloud.google.com/bigquery/docs?hl=pt-br',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Databricks — tutoriais gratuitos',
              url: 'https://www.databricks.com/learn/training/free',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Amazon Redshift — documentação AWS (PT-BR)',
              url: 'https://docs.aws.amazon.com/pt_br/redshift/latest/mgmt/welcome.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google Cloud Skills Boost — BigQuery sandbox gratuito',
              url: 'https://www.cloudskillsboost.google/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ed-streaming',
          titulo: 'Processamento de dados em streaming',
          descricao:
            'Apache Kafka, Flink, Spark Streaming. Conceitos de event-driven e pipelines em tempo real.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Apache Kafka — documentação oficial',
              url: 'https://kafka.apache.org/documentation/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Confluent — cursos de Kafka gratuitos',
              url: 'https://developer.confluent.io/courses/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — Kafka e mensageria (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Apache Flink — documentação oficial',
              url: 'https://nightlies.apache.org/flink/flink-docs-stable/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Designing Data-Intensive Applications — Kleppmann (livro essencial)',
              url: 'https://dataintensive.net/',
              tipo: 'livro',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'ed-qualidade-governanca',
          titulo: 'Qualidade de dados e governança',
          descricao:
            'Data observability, Great Expectations, catálogo de dados, linhagem, LGPD e data contracts.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Great Expectations — documentação oficial',
              url: 'https://docs.greatexpectations.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Monte Carlo — Data Observability guide',
              url: 'https://www.montecarlodata.com/blog-what-is-data-observability/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DataHub — catálogo de dados open source (documentação)',
              url: 'https://datahubproject.io/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LGPD para dados — artigo Escola de Dados (PT-BR)',
              url: 'https://escoladedados.org/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Azure Data Engineer Associate (DP-203)',
          provedor: 'Microsoft',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/azure-data-engineer/',
          etapa: 'ferramentas',
          observacao: 'Cobre pipelines, armazenamento e processamento de dados no Azure.',
        },
        {
          nome: 'AWS Certified Data Engineer – Associate',
          provedor: 'AWS',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 150,
          url: 'https://aws.amazon.com/pt/certification/certified-data-engineer-associate/',
          etapa: 'ferramentas',
          observacao: 'Valida construção e manutenção de pipelines de dados na AWS.',
        },
        {
          nome: 'Databricks Certified Data Engineer Associate',
          provedor: 'Databricks',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://www.databricks.com/learn/certification/data-engineer-associate',
          etapa: 'ferramentas',
          observacao: 'Muito valorizado em empresas que adotaram Lakehouse com Delta Lake.',
        },
        {
          nome: 'dbt Analytics Engineering Certification',
          provedor: 'dbt Labs',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://www.getdbt.com/certifications/analytics-engineer-certification-exam',
          etapa: 'ferramentas',
          observacao: 'Referência para analytics engineers que trabalham com dbt.',
        },
        {
          nome: 'SnowPro Core',
          provedor: 'Snowflake',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 175,
          url: 'https://www.snowflake.com/certifications/',
          etapa: 'especializacao',
          observacao: 'Para profissionais que trabalham com o ecossistema Snowflake.',
        },
      ],
    },

    // --- ml-engineer ---
    {
      slug: 'ml-engineer',
      nome: 'Engenheiro de Machine Learning',
      resumo:
        'Coloca modelos de ML em produção de forma escalável, confiável e monitorada.',
      demanda: 'alta',
      faixaSalarialBR: 'R$ 8.000 – R$ 28.000',
      salarioBR: {
        junior: 'R$ 8.000–12.000',
        pleno: 'R$ 12.000–18.000',
        senior: 'R$ 18.000–28.000',
        fonte: 'Glassdoor / LinkedIn Salary Insights Brasil 2025',
        atualizadoEm: '2025-06',
        observacao:
          'Uma das especialidades mais bem pagas em dados. Empresas de crédito, fintechs e big techs são as maiores pagadoras. Especialistas em LLMs e GenAI ultrapassam R$ 30.000.',
      },
      tempoEstimado: {
        total: '20–30 meses para transição de dev/cientista ao nível pleno',
        porFase: {
          iniciante: '5–7 meses para fundamentos de ML e engenharia de software',
          intermediario: '7–10 meses em MLOps, APIs e deployment',
          avancado: '8–12 meses em plataformas cloud, escala e boas práticas de produção',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=machine%20learning%20engineer',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=machine%20learning%20engineer',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-machine-learning',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/machine-learning-engineer-vagas-SRCH_KO0,25.htm',
        },
      ],
      faq: [
        {
          pergunta: 'Qual a diferença entre ML Engineer e Cientista de Dados?',
          resposta:
            'O cientista de dados foca em experimentação, análise e construção de modelos. O ML engineer é responsável por colocar esses modelos em produção de forma confiável, escalável e automatizada. O ML engineer escreve mais código de software e pensa mais em sistemas do que o cientista.',
        },
        {
          pergunta: 'Qual background é melhor para virar ML Engineer: dev ou cientista?',
          resposta:
            'Ambos funcionam. Devs de backend que aprendem ML têm vantagem em produção, APIs e escalabilidade. Cientistas que aprendem engenharia de software têm vantagem no entendimento dos modelos. O caminho depende de onde você já está — aprenda o que falta.',
        },
        {
          pergunta: 'O que é feature store e por que é importante?',
          resposta:
            'Feature store é um repositório centralizado de features (variáveis calculadas) para ML. Evita duplicação de cálculos, garante consistência entre treino e inferência (evitando training-serving skew) e facilita o reuso de features entre times. Feast e Tecton são os mais usados.',
        },
        {
          pergunta: 'FastAPI ou Flask para servir modelos de ML?',
          resposta:
            'FastAPI é a escolha mais moderna: suporte nativo a async, validação de dados com Pydantic, geração automática de documentação (Swagger) e performance superior. Flask ainda é muito encontrado em projetos legados. Para novos projetos, FastAPI é o padrão.',
        },
        {
          pergunta: 'O que é model drift e como monitorar?',
          resposta:
            'Model drift (ou data drift) ocorre quando a distribuição dos dados de produção muda em relação aos dados de treino, degradando a performance do modelo. Monitora-se com ferramentas como Evidently AI, WhyLabs ou Arize, comparando distribuições de features e métricas ao longo do tempo.',
        },
        {
          pergunta: 'Quais métricas monitorar em produção além da acurácia do modelo?',
          resposta:
            'Latência de inferência (p50, p95, p99), throughput (requisições/segundo), taxa de erros, drift de features, drift de conceito (mudança na relação feature→label), cobertura do modelo (quantas requisições recebem predição), e métricas de negócio (CTR, conversão, churn).',
        },
        {
          pergunta: 'Vale a pena aprender Kubernetes para ML?',
          resposta:
            'Sim, especialmente para servir modelos em escala. KServe e Seldon Core rodam sobre Kubernetes para inferência de ML. Mas comece pelo básico: Docker → FastAPI → SageMaker/Vertex AI gerenciados. Kubernetes nativo vem depois, quando você precisar de mais controle.',
        },
        {
          pergunta: 'O que estudar para trabalhar com LLMs em produção?',
          resposta:
            'RAG (Retrieval-Augmented Generation), embeddings, vector databases (Pinecone, Weaviate, pgvector), fine-tuning de modelos de linguagem, avaliação de LLMs (LLM-as-judge), LangChain/LlamaIndex e gestão de custos de API. É uma área em rápida evolução, então acompanhe o Hugging Face e arXiv.',
        },
      ],
      roadmap: [
        {
          id: 'mle-ml-fundamentos',
          titulo: 'ML e Python avançado',
          descricao:
            'scikit-learn, PyTorch, treinamento, avaliação e tuning de modelos. Base necessária antes de produção.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Kaggle Learn — Machine Learning (gratuito)',
              url: 'https://www.kaggle.com/learn/machine-learning',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'StatQuest with Josh Starmer — ML playlist (YouTube)',
              url: 'https://www.youtube.com/@statquest',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'fast.ai — Practical Deep Learning (gratuito)',
              url: 'https://course.fast.ai/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'scikit-learn — documentação oficial',
              url: 'https://scikit-learn.org/stable/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — Machine Learning (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Machine Learning — Andrew Ng (Coursera)',
              url: 'https://www.coursera.org/specializations/machine-learning-introduction',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mle-engenharia-software',
          titulo: 'Engenharia de software para ML',
          descricao:
            'Design de código limpo, testes unitários para ML, tipagem, logging, tratamento de erros e padrões de projeto em Python.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Clean Code em Python — guia dev.to',
              url: 'https://dev.to/alexomeyer/10-must-know-patterns-for-writing-clean-code-with-python-56ll',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Made with ML — Software Engineering for ML',
              url: 'https://madewithml.com/#mlops',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Pytest — documentação oficial (testes em Python)',
              url: 'https://docs.pytest.org/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — Boas práticas de software (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'mle-docker-apis',
          titulo: 'Docker e APIs para servir modelos',
          descricao:
            'Containerização com Docker, criação de APIs REST com FastAPI, serialização de modelos e versionamento.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'FastAPI — documentação oficial',
              url: 'https://fastapi.tiangolo.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Docker — documentação oficial',
              url: 'https://docs.docker.com/get-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — Docker e APIs (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'BentoML — documentação de serving de modelos',
              url: 'https://docs.bentoml.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — FastAPI na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'mle-mlops',
          titulo: 'MLOps e deployment',
          descricao:
            'MLflow, BentoML ou TorchServe; CI/CD para modelos; feature stores; monitoramento de drift.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'MLflow — documentação oficial',
              url: 'https://mlflow.org/docs/latest/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Made with ML — guia de MLOps',
              url: 'https://madewithml.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'BentoML — documentação oficial',
              url: 'https://docs.bentoml.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — MLOps na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Evidently AI — documentação de monitoramento',
              url: 'https://docs.evidentlyai.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DVC — versionamento de dados e modelos',
              url: 'https://dvc.org/doc',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mle-cicd',
          titulo: 'CI/CD para modelos de ML',
          descricao:
            'GitHub Actions ou GitLab CI para treinar, validar e publicar modelos automaticamente. Testes de modelo e critérios de promoção.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'GitHub Actions — documentação oficial',
              url: 'https://docs.github.com/pt/actions',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'CML — CI/CD para ML (documentação)',
              url: 'https://cml.dev/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — CI/CD com GitHub Actions (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Made with ML — CI/CD for ML systems',
              url: 'https://madewithml.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mle-feature-store',
          titulo: 'Feature store e pipelines de features',
          descricao:
            'Feast ou Tecton para gestão de features. Training-serving skew, feature reuse e consistência entre ambientes.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Feast — documentação oficial',
              url: 'https://docs.feast.dev/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'What is a Feature Store? — Tecton Blog',
              url: 'https://www.tecton.ai/blog/what-is-a-feature-store/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hopsworks — Feature Store open source (documentação)',
              url: 'https://docs.hopsworks.ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — Feature Engineering em produção (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'mle-cloud-ml',
          titulo: 'Cloud ML platforms',
          descricao:
            'SageMaker (AWS), Vertex AI (GCP) ou Azure ML; pipelines gerenciados e inferência serverless.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'SageMaker — documentação AWS',
              url: 'https://docs.aws.amazon.com/pt_br/sagemaker/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Vertex AI — documentação GCP',
              url: 'https://cloud.google.com/vertex-ai/docs?hl=pt-br',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Azure Machine Learning — documentação (PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/azure/machine-learning/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'AWS SageMaker — tutoriais práticos gratuitos',
              url: 'https://aws.amazon.com/pt/sagemaker/getting-started/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google Cloud Skills Boost — ML paths gratuitos',
              url: 'https://www.cloudskillsboost.google/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mle-kubernetes-escala',
          titulo: 'Kubernetes e serving de modelos em escala',
          descricao:
            'KServe, Triton Inference Server, auto-scaling, canary deployments e blue/green para modelos.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'KServe — documentação oficial',
              url: 'https://kserve.github.io/website/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'NVIDIA Triton Inference Server — documentação',
              url: 'https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kubernetes — documentação oficial (PT-BR)',
              url: 'https://kubernetes.io/pt-br/docs/home/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Full Cycle — Kubernetes na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'mle-llms-producao',
          titulo: 'LLMs em produção',
          descricao:
            'RAG, embeddings, vector databases, fine-tuning, avaliação e gestão de custos de LLMs em produção.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Hugging Face — curso NLP e LLMs gratuito',
              url: 'https://huggingface.co/learn/nlp-course',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LangChain — documentação oficial',
              url: 'https://docs.langchain.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — LLMs na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'LlamaIndex — documentação oficial (RAG)',
              url: 'https://docs.llamaindex.ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Deeplearning.ai — LLMOps (gratuito)',
              url: 'https://www.deeplearning.ai/short-courses/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Google Professional Machine Learning Engineer',
          provedor: 'Google Cloud',
          nivel: 'profissional',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://cloud.google.com/learn/certification/machine-learning-engineer',
          etapa: 'especializacao',
          observacao: 'Uma das certificações mais respeitadas para ML em produção.',
        },
        {
          nome: 'Databricks Certified Machine Learning Associate',
          provedor: 'Databricks',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://www.databricks.com/learn/certification/machine-learning-associate',
          etapa: 'ferramentas',
          observacao: 'Valorizado em empresas com stack Databricks.',
        },
        {
          nome: 'Azure AI Engineer Associate (AI-102)',
          provedor: 'Microsoft',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/azure-ai-engineer/',
          etapa: 'especializacao',
          observacao: 'Cobre serviços de IA e ML no Azure.',
        },
        {
          nome: 'AWS Certified Machine Learning – Associate',
          provedor: 'AWS',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 150,
          url: 'https://aws.amazon.com/pt/certification/certified-machine-learning-engineer-associate/',
          etapa: 'especializacao',
          observacao: 'Valida deploy e operação de modelos no ecossistema AWS.',
        },
      ],
    },

    // --- mlops ---
    {
      slug: 'mlops',
      nome: 'MLOps',
      resumo:
        'Especialista em infraestrutura para ML: automação de pipelines, monitoramento e governança de modelos.',
      demanda: 'alta',
      faixaSalarialBR: 'R$ 8.000 – R$ 30.000',
      salarioBR: {
        junior: 'R$ 8.000–12.000',
        pleno: 'R$ 12.000–20.000',
        senior: 'R$ 20.000–30.000',
        fonte: 'Glassdoor / LinkedIn Salary Insights Brasil 2025',
        atualizadoEm: '2025-06',
        observacao:
          'MLOps sênior é uma das posições mais escassas e bem pagas no mercado brasileiro. A demanda supera em muito a oferta de profissionais qualificados.',
      },
      tempoEstimado: {
        total: '24–36 meses para um perfil completo',
        porFase: {
          iniciante: '6–8 meses para fundamentos de DevOps, ML e Python',
          intermediario: '8–12 meses dominando a stack de MLOps',
          avancado: '8–12 meses em governança, escala e plataformas de ML enterprise',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=mlops',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=mlops',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-mlops',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/mlops-vagas-SRCH_KO0,5.htm',
        },
      ],
      faq: [
        {
          pergunta: 'O que é MLOps na prática?',
          resposta:
            'MLOps é a disciplina que aplica práticas de DevOps ao ciclo de vida de modelos de machine learning: automação de treino, versionamento de dados e modelos, testes, deploy, monitoramento e governança. O objetivo é que modelos cheguem à produção mais rápido e com mais confiabilidade.',
        },
        {
          pergunta: 'Preciso ser cientista de dados para trabalhar com MLOps?',
          resposta:
            'Não necessariamente. Muitos MLOps engenheiros vêm do DevOps/SRE e aprendem o suficiente de ML para entender o que precisam automatizar. O importante é entender o ciclo de vida de modelos: treino, validação, deploy, monitoramento e re-treino. Entender Python e scikit-learn já ajuda muito.',
        },
        {
          pergunta: 'Qual a diferença entre MLOps e DevOps para ML?',
          resposta:
            'DevOps para ML seria aplicar CI/CD a modelos. MLOps vai além: inclui versionamento de dados (não só código), rastreamento de experimentos, monitoramento de drift (qualidade do modelo ao longo do tempo), feature stores e toda a gestão do ciclo de vida de modelos em produção.',
        },
        {
          pergunta: 'Quais ferramentas um profissional de MLOps precisa dominar?',
          resposta:
            'A stack varia, mas o núcleo inclui: Docker/Kubernetes (infraestrutura), MLflow ou W&B (rastreamento de experimentos), DVC (versionamento de dados), Airflow/Prefect/Dagster (orquestração), Evidently AI ou WhyLabs (monitoramento), e uma cloud ML platform (SageMaker, Vertex AI ou Azure ML).',
        },
        {
          pergunta: 'O que é data drift e concept drift?',
          resposta:
            'Data drift ocorre quando a distribuição das features de entrada muda em relação ao treino (ex: comportamento do usuário muda). Concept drift ocorre quando a relação entre features e o target muda (ex: o que antes previa fraude deixa de ser válido). Ambos degradam a performance do modelo e precisam de monitoramento.',
        },
        {
          pergunta: 'Kubernetes é obrigatório para MLOps?',
          resposta:
            'Não para começar. Muitas empresas operam MLOps com serviços gerenciados (SageMaker, Vertex AI) sem precisar gerenciar Kubernetes diretamente. Porém, para empresas com mais controle sobre infraestrutura ou com múltiplos modelos, Kubernetes é praticamente inevitável.',
        },
        {
          pergunta: 'O que é model registry e por que é importante?',
          resposta:
            'Model registry é um repositório centralizado que armazena versões de modelos, seus metadados (métricas, parâmetros, dados usados), e gerencia o ciclo de staging/produção/arquivamento. MLflow Model Registry e Databricks são os mais comuns. Garante rastreabilidade e reprodutibilidade.',
        },
        {
          pergunta: 'MLOps e Platform Engineering estão se fundindo?',
          resposta:
            'Sim, existe uma tendência de convergência. Empresas maiores criam plataformas internas de ML (Internal ML Platforms) que abstraem a infraestrutura para os cientistas. O profissional de MLOps está cada vez mais próximo do Platform Engineer, construindo self-service tools para times de dados.',
        },
      ],
      roadmap: [
        {
          id: 'mlops-devops',
          titulo: 'DevOps e infraestrutura',
          descricao:
            'Docker, Kubernetes, CI/CD, IaC (Terraform). Base necessária antes de MLOps.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Docker — documentação oficial',
              url: 'https://docs.docker.com/get-started/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kubernetes — documentação oficial (PT-BR)',
              url: 'https://kubernetes.io/pt-br/docs/home/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Full Cycle — Docker e Kubernetes (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Terraform — documentação oficial',
              url: 'https://developer.hashicorp.com/terraform/docs',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Play with Docker — laboratório interativo gratuito',
              url: 'https://labs.play-with-docker.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — DevOps na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'mlops-python-ml',
          titulo: 'Python e ML para MLOps',
          descricao:
            'Fundamentos suficientes de Python e ML para entender o que você está automatizando: treinamento, avaliação, serialização e inferência.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'scikit-learn — documentação oficial',
              url: 'https://scikit-learn.org/stable/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'fast.ai — Practical Machine Learning (gratuito)',
              url: 'https://course.fast.ai/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle Learn — Machine Learning (gratuito)',
              url: 'https://www.kaggle.com/learn/machine-learning',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — Python para ML (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'mlops-cicd',
          titulo: 'CI/CD e Git para modelos',
          descricao:
            'GitHub Actions, GitLab CI, pipelines de treinamento automatizado, testes de modelo e promoção para produção.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'GitHub Actions — documentação oficial (PT-BR)',
              url: 'https://docs.github.com/pt/actions',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'CML — Continuous Machine Learning (documentação)',
              url: 'https://cml.dev/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — CI/CD na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Pro Git — livro gratuito (PT-BR)',
              url: 'https://git-scm.com/book/pt-br/v2',
              tipo: 'livro',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'mlops-orquestracao',
          titulo: 'Orquestração de pipelines de ML',
          descricao:
            'Apache Airflow, Prefect e Kubeflow Pipelines para automatizar treino, validação e re-treino de modelos.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Apache Airflow — documentação oficial',
              url: 'https://airflow.apache.org/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Prefect — documentação oficial',
              url: 'https://docs.prefect.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — Airflow para ML (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Kubeflow Pipelines — documentação oficial',
              url: 'https://www.kubeflow.org/docs/components/pipelines/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mlops-ferramentas',
          titulo: 'Stack de MLOps: rastreamento e versionamento',
          descricao:
            'MLflow, DVC, Weights & Biases para rastreamento de experimentos, versionamento de dados e model registry.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'DVC — documentação oficial',
              url: 'https://dvc.org/doc',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'MLflow — documentação oficial',
              url: 'https://mlflow.org/docs/latest/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Weights & Biases — tutoriais gratuitos',
              url: 'https://docs.wandb.ai/tutorials',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Made with ML — guia completo de MLOps',
              url: 'https://madewithml.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Lucas Montano — MLflow na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'DVC Studio — documentação e exemplos',
              url: 'https://studio.iterative.ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mlops-feature-store',
          titulo: 'Feature store e serving',
          descricao:
            'Feast, Hopsworks ou Tecton para centralizar features. Serving com BentoML, TorchServe ou Triton.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Feast — documentação de feature store',
              url: 'https://docs.feast.dev/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'BentoML — documentação de model serving',
              url: 'https://docs.bentoml.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Hopsworks Feature Store — documentação open source',
              url: 'https://docs.hopsworks.ai/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'What is a Feature Store? — Tecton Blog',
              url: 'https://www.tecton.ai/blog/what-is-a-feature-store/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mlops-monitoramento',
          titulo: 'Monitoramento de modelos em produção',
          descricao:
            'Data drift, model drift, Evidently AI, WhyLabs, dashboards de performance e alertas automatizados.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Evidently AI — documentação',
              url: 'https://docs.evidentlyai.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'WhyLabs — documentação de monitoramento',
              url: 'https://whylabs.ai/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Prometheus + Grafana — para métricas de serving',
              url: 'https://prometheus.io/docs/introduction/overview/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Arize AI — plataforma de observabilidade de ML',
              url: 'https://arize.com/ml-observability/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mlops-cloud-plataformas',
          titulo: 'Plataformas de ML na cloud',
          descricao:
            'SageMaker (AWS), Vertex AI (GCP) e Azure ML como plataformas end-to-end gerenciadas de MLOps.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'AWS SageMaker MLOps — documentação',
              url: 'https://docs.aws.amazon.com/pt_br/sagemaker/latest/dg/sagemaker-projects.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Vertex AI Pipelines — documentação GCP',
              url: 'https://cloud.google.com/vertex-ai/docs/pipelines?hl=pt-br',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Azure ML — documentação MLOps (PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/azure/machine-learning/concept-model-management-and-deployment',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google Cloud Skills Boost — MLOps paths',
              url: 'https://www.cloudskillsboost.google/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mlops-governanca',
          titulo: 'Governança e responsible AI',
          descricao:
            'Fairness, explicabilidade (SHAP, LIME), linhagem de dados, Model Cards e compliance.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Responsible AI practices — Google',
              url: 'https://ai.google/responsibility/responsible-ai-practices/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'IBM AI Fairness 360 — documentação e tutoriais',
              url: 'https://aif360.res.ibm.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SHAP — documentação oficial e exemplos',
              url: 'https://shap.readthedocs.io/en/latest/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Model Cards — Google — guia de transparência',
              url: 'https://modelcards.withgoogle.com/about',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Interpretable Machine Learning — livro gratuito online',
              url: 'https://christophm.github.io/interpretable-ml-book/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'mlops-plataforma-interna',
          titulo: 'Internal ML Platform e Developer Experience',
          descricao:
            'Construção de plataformas internas de ML para times, abstraindo infraestrutura e criando self-service tools.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Building an ML Platform — artigo Thoughtworks',
              url: 'https://www.thoughtworks.com/insights/articles/intelligent-enterprise-series-cd4ml',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Platform Engineering — documentação CNCF',
              url: 'https://tag-app-delivery.cncf.io/whitepapers/platforms/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Databricks Platform — documentação de plataforma unificada',
              url: 'https://www.databricks.com/learn/training/free',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Arquitetura de ML Platform — Google (artigo)',
              url: 'https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Databricks Certified Machine Learning Professional',
          provedor: 'Databricks',
          nivel: 'profissional',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://www.databricks.com/learn/certification/machine-learning-professional',
          etapa: 'especializacao',
          observacao: 'A certificação mais alinhada com MLOps prático na plataforma Databricks.',
        },
        {
          nome: 'Google Professional Machine Learning Engineer',
          provedor: 'Google Cloud',
          nivel: 'profissional',
          formato: 'prova',
          custoUSD: 200,
          url: 'https://cloud.google.com/learn/certification/machine-learning-engineer',
          etapa: 'especializacao',
          observacao: 'Cobre design de sistemas de ML, operações e MLOps no GCP.',
        },
        {
          nome: 'AWS Certified Machine Learning – Associate',
          provedor: 'AWS',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 150,
          url: 'https://aws.amazon.com/pt/certification/certified-machine-learning-engineer-associate/',
          etapa: 'ferramentas',
          observacao: 'Boa para quem opera na stack AWS.',
        },
        {
          nome: 'Azure AI Engineer Associate (AI-102)',
          provedor: 'Microsoft',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/azure-ai-engineer/',
          etapa: 'ferramentas',
          observacao: 'Para profissionais de MLOps no ecossistema Azure.',
        },
      ],
    },

    // --- analista-bi ---
    {
      slug: 'analista-bi',
      nome: 'Analista de BI',
      resumo:
        'Desenvolve dashboards e relatórios estratégicos usando ferramentas como Power BI, Tableau e Looker.',
      demanda: 'alta',
      faixaSalarialBR: 'R$ 3.500 – R$ 13.000',
      salarioBR: {
        junior: 'R$ 3.500–5.500',
        pleno: 'R$ 5.500–9.000',
        senior: 'R$ 9.000–13.000',
        fonte: 'Glassdoor / LinkedIn Salary Insights Brasil 2025',
        atualizadoEm: '2025-06',
        observacao:
          'Salários mais altos em empresas que usam Tableau, Looker ou Qlik para públicos corporativos. Power BI é mais democrático e domina o volume de vagas no Brasil.',
      },
      tempoEstimado: {
        total: '10–14 meses para o nível pleno',
        porFase: {
          iniciante: '3–4 meses para fundamentos (SQL, modelagem dimensional, Excel)',
          intermediario: '4–5 meses dominando Power BI, DAX e storytelling',
          avancado: '3–5 meses em cloud, automação e governança de dados',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=analista%20de%20BI',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=analista%20bi',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-business-intelligence',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/analista-bi-vagas-SRCH_KO0,11.htm',
        },
      ],
      faq: [
        {
          pergunta: 'Power BI ou Tableau? Qual tem mais vagas no Brasil?',
          resposta:
            'Power BI tem um volume muito maior de vagas no Brasil. A Microsoft investe forte no mercado nacional e o licenciamento é mais acessível para PMEs. Tableau é mais presente em multinacionais e empresas americanas. Se você quer mais opções de emprego no Brasil, comece pelo Power BI.',
        },
        {
          pergunta: 'Preciso saber programar para ser analista de BI?',
          resposta:
            'Para vagas júnior, SQL e Power BI geralmente bastam. DAX (linguagem de fórmulas do Power BI) e M (Power Query) são obrigatórios conforme você avança. Python começa a aparecer em vagas pleno/sênior para automatizar ETL e criar visualizações mais avançadas.',
        },
        {
          pergunta: 'O que é DAX e quanto tempo leva para aprender?',
          resposta:
            'DAX (Data Analysis Expressions) é a linguagem de fórmulas do Power BI para criar medidas calculadas e colunas. É poderosa mas tem uma curva de aprendizado. Com 2–3 meses de prática você já consegue criar medidas úteis. Dominar completamente (contextos de filtro, CALCULATE avançado) leva de 6 a 12 meses.',
        },
        {
          pergunta: 'O que é modelagem dimensional e por que é importante para BI?',
          resposta:
            'Modelagem dimensional é uma técnica de organizar dados para análise, usando tabelas fato (métricas) e tabelas dimensão (contextos como data, produto, cliente). Um bom modelo dimensional torna as consultas mais rápidas, os dashboards mais simples de criar e os relatórios mais fáceis de entender.',
        },
        {
          pergunta: 'Analista de BI vai ser substituído por IA?',
          resposta:
            'Ferramentas de IA vão automatizar partes do trabalho, como geração de dashboards básicos e análises exploratórias. Mas a interpretação dos dados no contexto do negócio, a comunicação com stakeholders e a tomada de decisão estratégica continuam sendo habilidades humanas essenciais. Quem souber usar IA como copiloto vai ser mais produtivo.',
        },
        {
          pergunta: 'Looker (Google) vale a pena aprender?',
          resposta:
            'Sim, especialmente se você quer trabalhar em startups ou empresas que usam GCP. Looker usa LookML (uma linguagem própria baseada em SQL) e tem um modelo de dados centralizado diferente do Power BI. É menos comum que Power BI no Brasil, mas crescente em empresas de tecnologia.',
        },
        {
          pergunta: 'Quais projetos colocar no portfólio de BI?',
          resposta:
            'Use dados públicos brasileiros: IBGE, ANATEL, ANS, INEP (educação), dados do governo federal. Crie dashboards no Power BI ou Tableau Public e publique online. Um bom projeto conta uma história com dados, não apenas mostra gráficos bonitos. Inclua contexto, conclusões e recomendações.',
        },
        {
          pergunta: 'O que é Power BI Embedded e por que saber isso?',
          resposta:
            'Power BI Embedded permite incorporar relatórios e dashboards em aplicações externas (sites, sistemas internos). É uma habilidade valorizada em empresas de tecnologia que querem oferecer analytics aos clientes. Exige conhecimento de APIs, workspaces e licenciamento diferenciado.',
        },
      ],
      roadmap: [
        {
          id: 'bi-sql',
          titulo: 'SQL e modelagem dimensional',
          descricao:
            'SQL analítico (window functions, CTEs), schema estrela, schema snowflake e Data Vault.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'SQL para BI — Mode Analytics',
              url: 'https://mode.com/sql-tutorial/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Modelagem dimensional — Kimball Group',
              url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SQL — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'SQLZoo — prática interativa de SQL',
              url: 'https://sqlzoo.net/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Khan Academy — SQL (PT-BR)',
              url: 'https://pt.khanacademy.org/computing/computer-programming/sql',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'LeetCode — SQL Practice (gratuito)',
              url: 'https://leetcode.com/problemset/database/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bi-excel-powerquery',
          titulo: 'Excel avançado e Power Query',
          descricao:
            'Tabelas dinâmicas, Power Query (M), PROCV/ÍNDICE, fórmulas avançadas e automação com macros.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Excel — Microsoft Learn (PT-BR)',
              url: 'https://support.microsoft.com/pt-br/excel',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Power Query — documentação Microsoft (PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/power-query/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Hashtag Treinamentos — Excel e Power Query (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'ExcelJet — referência de fórmulas e dicas',
              url: 'https://exceljet.net/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bi-metricas-negocio',
          titulo: 'Métricas de negócio e KPIs',
          descricao:
            'Como definir KPIs com stakeholders, diferença entre métricas de vaidade e de resultado, OKRs e North Star Metric.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'KPIs vs Métricas — Atlassian (artigo gratuito)',
              url: 'https://www.atlassian.com/data/kpis/kpi-vs-metric',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Amplitude — Guia de métricas de produto',
              url: 'https://amplitude.com/blog/product-metrics',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Escola de Dados — Análise com dados públicos (PT-BR)',
              url: 'https://escoladedados.org/tutoriais/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google — Business Analytics (Coursera)',
              url: 'https://www.coursera.org/professional-certificates/google-business-intelligence',
              tipo: 'curso',
              gratuito: false,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bi-powerbi',
          titulo: 'Power BI e DAX',
          descricao:
            'Power Query (M), modelagem de dados, medidas DAX, relatórios e publicação no Power BI Service.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Power BI — Microsoft Learn (PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/power-bi/fundamentals/service-get-started',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'DAX Guide — referência completa',
              url: 'https://dax.guide/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Power BI — Hashtag Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'SQLBI — artigos e vídeos avançados de DAX',
              url: 'https://www.sqlbi.com/articles/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Power BI Guy (YouTube PT-BR)',
              url: 'https://www.youtube.com/@PowerBIGuy',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Microsoft — PL-300 Learning Path (gratuito)',
              url: 'https://learn.microsoft.com/pt-br/training/paths/get-started-power-bi/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'bi-tableau',
          titulo: 'Tableau e Looker Studio',
          descricao:
            'Tableau Desktop para visualizações avançadas e Looker Studio (gratuito) para relatórios web conectados ao Google.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Tableau Public — tutoriais oficiais',
              url: 'https://www.tableau.com/learn/training',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Looker Studio — documentação Google (PT-BR)',
              url: 'https://support.google.com/looker-studio?hl=pt-BR',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Tableau Public — galeria de exemplos para inspiração',
              url: 'https://public.tableau.com/app/discover',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Kaggle — Data Visualization (gratuito)',
              url: 'https://www.kaggle.com/learn/data-visualization',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bi-storytelling',
          titulo: 'Data storytelling e design de dashboards',
          descricao:
            'Princípios de visualização (Stephen Few), hierarquia visual, escolha de gráficos e narrativa com dados.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Storytelling with Data — blog gratuito',
              url: 'https://www.storytellingwithdata.com/blog',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Fundamentals of Data Visualization — Claus Wilke (livro gratuito online)',
              url: 'https://clauswilke.com/dataviz/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Observable — tutoriais de visualização de dados (gratuito)',
              url: 'https://observablehq.com/tutorials',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Power BI — Hashtag Treinamentos — design de dashboards (YouTube PT-BR)',
              url: 'https://www.youtube.com/@HashtagTreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Storytelling com Dados (livro PT-BR)',
              url: 'https://www.amazon.com.br/Storytelling-com-Dados-Comunica%C3%A7%C3%A3o-Eficaz/dp/8550819549',
              tipo: 'livro',
              gratuito: false,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'bi-dbt-transformacoes',
          titulo: 'dbt e transformações no data warehouse',
          descricao:
            'Usar dbt para criar modelos analíticos versionados, testados e documentados que alimentam dashboards de BI.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'dbt Learn — cursos gratuitos oficiais',
              url: 'https://courses.getdbt.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'dbt — documentação oficial',
              url: 'https://docs.getdbt.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Analytics Engineering com dbt — Lucas Montano (YouTube PT-BR)',
              url: 'https://www.youtube.com/@LucasMontano',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'dbt Community — fórum e artigos gratuitos',
              url: 'https://discourse.getdbt.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bi-cloud-analytics',
          titulo: 'BI na cloud e cloud data warehouses',
          descricao:
            'BigQuery + Looker, Snowflake + Power BI, Azure Synapse + Power BI. Otimização de custos e performance.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'BigQuery — documentação Google Cloud (PT-BR)',
              url: 'https://cloud.google.com/bigquery/docs?hl=pt-br',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Azure Synapse Analytics — documentação (PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/azure/synapse-analytics/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google Cloud Skills Boost — Business Intelligence paths',
              url: 'https://www.cloudskillsboost.google/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Snowflake Quickstarts — tutoriais práticos',
              url: 'https://quickstarts.snowflake.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'bi-governanca-dados',
          titulo: 'Governança de dados e LGPD',
          descricao:
            'Catálogo de dados, linhagem, controle de acesso em relatórios, LGPD aplicada a dashboards e Row-Level Security.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Power BI — Row-Level Security (documentação PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/power-bi/enterprise/service-admin-rls',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'LGPD para profissionais de dados — artigo (PT-BR)',
              url: 'https://escoladedados.org/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Microsoft Purview — governança de dados (documentação PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/purview/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'DataHub — catálogo de dados open source',
              url: 'https://datahubproject.io/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Microsoft Power BI Data Analyst (PL-300)',
          provedor: 'Microsoft',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/power-bi-data-analyst-associate/',
          etapa: 'ferramentas',
          observacao: 'A certificação mais valorizada para analistas de BI no Brasil.',
        },
        {
          nome: 'Tableau Desktop Specialist',
          provedor: 'Tableau / Salesforce',
          nivel: 'iniciante',
          formato: 'prova',
          custoUSD: 250,
          url: 'https://www.tableau.com/learn/certification/desktop-specialist',
          etapa: 'ferramentas',
          observacao: 'Ponto de entrada para a trilha de certificações Tableau.',
        },
        {
          nome: 'Google Business Intelligence Professional Certificate',
          provedor: 'Google / Coursera',
          nivel: 'iniciante',
          formato: 'curso-certificado',
          custoUSD: 49,
          url: 'https://www.coursera.org/professional-certificates/google-business-intelligence',
          etapa: 'fundamentos',
          observacao: 'Cobre Looker Studio, BigQuery e fundamentos de BI.',
        },
        {
          nome: 'Azure Data Fundamentals (DP-900)',
          provedor: 'Microsoft',
          nivel: 'iniciante',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/azure-data-fundamentals/',
          etapa: 'fundamentos',
          observacao: 'Boa porta de entrada antes do PL-300.',
        },
      ],
    },

    // --- dba ---
    {
      slug: 'dba',
      nome: 'DBA (Administrador de banco de dados)',
      resumo:
        'Administra, otimiza e garante disponibilidade de bancos de dados relacionais e NoSQL.',
      demanda: 'media',
      faixaSalarialBR: 'R$ 5.000 – R$ 18.000',
      salarioBR: {
        junior: 'R$ 5.000–7.500',
        pleno: 'R$ 7.500–12.000',
        senior: 'R$ 12.000–18.000',
        fonte: 'Glassdoor / LinkedIn Salary Insights Brasil 2025',
        atualizadoEm: '2025-06',
        observacao:
          'DBAs de Oracle, SQL Server e PostgreSQL com experiência em cloud (RDS, Cloud SQL) são os mais bem remunerados. A demanda é estável e o cargo tem baixa rotatividade.',
      },
      tempoEstimado: {
        total: '18–24 meses para o nível pleno',
        porFase: {
          iniciante: '4–6 meses para fundamentos de SQL e administração básica',
          intermediario: '6–9 meses em alta disponibilidade, performance e automação',
          avancado: '6–9 meses em cloud, NoSQL e administração de sistemas críticos',
        },
      },
      linksVagas: [
        {
          plataforma: 'LinkedIn',
          url: 'https://www.linkedin.com/jobs/search/?keywords=DBA%20banco%20de%20dados',
        },
        {
          plataforma: 'Gupy',
          url: 'https://portal.gupy.io/job-search/term=administrador%20banco%20de%20dados',
        },
        {
          plataforma: 'Programathor',
          url: 'https://programathor.com.br/jobs-dba',
        },
        {
          plataforma: 'Glassdoor',
          url: 'https://www.glassdoor.com.br/Vagas/dba-banco-dados-vagas-SRCH_KO0,15.htm',
        },
      ],
      faq: [
        {
          pergunta: 'O papel do DBA ainda tem futuro com cloud e bancos gerenciados?',
          resposta:
            'Sim, mas o papel está evoluindo. Bancos gerenciados (RDS, Cloud SQL, Azure Database) eliminam tarefas operacionais básicas, mas aumentam a necessidade de profissionais que saibam otimizar performance, gerenciar custos, migrar dados e arquitetar soluções de dados na cloud. O DBA moderno é mais estratégico.',
        },
        {
          pergunta: 'PostgreSQL ou Oracle? Qual aprender primeiro?',
          resposta:
            'PostgreSQL é a melhor escolha para começar: é open source, gratuito, muito usado no mercado (especialmente em startups e scale-ups) e tem uma comunidade enorme. Oracle domina em grandes corporações e bancos, mas tem licenciamento caro. Domine PostgreSQL e aprenda Oracle se o mercado alvo exigir.',
        },
        {
          pergunta: 'O que é tuning de banco de dados?',
          resposta:
            'Tuning é o processo de otimizar a performance de um banco de dados: criar índices adequados, reescrever queries lentas, ajustar parâmetros do servidor (memória, I/O, conexões), analisar planos de execução (EXPLAIN ANALYZE no PostgreSQL) e monitorar gargalos.',
        },
        {
          pergunta: 'Preciso saber programar para ser DBA?',
          resposta:
            'SQL avançado é indispensável — é a linguagem central do trabalho. Shell scripting (bash) para automação é muito importante. Python começa a aparecer em vagas mais modernas para automação de tarefas e análise de logs. PL/pgSQL (PostgreSQL) ou PL/SQL (Oracle) são diferenciais.',
        },
        {
          pergunta: 'Qual a diferença entre DBA e Engenheiro de Dados?',
          resposta:
            'DBA foca na operação, manutenção, segurança e performance dos bancos de dados. Engenheiro de dados foca em construir pipelines e mover dados entre sistemas. Há sobreposição (ambos lidam com SQL e armazenamento), mas o DBA é mais orientado à infraestrutura e o engenheiro de dados a pipelines e transformações.',
        },
        {
          pergunta: 'O que é VACUUM no PostgreSQL e por que é importante?',
          resposta:
            'VACUUM é o processo do PostgreSQL que recupera espaço em disco de registros deletados ou atualizados (MVCC gera versões antigas). O autovacuum faz isso automaticamente, mas entender quando e como fazer manualmente — e como monitorar o bloat de tabelas — é fundamental para manter a performance do banco.',
        },
        {
          pergunta: 'Quais bancos NoSQL um DBA deve conhecer?',
          resposta:
            'MongoDB é o mais cobrado em vagas. Redis para cache e dados em memória é quase universal. Cassandra aparece em empresas com alto volume de escrita distribuída. Elasticsearch para busca e análise de logs. Para começar, MongoDB + Redis cobrem a grande maioria das necessidades.',
        },
        {
          pergunta: 'O que é LGPD e como afeta o trabalho do DBA?',
          resposta:
            'A Lei Geral de Proteção de Dados exige controles sobre dados pessoais: quem acessa, como são armazenados, como são excluídos. O DBA é responsável por implementar criptografia em repouso, controle de acesso granular (Row-Level Security), auditoria de acesso e processos de anonimização e exclusão de dados pessoais.',
        },
      ],
      roadmap: [
        {
          id: 'dba-fundamentos',
          titulo: 'SQL avançado e administração',
          descricao:
            'DDL/DML/DCL, backup e recovery, roles/permissões, monitoramento e tuning de queries.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'PostgreSQL — documentação oficial',
              url: 'https://www.postgresql.org/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'DBA Iniciante — fórum iMasters (PT-BR)',
              url: 'https://imasters.com.br/banco-de-dados',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Curso de PostgreSQL — Bóson Treinamentos (YouTube PT-BR)',
              url: 'https://www.youtube.com/@bosontreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'pgexercises.com — exercícios práticos de PostgreSQL',
              url: 'https://pgexercises.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Use the Index, Luke! — guia de otimização de SQL',
              url: 'https://use-the-index-luke.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'PostgreSQL Tutorial — site completo',
              url: 'https://www.postgresqltutorial.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dba-arquitetura',
          titulo: 'Arquitetura de bancos de dados',
          descricao:
            'Modelo relacional, ACID, transações, MVCC, mecanismos de storage, índices (B-tree, Hash, GIN, GiST) e planos de execução.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'CMU — Database Systems (YouTube — curso gratuito)',
              url: 'https://www.youtube.com/@CMUDatabaseGroup',
              tipo: 'video',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'PostgreSQL — Internals documentation',
              url: 'https://www.postgresql.org/docs/current/internals.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'The Internals of PostgreSQL (livro gratuito online)',
              url: 'https://www.interdb.jp/pg/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Bóson Treinamentos — Banco de dados (YouTube PT-BR)',
              url: 'https://www.youtube.com/@bosontreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'dba-performance',
          titulo: 'Performance tuning e otimização de queries',
          descricao:
            'EXPLAIN ANALYZE, pg_stat_statements, índices avançados, query rewriting, autovacuum e connection pooling.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Use the Index, Luke! — guia completo de índices SQL',
              url: 'https://use-the-index-luke.com/',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'pg_stat_statements — documentação PostgreSQL',
              url: 'https://www.postgresql.org/docs/current/pgstatstatements.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'pganalyze — blog de performance PostgreSQL',
              url: 'https://pganalyze.com/blog',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'PgBouncer — connection pooling (documentação)',
              url: 'https://www.pgbouncer.org/usage.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Bóson Treinamentos — Otimização de SQL (YouTube PT-BR)',
              url: 'https://www.youtube.com/@bosontreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'dba-seguranca',
          titulo: 'Segurança e controle de acesso',
          descricao:
            'Roles, Row-Level Security, criptografia, auditoria, LGPD aplicada a bancos e gestão de secrets.',
          etapa: 'fundamentos',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'PostgreSQL — Security documentation',
              url: 'https://www.postgresql.org/docs/current/auth-pg-hba-conf.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'pgAudit — auditoria para PostgreSQL (documentação)',
              url: 'https://github.com/pgaudit/pgaudit',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'HashiCorp Vault — gestão de secrets (documentação)',
              url: 'https://developer.hashicorp.com/vault/docs',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'LGPD e banco de dados — iMasters (PT-BR)',
              url: 'https://imasters.com.br/banco-de-dados',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'dba-ha',
          titulo: 'Alta disponibilidade e replicação',
          descricao:
            'Replication, failover, clustering, backups automatizados e disaster recovery.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'PostgreSQL High Availability — documentação',
              url: 'https://www.postgresql.org/docs/current/high-availability.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Patroni — documentação oficial de HA para PostgreSQL',
              url: 'https://patroni.readthedocs.io/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'PgBouncer — documentação de connection pooling',
              url: 'https://www.pgbouncer.org/usage.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Bóson Treinamentos — Banco de Dados avançado (YouTube PT-BR)',
              url: 'https://www.youtube.com/@bosontreinamentos',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'pg_basebackup e WAL — backup e recuperação PostgreSQL',
              url: 'https://www.postgresql.org/docs/current/backup.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dba-automacao',
          titulo: 'Automação e DevOps para banco de dados',
          descricao:
            'Shell scripting, Ansible para automação de bancos, Liquibase/Flyway para migração de schema e monitoramento com Prometheus.',
          etapa: 'ferramentas',
          obrigatorio: true,
          recursos: [
            {
              titulo: 'Flyway — documentação oficial de migrações de schema',
              url: 'https://documentation.red-gate.com/fd',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Liquibase — documentação oficial',
              url: 'https://docs.liquibase.com/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Ansible — módulos de banco de dados (documentação)',
              url: 'https://docs.ansible.com/ansible/latest/collections/community/postgresql/index.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Prometheus + postgres_exporter — monitoramento de PostgreSQL',
              url: 'https://github.com/prometheus-community/postgres_exporter',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Full Cycle — DevOps e automação (YouTube PT-BR)',
              url: 'https://www.youtube.com/@FullCycle',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
          ],
        },
        {
          id: 'dba-nosql',
          titulo: 'Bancos NoSQL',
          descricao:
            'MongoDB (documento), Redis (cache/chave-valor), Cassandra (wide-column) e Elasticsearch (busca). Quando usar cada um.',
          etapa: 'ferramentas',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'MongoDB University — cursos gratuitos',
              url: 'https://university.mongodb.com/',
              tipo: 'curso',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Redis — documentação oficial',
              url: 'https://redis.io/docs/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Elasticsearch — guia de início rápido',
              url: 'https://www.elastic.co/guide/en/elasticsearch/reference/current/getting-started.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Código Fonte TV — NoSQL na prática (YouTube PT-BR)',
              url: 'https://www.youtube.com/@codigofontetv',
              tipo: 'video',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'CAP Theorem — artigo sobre trade-offs NoSQL',
              url: 'https://www.ibm.com/topics/cap-theorem',
              tipo: 'artigo',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dba-cloud',
          titulo: 'Bancos de dados gerenciados na cloud',
          descricao:
            'RDS (AWS), Cloud SQL (GCP), Azure Database; gestão de custos e migração.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Amazon RDS — documentação AWS (PT-BR)',
              url: 'https://docs.aws.amazon.com/pt_br/AmazonRDS/latest/UserGuide/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Cloud SQL — documentação Google Cloud (PT-BR)',
              url: 'https://cloud.google.com/sql/docs?hl=pt-br',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Azure Database for PostgreSQL — documentação (PT-BR)',
              url: 'https://learn.microsoft.com/pt-br/azure/postgresql/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'AWS Database Migration Service — guia gratuito',
              url: 'https://docs.aws.amazon.com/pt_br/dms/latest/userguide/Welcome.html',
              tipo: 'doc',
              gratuito: true,
              idioma: 'pt-BR',
            },
            {
              titulo: 'Google Cloud Skills Boost — Database paths',
              url: 'https://www.cloudskillsboost.google/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
        {
          id: 'dba-observabilidade',
          titulo: 'Observabilidade e SRE para banco de dados',
          descricao:
            'SLO/SLA de banco de dados, logging estruturado, alertas, runbooks e resposta a incidentes.',
          etapa: 'especializacao',
          obrigatorio: false,
          recursos: [
            {
              titulo: 'Datadog — Database Monitoring (documentação)',
              url: 'https://docs.datadoghq.com/database_monitoring/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'pganalyze — monitoramento de PostgreSQL (plano free)',
              url: 'https://pganalyze.com/',
              tipo: 'pratica',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'SRE Book — Google (capítulo sobre banco de dados)',
              url: 'https://sre.google/sre-book/table-of-contents/',
              tipo: 'livro',
              gratuito: true,
              idioma: 'en',
            },
            {
              titulo: 'Prometheus — documentação de alertas',
              url: 'https://prometheus.io/docs/alerting/latest/alertmanager/',
              tipo: 'doc',
              gratuito: true,
              idioma: 'en',
            },
          ],
        },
      ],
      certificacoes: [
        {
          nome: 'Oracle Database SQL Certified Associate',
          provedor: 'Oracle',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 245,
          url: 'https://education.oracle.com/oracle-database-sql-certified-associate/trackp_457',
          etapa: 'fundamentos',
          observacao: 'Essencial para DBAs que trabalham com o ecossistema Oracle.',
        },
        {
          nome: 'Microsoft Azure Database Administrator Associate (DP-300)',
          provedor: 'Microsoft',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 165,
          url: 'https://learn.microsoft.com/pt-br/credentials/certifications/azure-database-administrator-associate/',
          etapa: 'ferramentas',
          observacao: 'Cobre administração de SQL Server e Azure SQL no Microsoft Cloud.',
        },
        {
          nome: 'AWS Certified Database – Specialty',
          provedor: 'AWS',
          nivel: 'profissional',
          formato: 'prova',
          custoUSD: 300,
          url: 'https://aws.amazon.com/pt/certification/certified-database-specialty/',
          etapa: 'especializacao',
          observacao: 'Cobre o portfólio completo de bancos de dados AWS (RDS, DynamoDB, Redshift, etc.).',
        },
        {
          nome: 'MongoDB Certified DBA Associate',
          provedor: 'MongoDB',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 150,
          url: 'https://learn.mongodb.com/pages/mongodb-associate-dba-exam',
          etapa: 'ferramentas',
          observacao: 'Para DBAs que administram bancos MongoDB.',
        },
        {
          nome: 'PostgreSQL Certified Professional (PGCOA)',
          provedor: 'EDB (EnterpriseDB)',
          nivel: 'associate',
          formato: 'prova',
          custoUSD: 250,
          url: 'https://www.enterprisedb.com/training/postgres-certification',
          etapa: 'ferramentas',
          observacao: 'Certificação para administração de PostgreSQL da principal empresa do ecossistema.',
        },
      ],
    },

  ],
};
