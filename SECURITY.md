# Revisão defensiva · Orça 4

Escopo limitado ao HTML da demonstração. Não houve avaliação da conta GitHub, infraestrutura, site publicado ou serviços de terceiros. Nenhuma certificação ou garantia de invulnerabilidade.

## Mudanças

- A v3 reabria o conteúdo de orca:demo:v3. A v4 ignora o armazenamento antigo e mantém as edições na memória da página. A v4 não apaga dados anteriores. Se houver informação real, reveja os dados do site no perfil original e remova a chave antiga quando já não precisar dela. Ficheiros exportados exigem gestão separada.
- A política CSP no HTML restringe scripts ao código cujo hash foi aprovado, recusa atributos de eventos, ligações programáticas externas, formulários enviados para fora e objetos incorporados. Os estilos inline continuam permitidos. Fontes e ícones estão incorporados. O link do Instagram é uma navegação voluntária, sem dados da proposta no URL.
- Há confirmação antes do CSV e da impressão por botão. O CSV trata caracteres de controlo e prefixos de fórmula. Não existe bloqueio de captura de ecrã, impressão manual, extensões ou leitura por quem tem acesso ao dispositivo. Dados visíveis no HTML são públicos. Não inclua segredos nos ficheiros.
- A vista do cliente partilha a página com a equipa. Não há autenticação ou isolamento por utilizador. Para produção com dados reais, implementar autorização no servidor por empresa e proposta, autenticação, gestão de sessões, retenção, registos de acesso e testes de isolamento antes de recolher dados.

## Publicação

Publique apenas os artefactos públicos. Para Vercel estática, use index.html e vercel.json na raiz de um projeto dedicado, sem injeção de scripts de análise. O GitHub Pages não aplica vercel.json. Verifique por HTTPS os cabeçalhos efetivamente servidos, incluindo Content-Security-Policy com frame-ancestors 'none', X-Content-Type-Options e Referrer-Policy. A política no HTML sozinha não restringe os sites que podem incorporar esta página. Confirme também o funcionamento do PDF e CSV no navegador alvo.

Depois de editar o script, execute node update-csp.cjs e node test.cjs antes de publicar. Verifique novamente o site no navegador. A lista de scripts autorizados depende da integridade dos ficheiros e do acesso à hospedagem.

## Verificação local

Testes de lógica em Node e fluxo manual automatizado no Chromium em ficheiro local. Abertura, movimento reduzido, criação, recarga, pesquisa, exportação, impressão, revisão e aprovação. Verificadas larguras entre 320 e 1440 px. Não foram observados pedidos externos nos fluxos testados. O link de contacto não foi aberto.
