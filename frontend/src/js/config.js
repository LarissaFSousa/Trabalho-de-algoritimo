const IS_DEV = window.location.port === '5500';
window.API = IS_DEV ? 'http://localhost:3000' : '';
