# Simulador interno MyFix

Projeto independente, sem autenticação implementada. **Não publique em GitHub
Pages público, mesmo em repositório privado.** Noindex é apenas uma indicação
a buscadores; não impede acesso. Todos os dados de um site estático são
legíveis por quem consegue abrir seus arquivos.

## Testar localmente (um computador)
Com Python 3 instalado, abra o terminal nesta pasta:
    python -m http.server 8000 --bind 127.0.0.1
Abra http://127.0.0.1:8000/ no navegador. No Windows, se necessário, use py
em vez de python. Para parar, pressione Ctrl+C. Não exponha a porta à rede.
O uso de file:// pode bloquear acesso a imagens no canvas; use o servidor local.

## Manutenção
- data/avaliacao-comercial.js: parâmetros vigentes, confidenciais.
- data/avaliacao-modelos.js: modelos, capacidades, cores e imagens.
- assets/js/avaliacao-motor.js: motor de cálculo preservado.
- assets/js/avaliacao-ui.js: interface e exportação PNG.
- assets/img/avaliacao/: imagens locais.

Compartilhar avaliação usa compartilhamento nativo de arquivo PNG quando
disponível; no computador ou navegador sem esse suporte, baixa a imagem
para ser anexada manualmente à conversa do cliente. Salvar imagem gera
download separado. A avaliação presencial e a recusa por caixa obrigatória
podem ser compartilhadas sem atribuir valor monetário.

## Acesso remoto
O projeto pode ficar em um repositório PRIVADO separado (sem ativar Pages).
Para disponibilizar o site remotamente, use hospedagem com autenticação
real aplicada à totalidade dos arquivos, inclusive JavaScript, imagens e
dados. Verifique que URLs alternativas e o servidor de origem não permitem
contornar o login. Defina usuários autorizados e HTTPS antes da publicação.
Não coloque senhas no JavaScript. A configuração depende de autorização
e escolha de hospedagem. Mesmo com autenticação, um membro autorizado pode
inspecionar o JavaScript; ocultar parâmetros também da equipe exige backend.
