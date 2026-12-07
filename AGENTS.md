# Ops Codex OS

- Leia o [README.md](README.md) para instalar e validar o que a tarefa realmente usa. As [regras globais](global/AGENTS.md) são um artefato da instalação completa.
- Para frontend não trivial, siga [frontend-director](skills/frontend-director/SKILL.md) como autoridade única. Selecione especialistas sob demanda, mantenha `reuse-first-router` subordinado à descoberta e obtenha revisão independente após estabilizar o candidato.
- Consulte a [integração com o Design OS](docs/integrations/menezes-design-os.md) como referência autorizada de somente leitura. Preserve comportamento, APIs, backend, autenticação, identidade e conteúdo aprovado no repositório do produto. Para um alvo de imagem aprovado, mantenha a comparação obrigatória em navegador com o pin definido na skill.
- Valide alterações do Director com `python -m unittest discover -s tests -v`. Para o instalador focado, rode `node --test tests/frontend-installer.test.js`. Registre o SHA e os checks executados.
- Mantenha credenciais e evidências privadas nos respectivos ambientes autorizados. Preserve `PRODUCTION_NO_GO` enquanto os gates de produção estiverem pendentes.
