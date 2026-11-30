export function bugReportUrl({origin, pathname, hash, release, theme, width, height, userAgent}) {
  // Do not include query parameters, localStorage, logs or learning history.
  const route = (hash || '#/').split('?')[0]
  const text = [
    'Нашёл ошибку на сайте подготовки по веб-проектированию.',
    '', 'Что произошло: ', 'Как повторить: ', 'Что ожидалось: ', '',
    'Данные для отладки:', `Страница: ${origin}${pathname}${route}`,
    `Версия: ${release}`, `Тема: ${theme}`, `Окно: ${width} × ${height}`,
    `Браузер: ${userAgent}`,
  ].join('\n')
  return 'https://t.me/mohonovproduction?text=' + encodeURIComponent(text)
}
