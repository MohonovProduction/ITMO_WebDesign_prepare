export function browserFromUserAgent(userAgent = '') {
  // Check branded browsers first: their UA also contains Chrome/Safari tokens.
  const browsers = [
    ['Edge', /(?:Edg|EdgA|EdgiOS)\/([\d.]+)/],
    ['Opera', /(?:OPR|OPiOS)\/([\d.]+)/],
    ['Samsung Internet', /SamsungBrowser\/([\d.]+)/],
    ['Яндекс Браузер', /YaBrowser\/([\d.]+)/],
    ['Chrome', /(?:Chrome|CriOS)\/([\d.]+)/],
    ['Firefox', /(?:Firefox|FxiOS)\/([\d.]+)/],
    ['Safari', /Version\/([\d.]+).*Safari\//],
  ]
  for (const [name, pattern] of browsers) {
    const match = userAgent.match(pattern)
    if (match) return `${name} ${match[1]}`
  }
  return 'Не удалось определить'
}

export function bugReportUrl({origin, pathname, hash, release, theme, width, height, userAgent}) {
  // Do not include query parameters, localStorage, logs or learning history.
  const route = (hash || '#/').split('?')[0]
  const text = [
    'Нашёл ошибку на сайте подготовки по веб-проектированию.',
    '', 'Что произошло: ', 'Как повторить: ', 'Что ожидалось: ', '',
    'Данные для отладки:', `Страница: ${origin}${pathname}${route}`,
    `Версия: ${release}`, `Тема: ${theme}`, `Окно: ${width} × ${height}`,
    `Браузер: ${browserFromUserAgent(userAgent)}`,
    `User-Agent: ${userAgent || 'Недоступен'}`,
  ].join('\n')
  return 'https://t.me/mohonovproduction?text=' + encodeURIComponent(text)
}
