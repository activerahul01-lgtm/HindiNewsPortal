import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Globe, Newspaper, Shield, Heart } from "lucide-react";

export default function About() {
  const stats = [
    { icon: Users, label: "पाठक", value: "1M+", color: "text-blue-600" },
    { icon: Newspaper, label: "दैनिक समाचार", value: "50+", color: "text-green-600" },
    { icon: Globe, label: "शहरों में पहुंच", value: "100+", color: "text-purple-600" },
    { icon: Award, label: "वर्षों का अनुभव", value: "10+", color: "text-orange-600" },
  ];

  const values = [
    {
      icon: Shield,
      title: "विश्वसनीयता",
      description: "हम सत्यापित और विश्वसनीय समाचार प्रदान करते हैं"
    },
    {
      icon: Heart,
      title: "पारदर्शिता",
      description: "हमारी रिपोर्टिंग में पूर्ण पारदर्शिता और निष्पक्षता है"
    },
    {
      icon: Users,
      title: "सामुदायिक सेवा",
      description: "समुदाय की सेवा करना हमारा मुख्य उद्देश्य है"
    },
  ];

  const team = [
    {
      name: "राहुल शर्मा",
      role: "मुख्य संपादक",
      description: "15 साल का पत्रकारिता अनुभव"
    },
    {
      name: "प्रिया गुप्ता",
      role: "समाचार निदेशक",
      description: "राष्ट्रीय समाचारों की विशेषज्ञ"
    },
    {
      name: "अमित कुमार",
      role: "तकनीकी निदेशक",
      description: "डिजिटल मीडिया विशेषज्ञ"
    },
  ];

  return (
    <div className="min-h-screen bg-background font-hindi">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-about-title">
            घर तक एक्सप्रेस न्यूज के बारे में
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            भारत का विश्वसनीय समाचार स्रोत - सत्य, निष्पक्षता और तत्परता के साथ 
            आपके घर तक समाचार पहुंचाने का हमारा संकल्प है
          </p>
        </div>

        {/* Company Info */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="News Office" 
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">हमारी कहानी</h2>
                <p className="text-muted-foreground leading-relaxed">
                  AN NEXT MEDIA NETWORK PRIVATE LIMITED के तहत स्थापित "घर तक एक्सप्रेस न्यूज" 
                  का उद्देश्य भारतीय समुदाय को सटीक, त्वरित और विश्वसनीय समाचार प्रदान करना है।
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  हमारी पत्रकारिता टीम दिन-रात काम करती है ताकि आप तक सबसे महत्वपूर्ण समाचार 
                  सही समय पर पहुंचे। हम डिजिटल युग की आवश्यकताओं को समझते हुए पारंपरिक 
                  मूल्यों के साथ आधुनिक तकनीक का संयोजन करते हैं।
                </p>
                <Badge variant="secondary" className="text-sm">
                  2014 से आपकी सेवा में
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center">हमारी उपलब्धियां</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className={`${stat.color} mb-2 flex justify-center`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="text-2xl font-bold" data-testid={`text-stat-${index}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>हमारा मिशन</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                प्रत्येक भारतीय को सत्य, निष्पक्ष और समय पर समाचार प्रदान करना। 
                हम समाज के हर वर्ग तक पहुंचने और लोकतंत्र को मजबूत बनाने के लिए 
                जानकारी का सही उपयोग करने में विश्वास करते हैं।
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>हमारा विजन</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                भारत का सबसे विश्वसनीय और प्रभावशाली समाचार प्लेटफॉर्म बनना। 
                डिजिटल क्रांति के इस दौर में पत्रकारिता के उच्च मानदंडों को 
                बनाए रखते हुए नई पीढ़ी तक पहुंचना।
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center">हमारे मूल्य</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="mb-4 flex justify-center">
                      <Icon className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Team */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center">हमारी टीम</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1" data-testid={`text-team-name-${index}`}>
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Services */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center">हमारी सेवाएं</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">निःशुल्क सेवाएं</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• दैनिक समाचार और अपडेट</li>
                  <li>• राष्ट्रीय और अंतर्राष्ट्रीय समाचार</li>
                  <li>• खेल और मनोरंजन समाचार</li>
                  <li>• व्यापार और अर्थव्यवस्था</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">प्रीमियम सेवाएं</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• डिजिटल ई-पेपर</li>
                  <li>• विशेष लेख और विश्लेषण</li>
                  <li>• लाइव न्यूज अलर्ट</li>
                  <li>• ऑफलाइन रीडिंग सुविधा</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">कंपनी विवरण</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-6 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">कंपनी का नाम</h4>
                  <p className="text-muted-foreground">AN NEXT MEDIA NETWORK PRIVATE LIMITED</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">स्थापना</h4>
                  <p className="text-muted-foreground">2014</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">मुख्यालय</h4>
                  <p className="text-muted-foreground">नई दिल्ली, भारत</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">संपर्क</h4>
                  <p className="text-muted-foreground">info@ghartak.news</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}