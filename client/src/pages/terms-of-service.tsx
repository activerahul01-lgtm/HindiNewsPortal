import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background font-hindi">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-center" data-testid="text-terms-title">
              सेवा की शर्तें
            </CardTitle>
          </CardHeader>
          
          <CardContent className="prose prose-lg max-w-none space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-3">1. स्वीकृति</h2>
              <p className="text-muted-foreground leading-relaxed">
                इस वेबसाइट का उपयोग करके, आप इन सेवा की शर्तों से सहमत होते हैं। यदि आप इन शर्तों से सहमत नहीं हैं, 
                तो कृपया इस वेबसाइट का उपयोग न करें।
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">2. कंपनी की जानकारी</h2>
              <div className="bg-muted p-4 rounded-lg">
                <p><strong>कंपनी:</strong> AN NEXT MEDIA NETWORK PRIVATE LIMITED</p>
                <p><strong>वेबसाइट:</strong> घर तक एक्सप्रेस न्यूज</p>
                <p><strong>ईमेल:</strong> info@ghartak.news</p>
                <p><strong>फोन:</strong> +91 11 2345 6789</p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">3. सेवा का विवरण</h2>
              <p className="text-muted-foreground leading-relaxed">
                हम एक डिजिटल समाचार प्लेटफॉर्म हैं जो निम्नलिखित सेवाएं प्रदान करते हैं:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>दैनिक समाचार और लेख</li>
                <li>डिजिटल ई-पेपर सेवा</li>
                <li>प्रीमियम कंटेंट सब्सक्रिप्शन</li>
                <li>लाइव न्यूज अपडेट</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">4. उपयोगकर्ता खाता</h2>
              <p className="text-muted-foreground leading-relaxed">
                सेवा का पूरा उपयोग करने के लिए आपको एक खाता बनाना हो सकता है। आप निम्नलिखित के लिए जिम्मेदार हैं:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>अपने खाते की जानकारी की सटीकता बनाए रखना</li>
                <li>अपने पासवर्ड की सुरक्षा करना</li>
                <li>अपने खाते की सभी गतिविधियों की जिम्मेदारी लेना</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">5. सब्सक्रिप्शन और भुगतान</h2>
              <p className="text-muted-foreground leading-relaxed">
                प्रीमियम सेवाओं के लिए:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>सब्सक्रिप्शन शुल्क अग्रिम देय है</li>
                <li>सभी भुगतान Stripe के माध्यम से सुरक्षित रूप से प्रोसेस किए जाते हैं</li>
                <li>रिफंड नीति के अनुसार रिफंड दिया जा सकता है</li>
                <li>सब्सक्रिप्शन किसी भी समय रद्द की जा सकती है</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">6. कंटेंट का उपयोग</h2>
              <p className="text-muted-foreground leading-relaxed">
                हमारी वेबसाइट पर उपलब्ध कंटेंट के संबंध में:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>सभी कंटेंट का कॉपीराइट AN NEXT MEDIA NETWORK PRIVATE LIMITED के पास है</li>
                <li>व्यक्तिगत उपयोग के लिए कंटेंट का उपयोग किया जा सकता है</li>
                <li>व्यावसायिक उपयोग के लिए लिखित अनुमति आवश्यक है</li>
                <li>कंटेंट को बिना अनुमति पुनर्प्रकाशित नहीं किया जा सकता</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">7. निषिद्ध गतिविधियां</h2>
              <p className="text-muted-foreground leading-relaxed">
                निम्नलिखित गतिविधियां प्रतिबंधित हैं:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>वेबसाइट की सुरक्षा में हस्तक्षेप करना</li>
                <li>झूठी या भ्रामक जानकारी साझा करना</li>
                <li>अन्य उपयोगकर्ताओं को परेशान करना</li>
                <li>कॉपीराइट का उल्लंघन करना</li>
                <li>स्पैम या मालवेयर वितरित करना</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">8. विज्ञापन नीति</h2>
              <p className="text-muted-foreground leading-relaxed">
                हमारी वेबसाइट पर Google AdSense और अन्य विज्ञापन प्रदर्शित हो सकते हैं। 
                विज्ञापनों की सामग्री के लिए हम जिम्मेदार नहीं हैं। उपयोगकर्ताओं को सलाह दी जाती है कि 
                वे किसी भी विज्ञापित उत्पाद या सेवा के साथ बातचीत करते समय सावधान रहें।
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">9. जिम्मेदारी की सीमा</h2>
              <p className="text-muted-foreground leading-relaxed">
                AN NEXT MEDIA NETWORK PRIVATE LIMITED निम्नलिखित के लिए जिम्मेदार नहीं है:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>वेबसाइट के उपयोग से होने वाली हानि</li>
                <li>तकनीकी त्रुटियों या सेवा में रुकावट</li>
                <li>तृतीय पक्ष की वेबसाइटों या सेवाओं से होने वाली समस्याएं</li>
                <li>डेटा की हानि या चोरी</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">10. शर्तों में परिवर्तन</h2>
              <p className="text-muted-foreground leading-relaxed">
                हम इन सेवा की शर्तों को किसी भी समय संशोधित कर सकते हैं। महत्वपूर्ण परिवर्तनों के लिए 
                हम उपयोगकर्ताओं को सूचित करेंगे। निरंतर उपयोग का अर्थ है कि आप संशोधित शर्तों से सहमत हैं।
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">11. संपर्क जानकारी</h2>
              <p className="text-muted-foreground leading-relaxed">
                इन शर्तों के बारे में किसी भी प्रश्न के लिए:
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <p><strong>ईमेल:</strong> legal@ghartak.news</p>
                <p><strong>फोन:</strong> +91 11 2345 6789</p>
                <p><strong>पता:</strong> AN NEXT MEDIA NETWORK PRIVATE LIMITED</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground border-t pt-4">
                <strong>प्रभावी तिथि:</strong> {new Date().toLocaleDateString('hi-IN')}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                ये सेवा की शर्तें {new Date().toLocaleDateString('hi-IN')} से प्रभावी हैं।
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}