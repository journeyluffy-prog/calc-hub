const currencies = {
    USD: { name: 'US Dollar', symbol: '$', rate: 1 },
    EUR: { name: 'Euro', symbol: '\u20AC', rate: 0.92 },
    GBP: { name: 'British Pound', symbol: '\u00A3', rate: 0.79 },
    JPY: { name: 'Japanese Yen', symbol: '\u00A5', rate: 149.50 },
    AUD: { name: 'Australian Dollar', symbol: 'A$', rate: 1.53 },
    CAD: { name: 'Canadian Dollar', symbol: 'C$', rate: 1.36 },
    CHF: { name: 'Swiss Franc', symbol: 'Fr', rate: 0.88 },
    CNY: { name: 'Chinese Yuan', symbol: '\u00A5', rate: 7.24 },
    INR: { name: 'Indian Rupee', symbol: '\u20B9', rate: 83.12 },
    MXN: { name: 'Mexican Peso', symbol: 'Mex$', rate: 17.15 },
    BRL: { name: 'Brazilian Real', symbol: 'R$', rate: 4.97 },
    KRW: { name: 'South Korean Won', symbol: '\u20A9', rate: 1328.50 },
    SGD: { name: 'Singapore Dollar', symbol: 'S$', rate: 1.34 },
    HKD: { name: 'Hong Kong Dollar', symbol: 'HK$', rate: 7.82 },
    NOK: { name: 'Norwegian Krone', symbol: 'kr', rate: 10.58 },
    SEK: { name: 'Swedish Krona', symbol: 'kr', rate: 10.45 },
    DKK: { name: 'Danish Krone', symbol: 'kr', rate: 6.87 },
    NZD: { name: 'New Zealand Dollar', symbol: 'NZ$', rate: 1.64 },
    ZAR: { name: 'South African Rand', symbol: 'R', rate: 18.95 },
    RUB: { name: 'Russian Ruble', symbol: '\u20BD', rate: 91.50 },
    TRY: { name: 'Turkish Lira', symbol: '\u20BA', rate: 28.90 },
    AED: { name: 'UAE Dirham', symbol: 'AED', rate: 3.67 },
    SAR: { name: 'Saudi Riyal', symbol: 'SAR', rate: 3.75 },
    PLN: { name: 'Polish Zloty', symbol: 'z\u0142', rate: 4.02 },
    THB: { name: 'Thai Baht', symbol: '\u0E3F', rate: 35.20 },
    IDR: { name: 'Indonesian Rupiah', symbol: 'Rp', rate: 15680 },
    MYR: { name: 'Malaysian Ringgit', symbol: 'RM', rate: 4.72 },
    PHP: { name: 'Philippine Peso', symbol: '\u20B1', rate: 56.20 },
    EGP: { name: 'Egyptian Pound', symbol: 'E\u00A3', rate: 30.90 },
    NGN: { name: 'Nigerian Naira', symbol: '\u20A6', rate: 785 },
    PKR: { name: 'Pakistani Rupee', symbol: '\u20A8', rate: 285.50 },
    BDT: { name: 'Bangladeshi Taka', symbol: '\u09F3', rate: 110.50 },
    VND: { name: 'Vietnamese Dong', symbol: '\u20AB', rate: 24350 },
    TWD: { name: 'Taiwan Dollar', symbol: 'NT$', rate: 31.50 },
    COP: { name: 'Colombian Peso', symbol: 'Col$', rate: 3965 },
    ARS: { name: 'Argentine Peso', symbol: 'AR$', rate: 350 },
    CLP: { name: 'Chilean Peso', symbol: 'CL$', rate: 880 },
    PEN: { name: 'Peruvian Sol', symbol: 'S/', rate: 3.72 },
    UAH: { name: 'Ukrainian Hryvnia', symbol: '\u20B4', rate: 37.50 },
    ILS: { name: 'Israeli Shekel', symbol: '\u20AA', rate: 3.72 },
    KWD: { name: 'Kuwaiti Dinar', symbol: 'KD', rate: 0.31 },
    QAR: { name: 'Qatari Riyal', symbol: 'QR', rate: 3.64 },
    CZK: { name: 'Czech Koruna', symbol: 'K\u010D', rate: 22.80 },
    HUF: { name: 'Hungarian Forint', symbol: 'Ft', rate: 355 },
    RON: { name: 'Romanian Leu', symbol: 'lei', rate: 4.58 },
    HRK: { name: 'Croatian Kuna', symbol: 'kn', rate: 6.93 },
    BGN: { name: 'Bulgarian Lev', symbol: '\u043B\u0432', rate: 1.80 },
    ISK: { name: 'Icelandic Krona', symbol: 'kr', rate: 137 },
    JMD: { name: 'Jamaican Dollar', symbol: 'J$', rate: 155.50 },
    CUP: { name: 'Cuban Peso', symbol: '\u20B1', rate: 24 },
    GHS: { name: 'Ghanaian Cedi', symbol: 'GH\u20B5', rate: 12.20 },
    KES: { name: 'Kenyan Shilling', symbol: 'KSh', rate: 153 },
    TZS: { name: 'Tanzanian Shilling', symbol: 'TSh', rate: 2510 },
    UGX: { name: 'Ugandan Shilling', symbol: 'USh', rate: 3780 },
    MAD: { name: 'Moroccan Dirham', symbol: 'MAD', rate: 9.95 },
    DZD: { name: 'Algerian Dinar', symbol: 'DA', rate: 135.50 },
    LKR: { name: 'Sri Lankan Rupee', symbol: 'Rs', rate: 312 },
    NPR: { name: 'Nepalese Rupee', symbol: 'Rs', rate: 133.50 },
    MMK: { name: 'Myanmar Kyat', symbol: 'K', rate: 2100 },
    KZT: { name: 'Kazakhstani Tenge', symbol: '\u20B8', rate: 460 },
    UZS: { name: 'Uzbekistani Som', symbol: 'so\u02BB', rate: 11250 },
    GEL: { name: 'Georgian Lari', symbol: '\u20BE', rate: 2.65 },
    AZN: { name: 'Azerbaijani Manat', symbol: '\u20BC', rate: 1.70 },
    BHD: { name: 'Bahraini Dinar', symbol: 'BD', rate: 0.38 },
    OMR: { name: 'Omani Rial', symbol: 'OMR', rate: 0.39 },
    JOD: { name: 'Jordanian Dinar', symbol: 'JD', rate: 0.71 },
    LBP: { name: 'Lebanese Pound', symbol: 'L\u00A3', rate: 15000 },
    IQD: { name: 'Iraqi Dinar', symbol: 'ID', rate: 1310 },
   IRR: { name: 'Iranian Rial', symbol: '﷼', rate: 42000 },
    AFN: { name: 'Afghan Afghani', symbol: '\u060B', rate: 89 },
    MNT: { name: 'Mongolian Tugrik', symbol: '\u20AE', rate: 3440 },
    LAK: { name: 'Lao Kip', symbol: '\u20AD', rate: 17150 },
    KHR: { name: 'Cambodian Riel', symbol: '\u17DB', rate: 4100 },
    MOP: { name: 'Macanese Pataca', symbol: 'MOP$', rate: 8.08 },
    BND: { name: 'Brunei Dollar', symbol: 'B$', rate: 1.34 },
    FJD: { name: 'Fijian Dollar', symbol: 'FJ$', rate: 2.25 },
    PGK: { name: 'Papua New Guinean Kina', symbol: 'K', rate: 3.85 },
    TOP: { name: 'Tongan Pa\u02BBanga', symbol: 'T$', rate: 2.38 },
    WST: { name: 'Samoan Tala', symbol: 'WS$', rate: 2.75 },
    VUV: { name: 'Vanuatu Vatu', symbol: 'VT', rate: 150 },
    XPF: { name: 'CFP Franc', symbol: '₣', rate: 110 }
};

