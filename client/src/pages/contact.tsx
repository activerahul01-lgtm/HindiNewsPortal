import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "संदेश भेज दिया गया",
        description: "आपका संदेश सफलतापूर्वक भेज दिया गया है। हम जल्द ही आपसे संपर्क करेंगे।",
      });
      
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background font-hindi">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4" data-testid="text-contact-title">
            संपर्क करें
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            हमसे जुड़ें और अपने सुझाव, प्रतिक्रिया या किसी भी प्रश्न के लिए संपर्क करें
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  फोन
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">+91 11 2345 6789</p>
                <p className="text-sm text-muted-foreground mt-1">
                  सोमवार - शुक्रवार, 10:00 AM - 6:00 PM
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="w-5 h-5 mr-2" />
                  ईमेल
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">info@ghartak.news</p>
                <p className="text-sm text-muted-foreground mt-1">
                  24 घंटे के अंदर जवाब
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  पता
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  AN NEXT MEDIA NETWORK<br />
                  PRIVATE LIMITED<br />
                  नई दिल्ली, भारत
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  कार्यालय समय
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>सोमवार - शुक्रवार:</strong> 10:00 AM - 6:00 PM</p>
                  <p><strong>शनिवार:</strong> 10:00 AM - 2:00 PM</p>
                  <p><strong>रविवार:</strong> बंद</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>संदेश भेजें</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">नाम *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="आपका नाम"
                        required
                        data-testid="input-contact-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">ईमेल *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="आपका ईमेल पता"
                        required
                        data-testid="input-contact-email"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">विषय *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="संदेश का विषय"
                      required
                      data-testid="input-contact-subject"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">संदेश *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="आपका संदेश यहां लिखें..."
                      rows={6}
                      required
                      data-testid="textarea-contact-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto"
                    data-testid="button-send-message"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full" />
                        भेजा जा रहा है...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        संदेश भेजें
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>विभिन्न विषयों के लिए संपर्क</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">समाचार और संपादकीय</h4>
                    <p className="text-sm text-muted-foreground">editorial@ghartak.news</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">विज्ञापन और व्यापार</h4>
                    <p className="text-sm text-muted-foreground">business@ghartak.news</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">तकनीकी सहायता</h4>
                    <p className="text-sm text-muted-foreground">support@ghartak.news</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">गोपनीयता और कानूनी</h4>
                    <p className="text-sm text-muted-foreground">legal@ghartak.news</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}