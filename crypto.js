const cryptos = {
    BTC: { name: 'Bitcoin', symbol: '₿', price: 67500, change: 2.5 },
    ETH: { name: 'Ethereum', symbol: 'Ξ', price: 3450, change: 1.8 },
    BNB: { name: 'BNB', symbol: 'BNB', price: 590, change: -0.5 },
    XRP: { name: 'XRP', symbol: 'XRP', price: 0.52, change: 3.2 },
    SOL: { name: 'Solana', symbol: 'SOL', price: 172, change: 4.1 },
    ADA: { name: 'Cardano', symbol: 'ADA', price: 0.45, change: -1.2 },
    DOGE: { name: 'Dogecoin', symbol: 'Ð', price: 0.15, change: 5.8 },
    DOT: { name: 'Polkadot', symbol: 'DOT', price: 7.25, change: 1.5 },
    AVAX: { name: 'Avalanche', symbol: 'AVAX', price: 35.80, change: 2.9 },
    SHIB: { name: 'Shiba Inu', symbol: 'SHIB', price: 0.000024, change: 8.5 },
    MATIC: { name: 'Polygon', symbol: 'MATIC', price: 0.72, change: -0.8 },
    LINK: { name: 'Chainlink', symbol: 'LINK', price: 14.50, change: 1.2 },
    UNI: { name: 'Uniswap', symbol: 'UNI', price: 7.80, change: 3.5 },
    LTC: { name: 'Litecoin', symbol: 'Ł', price: 84, change: -0.3 },
    ATOM: { name: 'Cosmos', symbol: 'ATOM', price: 9.20, change: 2.1 },
    XLM: { name: 'Stellar', symbol: 'XLM', price: 0.11, change: 1.8 },
    NEAR: { name: 'NEAR Protocol', symbol: 'NEAR', price: 7.50, change: 4.2 },
    APT: { name: 'Aptos', symbol: 'APT', price: 9.80, change: 3.8 },
    ARB: { name: 'Arbitrum', symbol: 'ARB', price: 1.15, change: -1.5 },
    OP: { name: 'Optimism', symbol: 'OP', price: 2.65, change: 2.3 },
    FIL: { name: 'Filecoin', symbol: 'FIL', price: 6.10, change: -2.1 },
    AAVE: { name: 'Aave', symbol: 'AAVE', price: 105, change: 1.9 },
    MKR: { name: 'Maker', symbol: 'MKR', price: 1450, change: 0.8 },
    EOS: { name: 'EOS', symbol: 'EOS', price: 0.78, change: -0.5 },
    TRX: { name: 'TRON', symbol: 'TRX', price: 0.12, change: 1.1 },
    ICP: { name: 'Internet Computer', symbol: 'ICP', price: 12.30, change: 2.7 },
    HBAR: { name: 'Hedera', symbol: 'HBAR', price: 0.08, change: 3.4 },
    VET: { name: 'VeChain', symbol: 'VET', price: 0.035, change: 1.6 },
    ALGO: { name: 'Algorand', symbol: 'ALGO', price: 0.18, change: -1.8 },
    RUNE: { name: 'THORChain', symbol: 'RUNE', price: 5.40, change: 4.5 },
    FTM: { name: 'Fantom', symbol: 'FTM', price: 0.42, change: 2.8 },
    SAND: { name: 'The Sandbox', symbol: 'SAND', price: 0.38, change: -0.7 },
    MANA: { name: 'Decentraland', symbol: 'MANA', price: 0.32, change: 1.3 },
    CRV: { name: 'Curve', symbol: 'CRV', price: 0.55, change: 2.2 },
    SNX: { name: 'Synthetix', symbol: 'SNX', price: 3.10, change: 1.7 },
    GRT: { name: 'The Graph', symbol: 'GRT', price: 0.28, change: 3.1 },
    SUI: { name: 'Sui', symbol: 'SUI', price: 1.35, change: 5.2 },
    SEI: { name: 'Sei', symbol: 'SEI', price: 0.52, change: 4.8 },
    PEPE: { name: 'Pepe', symbol: 'PEPE', price: 0.0000085, change: 12.5 },
    WIF: { name: 'dogwifhat', symbol: 'WIF', price: 1.85, change: 7.3 },
    INJ: { name: 'Injective', symbol: 'INJ', price: 24.50, change: 3.2 },
    TIA: { name: 'Celestia', symbol: 'TIA', price: 11.20, change: 2.9 },
    JUP: { name: 'Jupiter', symbol: 'JUP', price: 1.05, change: 6.1 },
    BONK: { name: 'Bonk', symbol: 'BONK', price: 0.000018, change: 9.4 },
    PYTH: { name: 'Pyth Network', symbol: 'PYTH', price: 0.48, change: 3.7 },
    RENDER: { name: 'Render', symbol: 'RENDER', price: 8.90, change: 4.3 },
    STX: { name: 'Stacks', symbol: 'STX', price: 2.15, change: 2.6 },
    FET: { name: 'Fetch.ai', symbol: 'FET', price: 2.25, change: 5.5 },
    RNDR: { name: 'Render Token', symbol: 'RNDR', price: 8.90, change: 4.3 }
};

