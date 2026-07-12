function initConsentBanner() {
    if (localStorage.getItem('consentAccepted')) return;

    const banner = document.createElement('div');
    banner.id = 'consent-banner';
    banner.innerHTML = `
        <div class="consent-content">
            <div class="consent-text">
                <h3>We value your privacy</h3>
                <p>We use cookies and similar technologies to enhance your experience, analyze site traffic, and serve personalized ads through Google AdSense. By clicking "Accept All", you consent to the use of all cookies. You can customize your preferences by clicking "Manage Settings".</p>
                <p>For more information, please read our <a href="#" style="color:#6366f1;text-decoration:underline;">Privacy Policy</a>.</p>
            </div>
            <div class="consent-buttons">
                <button class="consent-btn consent-btn-settings" onclick="showConsentSettings()">Manage Settings</button>
                <button class="consent-btn consent-btn-accept" onclick="acceptAllConsent()">Accept All</button>
            </div>
        </div>
    `;
    document.body.appendChild(banner);

    if (typeof adsbygoogle !== 'undefined') {
        window.adsbygoogle.pauseAds = true;
    }
}

function showConsentSettings() {
    const existing = document.getElementById('consent-settings');
    if (existing) existing.remove();

    const settings = document.createElement('div');
    settings.id = 'consent-settings';
    settings.innerHTML = `
        <div class="consent-settings-content">
            <h3>Cookie Preferences</h3>
            <div class="consent-option">
                <label>
                    <input type="checkbox" id="consent-necessary" checked disabled>
                    <span><strong>Necessary</strong> - Required for the site to function properly</span>
                </label>
            </div>
            <div class="consent-option">
                <label>
                    <input type="checkbox" id="consent-analytics" checked>
                    <span><strong>Analytics</strong> - Help us understand how visitors interact with our site</span>
                </label>
            </div>
            <div class="consent-option">
                <label>
                    <input type="checkbox" id="consent-ads" checked>
                    <span><strong>Advertising</strong> - Used to deliver personalized ads via Google AdSense</span>
                </label>
            </div>
            <div class="consent-settings-buttons">
                <button class="consent-btn consent-btn-reject" onclick="rejectConsent()">Reject All</button>
                <button class="consent-btn consent-btn-save" onclick="saveConsentSettings()">Save Settings</button>
                <button class="consent-btn consent-btn-accept" onclick="acceptAllConsent()">Accept All</button>
            </div>
        </div>
    `;
    document.body.appendChild(settings);
}

function acceptAllConsent() {
    localStorage.setItem('consentAccepted', 'true');
    localStorage.setItem('consentAnalytics', 'true');
    localStorage.setItem('consentAds', 'true');
    removeConsentBanner();
    if (typeof adsbygoogle !== 'undefined') {
        window.adsbygoogle.pauseAds = false;
    }
    enableGoogleServices();
}

function rejectConsent() {
    localStorage.setItem('consentAccepted', 'true');
    localStorage.setItem('consentAnalytics', 'false');
    localStorage.setItem('consentAds', 'false');
    removeConsentBanner();
    disableGoogleServices();
}

function saveConsentSettings() {
    const analytics = document.getElementById('consent-analytics').checked;
    const ads = document.getElementById('consent-ads').checked;

    localStorage.setItem('consentAccepted', 'true');
    localStorage.setItem('consentAnalytics', analytics.toString());
    localStorage.setItem('consentAds', ads.toString());
    removeConsentBanner();

    if (ads && typeof adsbygoogle !== 'undefined') {
        window.adsbygoogle.pauseAds = false;
    } else {
        disableGoogleServices();
    }

    if (analytics) {
        enableGoogleServices();
    }
}

function removeConsentBanner() {
    const banner = document.getElementById('consent-banner');
    const settings = document.getElementById('consent-settings');
    if (banner) banner.remove();
    if (settings) settings.remove();
}

function enableGoogleServices() {
    document.querySelectorAll('ins.adsbygoogle').forEach(function(ad) {
        ad.style.display = 'inline-block';
    });
}

function disableGoogleServices() {
    document.querySelectorAll('ins.adsbygoogle').forEach(function(ad) {
        ad.style.display = 'none';
    });
}

function checkExistingConsent() {
    if (localStorage.getItem('consentAccepted')) {
        const adsConsent = localStorage.getItem('consentAds');
        if (adsConsent === 'false') {
            disableGoogleServices();
        }
        return true;
    }
    return false;
}

document.addEventListener('DOMContentLoaded', function() {
    if (!checkExistingConsent()) {
        initConsentBanner();
    }
});
