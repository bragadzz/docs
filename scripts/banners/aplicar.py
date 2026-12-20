"""Põe o banner da seção no topo de cada página dos Guias e da Solução de problemas (visual de 20/12/2026).
Rode de novo à vontade: a linha do banner é trocada, nunca duplicada."""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
BY_PAGE = {
    'quickstart': 'comecando', 'cube-json': 'comecando',
    'tutorials/discord-bot-online-24-7': 'discord', 'tutorials/discord-py-bot': 'discord', 'hosting/discord-bots': 'discord', 'hosting/lavalink': 'discord',
    'hosting/databases': 'bancos', 'hosting/backups': 'bancos', 'hosting/blob': 'blob', 'hosting/email': 'email',
    'hosting/logs-and-metrics': 'acompanhar', 'hosting/analytics': 'acompanhar', 'hosting/alerts': 'acompanhar', 'status': 'acompanhar',
    'hosting/domains': 'dominios', 'hosting/environment-variables': 'seguranca', 'security': 'seguranca', 'account/security': 'seguranca',
    'cube-ai': 'ai', 'errors': 'problemas',
}
BY_GROUP = {'Hospedagem': 'hospedagem', 'Conta e planos': 'conta', 'Ferramentas': 'ferramentas', 'Por tema': 'problemas'}
LINE = re.compile(r'^<img src="/images/banners/[a-z]+\.png"[^\n]*\n\n?', re.M)
nav = json.loads((ROOT / 'docs.json').read_text())
done = []
for tab in nav['navigation']['languages'][0]['tabs']:
    if tab['tab'] == 'Referência da API':
        continue
    for group in tab['groups']:
        for page in group['pages']:
            banner = BY_PAGE.get(page) or BY_GROUP.get(group['group'])
            file = ROOT / f'{page}.mdx'
            if not banner or not file.exists():
                continue
            text = LINE.sub('', file.read_text())
            head, sep, body = text.partition('\n---\n')
            img = f'<img src="/images/banners/{banner}.png" alt="" className="cube-banner" noZoom />\n\n'
            file.write_text(head + sep + '\n' + img + body.lstrip('\n'))
            done.append((page, banner))
print(len(done), 'páginas;', sorted({b for _, b in done}))