const fiatCurrencies = {
    USD: { name: 'US Dollar', symbol: '$' },
    EUR: { name: 'Euro', symbol: '€' },
    GBP: { name: 'British Pound', symbol: '£' },
    JPY: { name: 'Japanese Yen', symbol: '¥' },
    AUD: { name: 'Australian Dollar', symbol: 'A$' },
    CAD: { name: 'Canadian Dollar', symbol: 'C$' },
    CHF: { name: 'Swiss Franc', symbol: 'Fr' },
    CNY: { name: 'Chinese Yuan', symbol: '¥' },
    INR: { name: 'Indian Rupee', symbol: '₹' },
    BRL: { name: 'Brazilian Real', symbol: 'R$' },
    KRW: { name: 'South Korean Won', symbol: '₩' },
    NGN: { name: 'Nigerian Naira', symbol: '₦' },
    AED: { name: 'UAE Dirham', symbol: 'AED' },
    SAR: { name: 'Saudi Riyal', symbol: 'SAR' },
    TRY: { name: 'Turkish Lira', symbol: '₺' },
    RUB: { name: 'Russian Ruble', symbol: '₽' },
    ZAR: { name: 'South African Rand', symbol: 'R' },
    MXN: { name: 'Mexican Peso', symbol: 'Mex$' },
    PLN: { name: 'Polish Zloty', symbol: 'zł' },
    SEK: { name: 'Swedish Krona', symbol: 'kr' },
    NOK: { name: 'Norwegian Krone', symbol: 'kr' },
    DKK: { name: 'Danish Krone', symbol: 'kr' },
    CZK: { name: 'Czech Koruna', symbol: 'Kč' },
    HUF: { name: 'Hungarian Forint', symbol: 'Ft' },
    THB: { name: 'Thai Baht', symbol: '฿' },
    IDR: { name: 'Indonesian Rupiah', symbol: 'Rp' },
    MYR: { name: 'Malaysian Ringgit', symbol: 'RM' },
    PHP: { name: 'Philippine Peso', symbol: '₱' },
    VND: { name: 'Vietnamese Dong', symbol: '₫' },
    PKR: { name: 'Pakistani Rupee', symbol: 'Rs' },
    EGP: { name: 'Egyptian Pound', symbol: 'E£' },
    GHS: { name: 'Ghanaian Cedi', symbol: 'GH₵' },
    KES: { name: 'Kenyan Shilling', symbol: 'KSh' },
    TZS: { name: 'Tanzanian Shilling', symbol: 'TSh' },
    UGX: { name: 'Ugandan Shilling', symbol: 'USh' },
    BDT: { name: 'Bangladeshi Taka', symbol: '৳' },
    NPR: { name: 'Nepalese Rupee', symbol: 'Rs' },
    LKR: { name: 'Sri Lankan Rupee', symbol: 'Rs' },
    AUD: { name: 'Australian Dollar', symbol: 'A$' },
    NZD: { name: 'New Zealand Dollar', symbol: 'NZ$' },
    SGD: { name: 'Singapore Dollar', symbol: 'S$' },
    HKD: { name: 'Hong Kong Dollar', symbol: 'HK$' },
    TWD: { name: 'Taiwan Dollar', symbol: 'NT$' },
    ILS: { name: 'Israeli Shekel', symbol: '₪' },
    KWD: { name: 'Kuwaiti Dinar', symbol: 'KD' },
    QAR: { name: 'Qatari Riyal', symbol: 'QR' },
    BHD: { name: 'Bahraini Dinar', symbol: 'BD' },
    OMR: { name: 'Omani Rial', symbol: 'OMR' },
    JOD: { name: 'Jordanian Dinar', symbol: 'JD' },
    COP: { name: 'Colombian Peso', symbol: 'Col$' },
    ARS: { name: 'Argentine Peso', symbol: 'AR$' },
    CLP: { name: 'Chilean Peso', symbol: 'CL$' },
    PEN: { name: 'Peruvian Sol', symbol: 'S/' },
    UAH: { name: 'Ukrainian Hryvnia', symbol: '₴' },
    RON: { name: 'Romanian Leu', symbol: 'lei' },
    BGN: { name: 'Bulgarian Lev', symbol: 'лв' },
    HRK: { name: 'Croatian Kuna', symbol: 'kn' },
    ISK: { name: 'Icelandic Krona', symbol: 'kr' },
    MAD: { name: 'Moroccan Dirham', symbol: 'MAD' },
    DZD: { name: 'Algerian Dinar', symbol: 'DA' },
    IQD: { name: 'Iraqi Dinar', symbol: 'ID' },
    IRR: { name: 'Iranian Rial', symbol: '﷼' },
    AFN: { name: 'Afghan Afghani', symbol: '؋' },
    MNT: { name: 'Mongolian Tugrik', symbol: '₮' },
    MMK: { name: 'Myanmar Kyat', symbol: 'K' },
    KZT: { name: 'Kazakhstani Tenge', symbol: '₸' },
    UZS: { name: 'Uzbekistani Som', symbol: 'so\'m' },
    GEL: { name: 'Georgian Lari', symbol: '₾' },
    AZN: { name: 'Azerbaijani Manat', symbol: '₼' },
    BRL: { name: 'Brazilian Real', symbol: 'R$' }
};

