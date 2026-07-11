function setCIDR(cidr) {
    document.getElementById('subnet-mask').value = cidr;
}

function ipToInt(ip) {
    const parts = ip.split('.').map(Number);
    return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function intToIP(int) {
    return [
        (int >>> 24) & 255,
        (int >>> 16) & 255,
        (int >>> 8) & 255,
        int & 255
    ].join('.');
}

function isValidIP(ip) {
    const parts = ip.split('.');
    if (parts.length !== 4) return false;
    return parts.every(part => {
        const num = parseInt(part);
        return !isNaN(num) && num >= 0 && num <= 255 && part === num.toString();
    });
}

function cidrToMask(cidr) {
    const maskInt = (0xFFFFFFFF << (32 - cidr)) >>> 0;
    return intToIP(maskInt);
}

function maskToCIDR(mask) {
    const maskInt = ipToInt(mask);
    let cidr = 0;
    let temp = maskInt;
    while (temp & 0x80000000) {
        cidr++;
        temp = (temp << 1) >>> 0;
    }
    return cidr;
}

function getIPClass(ip) {
    const firstOctet = parseInt(ip.split('.')[0]);
    if (firstOctet >= 1 && firstOctet <= 126) return 'A';
    if (firstOctet >= 128 && firstOctet <= 191) return 'B';
    if (firstOctet >= 192 && firstOctet <= 223) return 'C';
    if (firstOctet >= 224 && firstOctet <= 239) return 'D (Multicast)';
    if (firstOctet >= 240 && firstOctet <= 255) return 'E (Reserved)';
    return 'N/A';
}

function isPrivateIP(ip) {
    const parts = ip.split('.').map(Number);
    if (parts[0] === 10) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    return false;
}

function calculateSubnet() {
    const ipInput = document.getElementById('ip-address').value.trim();
    const maskInput = document.getElementById('subnet-mask').value.trim();

    if (!isValidIP(ipInput)) {
        alert('Please enter a valid IP address');
        return;
    }

    let cidr;
    let subnetMask;

    if (maskInput.startsWith('/')) {
        cidr = parseInt(maskInput.substring(1));
        if (isNaN(cidr) || cidr < 1 || cidr > 32) {
            alert('Please enter a valid CIDR (1-32)');
            return;
        }
        subnetMask = cidrToMask(cidr);
    } else if (maskInput.includes('.')) {
        if (!isValidIP(maskInput)) {
            alert('Please enter a valid subnet mask');
            return;
        }
        cidr = maskToCIDR(ipToInt(maskInput));
        subnetMask = maskInput;
    } else {
        cidr = parseInt(maskInput);
        if (isNaN(cidr) || cidr < 1 || cidr > 32) {
            alert('Please enter a valid subnet mask or CIDR');
            return;
        }
        subnetMask = cidrToMask(cidr);
    }

    const ipInt = ipToInt(ipInput);
    const maskInt = ipToInt(subnetMask);
    const wildcardInt = (~maskInt) >>> 0;

    const networkInt = (ipInt & maskInt) >>> 0;
    const broadcastInt = (networkInt | wildcardInt) >>> 0;

    const totalHosts = Math.pow(2, 32 - cidr);
    const usableHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : totalHosts - 2;

    const firstIP = cidr >= 31 ? (cidr === 32 ? intToIP(networkInt) : intToIP(networkInt + 1)) : intToIP(networkInt + 1);
    const lastIP = cidr >= 31 ? (cidr === 32 ? intToIP(networkInt) : intToIP(broadcastInt - 1)) : intToIP(broadcastInt - 1);

    document.getElementById('network-addr').textContent = intToIP(networkInt);
    document.getElementById('broadcast-addr').textContent = intToIP(broadcastInt);
    document.getElementById('subnet-mask-result').textContent = subnetMask;
    document.getElementById('cidr-notation').textContent = '/' + cidr;
    document.getElementById('wildcard-mask').textContent = intToIP(wildcardInt);
    document.getElementById('total-hosts').textContent = totalHosts.toLocaleString();
    document.getElementById('usable-hosts').textContent = usableHosts.toLocaleString();
    document.getElementById('first-ip').textContent = firstIP;
    document.getElementById('last-ip').textContent = lastIP;
    document.getElementById('ip-class').textContent = getIPClass(ipInput);
    document.getElementById('private-range').textContent = isPrivateIP(ipInput) ? 'Yes (Private)' : 'No (Public)';

    document.getElementById('result').style.display = 'block';
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculateSubnet();
    }
});