const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');

Object.keys(currencies).forEach(code => {
    const option1 = document.createElement('option');
    option1.value = code;
    option1.textContent = `${code} - ${currencies[code].name}`;
    fromCurrency.appendChild(option1);

    const option2 = document.createElement('option');
    option2.value = code;
    option2.textContent = `${code} - ${currencies[code].name}`;
    toCurrency.appendChild(option2);
});

fromCurrency.value = 'USD';
toCurrency.value = 'EUR';

function swapCurrencies() {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    if (document.getElementById('from-amount').value) {
        convertCurrency();
    }
}

function convertCurrency() {
    const amount = parseFloat(document.getElementById('from-amount').value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    const fromRate = currencies[from].rate;
    const toRate = currencies[to].rate;

    const result = (amount / fromRate) * toRate;
    const rate = toRate / fromRate;

    const formatted = result.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    document.getElementById('to-amount').value = formatted;

    document.getElementById('rate-text').textContent =
        `1 ${from} = ${rate.toFixed(4)} ${to}`;
    document.getElementById('rate-info').style.display = 'block';

    document.getElementById('last-updated').textContent =
        'Rates are indicative and may differ from live market rates';

    document.getElementById('conversion-result').textContent =
        `${currencies[from].symbol}${amount.toLocaleString()} ${from} = ${currencies[to].symbol}${formatted} ${to}`;
    document.getElementById('result').style.display = 'block';
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        convertCurrency();
    }
});
