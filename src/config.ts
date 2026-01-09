export default class Config{
    static development = "Staging";

    static get baseUrl() {
        return Config.development === "live"
          ? "https://shop.homecoonline.com/wp-json/homeco/v1" // Live URL
          : "https://homeco1.wpenginepowered.com/wp-json/homeco/v1"; // Staging URL
    }
    static get termsAndConditionUrl() {
        return Config.development === "live"
          ? "https://shop.homecoonline.com/terms-conditions"
          : "https://homeco1.wpenginepowered.com/terms-conditions";
    }

    static get privacyPolicy() {
        return Config.development === "live"
          ? "https://shop.homecoonline.com/privacy-policy/"
          : "https://homeco1.wpenginepowered.com/privacy-policy/";
    }
    
    // static stripPublishableKey = "pk_test_51Pt4llSBGzxstrvDP2ZTVeEcg2v7jcBAkI9UN1SB4lDmR4gFLsFVkhGObaEIUAbC6MklVReQYOlMwqOcWlJl454M00MmBlCTXT";
    // static stripPublishableKey = "pk_test_51QrdZwEiqfQnx8ccIqZSaewk6RfxFRR8PVaVUPyQVhSgDIEOEejUkW5bB0rDyE1z3sGcmpEfznmPMmnse47DQ5R700f02wdHyI";

    // new key
    static get stripPublishableKey() {
        return Config.development === "live"
        ? "pk_live_51QWl2VCvAM3vqcfxz2a5lnrXZKkRemLm3BOK3HMTFKI7n0Yf9k5eX5ekMWBMeh60Tzdrsbz2Wc7pB7iwWABPXUsf00AsYjjTPK"
        : "pk_test_51Pt4llSBGzxstrvDP2ZTVeEcg2v7jcBAkI9UN1SB4lDmR4gFLsFVkhGObaEIUAbC6MklVReQYOlMwqOcWlJl454M00MmBlCTXT"
    }

    static stripeMerchant= "merchant.com.homecotechno";
}  