import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background font-hindi">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl text-center" data-testid="text-privacy-policy-title">
              गोपनीयता नीति
            </CardTitle>
          </CardHeader>
          
          <CardContent className="prose prose-lg max-w-none space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-3">1. जानकारी का संग्रह</h2>
              <p className="text-muted-foreground leading-relaxed">
                हम आपकी निम्नलिखित जानकारी एकत्र कर सकते हैं:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>व्यक्तिगत जानकारी जैसे नाम, ईमेल पता</li>
                <li>वेबसाइट उपयोग डेटा और ब्राउज़िंग व्यवहार</li>
                <li>कुकीज़ और समान तकनीकों के माध्यम से जानकारी</li>
                <li>डिवाइस जानकारी जैसे IP पता, ब्राउज़र प्रकार</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">2. जानकारी का उपयोग</h2>
              <p className="text-muted-foreground leading-relaxed">
                हम आपकी जानकारी का उपयोग निम्नलिखित उद्देश्यों के लिए करते हैं:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>आपको समाचार सेवाएं प्रदान करने के लिए</li>
                <li>वेबसाइट की कार्यक्षमता में सुधार के लिए</li>
                <li>ग्राहक सहायता प्रदान करने के लिए</li>
                <li>विपणन और संवर्धन गतिविधियों के लिए</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">3. Google AdSense और विज्ञापन</h2>
              <p className="text-muted-foreground leading-relaxed">
                हमारी वेबसाइट Google AdSense का उपयोग करती है। Google AdSense निम्नलिखित जानकारी एकत्र कर सकता है:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>आपकी रुचियों के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग</li>
                <li>विज्ञापन प्रदर्शन और क्लिक डेटा</li>
                <li>डिमोग्राफिक और रुचि की जानकारी</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                आप Google के विज्ञापन सेटिंग पेज पर जाकर व्यक्तिगत विज्ञापन को बंद कर सकते हैं।
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">4. कुकीज़ नीति</h2>
              <p className="text-muted-foreground leading-relaxed">
                हम निम्नलिखित प्रकार की कुकीज़ का उपयोग करते हैं:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li><strong>आवश्यक कुकीज़:</strong> वेबसाइट की बुनियादी कार्यक्षमता के लिए</li>
                <li><strong>विश्लेषणात्मक कुकीज़:</strong> वेबसाइट के उपयोग को समझने के लिए</li>
                <li><strong>विज्ञापन कुकीज़:</strong> प्रासंगिक विज्ञापन दिखाने के लिए</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">5. डेटा सुरक्षा</h2>
              <p className="text-muted-foreground leading-relaxed">
                हम आपकी व्यक्तिगत जानकारी की सुरक्षा के लिए उचित तकनीकी और संगठनात्मक उपाय अपनाते हैं। 
                हम SSL एन्क्रिप्शन और अन्य सुरक्षा प्रोटोकॉल का उपयोग करते हैं।
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">6. तृतीय पक्ष सेवाएं</h2>
              <p className="text-muted-foreground leading-relaxed">
                हमारी वेबसाइट निम्नलिखित तृतीय पक्ष सेवाओं का उपयोग करती है:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>Google Analytics - वेबसाइट ट्रैफिक विश्लेषण के लिए</li>
                <li>Google AdSense - विज्ञापन प्रदर्शन के लिए</li>
                <li>Stripe - भुगतान प्रसंस्करण के लिए</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">7. आपके अधिकार</h2>
              <p className="text-muted-foreground leading-relaxed">
                आपको निम्नलिखित अधिकार प्राप्त हैं:
              </p>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>अपनी व्यक्तिगत जानकारी तक पहुंच का अधिकार</li>
                <li>गलत जानकारी को सुधारने का अधिकार</li>
                <li>अपनी जानकारी को मिटाने का अधिकार</li>
                <li>डेटा प्रसंस्करण पर आपत्ति करने का अधिकार</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-3">8. संपर्क जानकारी</h2>
              <p className="text-muted-foreground leading-relaxed">
                यदि आपके कोई प्रश्न हैं, तो कृपया हमसे संपर्क करें:
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <p><strong>कंपनी:</strong> AN NEXT MEDIA NETWORK PRIVATE LIMITED</p>
                <p><strong>ईमेल:</strong> privacy@ghartak.news</p>
                <p><strong>फोन:</strong> +91 11 2345 6789</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground border-t pt-4">
                <strong>अंतिम अपडेट:</strong> {new Date().toLocaleDateString('hi-IN')}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                यह गोपनीयता नीति समय-समय पर अपडेट की जा सकती है। महत्वपूर्ण बदलावों की स्थिति में हम आपको सूचित करेंगे।
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}