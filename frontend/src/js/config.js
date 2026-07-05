// Quando o frontend roda separado (porta 5500), aponta para o backend (porta 3000)
// Quando roda junto pelo backend (porta 3000), usa caminho relativo
const IS_DEV = window.location.port === '5500';
window.API = IS_DEV ? 'http://localhost:3000' : '';
