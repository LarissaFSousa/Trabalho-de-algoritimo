export function logger(req, res, next) {
  const start = Date.now();
  const { method, url } = req;

  res.on('finish', () => {
    const ms     = Date.now() - start;
    const status = res.statusCode;
    const color  = status >= 500 ? '\x1b[31m'
                 : status >= 400 ? '\x1b[33m'
                 : '\x1b[32m';
    const reset  = '\x1b[0m';
    const time   = new Date().toLocaleTimeString('pt-BR');
    console.log(`[${time}] ${color}${status}${reset} ${method} ${url} — ${ms}ms`);
  });

  next();
}