const fromCrypto = document.getElementById('from-crypto');
const toCurrency = document.getElementById('to-currency');

Object.keys(cryptos).forEach(code => {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = `${cryptos[code].symbol} ${cryptos[code].name} (${code})`;
    fromCrypto.appendChild(option);
});

Object.keys(fiatCurrencies).forEach(code => {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = `${code} - ${fiatCurrencies[code].name}`;
    toCurrency.appendChild(option);
});

fromCrypto.value = 'BTC';
toCurrency.value = 'USD';

function renderCryptoPrices() {
    const grid = document.getElementById('crypto-prices');
    const topCryptos = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP', 'DOGE', 'ADA', 'ADA', 'DOT', 'AVAX', 'SHIB', 'LINK'];

    grid.innerHTML = '';
    topCryptos.forEach(code => {
        const crypto = cryptos[code];
        const changeClass = crypto.change >= 0 ? 'positive' : 'negative';
        const changeSign = crypto.change >= 0 ? '+' : '';

        const card = document.createElement('div');
        card.className = 'crypto-card';
        card.innerHTML = `
            <div class="symbol">${crypto.symbol}</div>
            <div class="name">${crypto.name}</div>
            <div class="price">$${crypto.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <div class="change ${changeClass}">${changeSign}${crypto.change}%</div>
        `;
        grid.appendChild(card);
    });
}

function swapCrypto() {
    const temp = fromCrypto.value;
    fromCrypto.value = toCurrency.value in cryptos ? toCurrency.value : fromCrypto.value;
    toCurrency.value = temp;
    if (document.getElementById('from-amount').value) {
        convertCrypto();
    }
}

function convertCrypto() {
    const amount = parseFloat(document.getElementById('from-amount').value);
    const from = fromCrypto.value;
    const to = toCurrency.value;

    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    const cryptoPrice = cryptos[from].price;
    const result = amount * cryptoPrice;

    const formatted = result.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    document.getElementById('to-amount').value = formatted;

    const symbol = fiatCurrencies[to].symbol;
    document.getElementById('rate-text').textContent =
        `1 ${from} = ${symbol}${cryptoPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${to}`;
    document.getElementById('rate-info').style.display = 'block';

    document.getElementById('conversion-result').textContent =
        `${amount} ${from} = ${symbol}${formatted} ${to}`;
    document.getElementById('result').style.display = 'block';
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        convertCrypto();
    }
});

renderCryptoPrices();
