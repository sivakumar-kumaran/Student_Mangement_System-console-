import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Wifi, Sun, Users, Monitor } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const Interview = () => {
  const preChecks = [
    {
      icon: Wifi,
      title: "Internet Connection",
      description: "Stable internet required for smooth interview",
      status: "checking"
    },
    {
      icon: Sun,
      title: "Background & Lighting",
      description: "Well-lit environment with professional background",
      status: "checking"
    },
    {
      icon: Users,
      title: "Dress Code",
      description: "Professional attire recommended",
      status: "checking"
    },
    {
      icon: Monitor,
      title: "Tab Switching",
      description: "Stay focused - tab switching will be monitored",
      status: "warning"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Badge className="bg-accent text-accent-foreground">
            AI-Powered Interview
          </Badge>
          <h1 className="font-heading font-bold text-4xl md:text-5xl">
            AI Interview{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Setup
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Complete the pre-interview checks before starting your AI mock interview
          </p>
        </div>

        {/* Important Notice */}
        <Alert className="border-accent/50 bg-accent/10">
          <AlertCircle className="h-5 w-5 text-accent" />
          <AlertTitle className="font-heading font-semibold text-lg">Important Guidelines</AlertTitle>
          <AlertDescription className="space-y-2 mt-2">
            <p>• You will receive <strong>2 warnings</strong> for tab switching</p>
            <p>• After 2 warnings, the interview will automatically stop</p>
            <p>• You'll get <strong>5 seconds of feedback</strong> after each question</p>
            <p>• Stay focused and maintain eye contact with the camera</p>
          </AlertDescription>
        </Alert>

        {/* Pre-Interview Checks */}
        <Card className="glass-effect shadow-card border-0">
          <CardHeader>
            <CardTitle className="font-heading text-2xl">Pre-Interview Checklist</CardTitle>
            <CardDescription>
              Ensure all requirements are met before starting
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {preChecks.map((check, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  check.status === 'warning' ? 'bg-accent/20' : 'bg-primary/20'
                }`}>
                  <check.icon className={`h-6 w-6 ${
                    check.status === 'warning' ? 'text-accent' : 'text-primary'
                  }`} />
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-semibold">{check.title}</h3>
                  <p className="text-sm text-muted-foreground">{check.description}</p>
                </div>
                <Badge variant={check.status === 'warning' ? 'secondary' : 'outline'}>
                  {check.status === 'warning' ? 'Important' : 'Checking'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Coming Soon Notice */}
        <Card className="glass-effect shadow-glow border-0">
          <div className="absolute inset-0 gradient-hero opacity-10 rounded-lg"></div>
          <CardContent className="p-12 text-center space-y-6 relative z-10">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-glow mx-auto">
              <AlertCircle className="h-10 w-10 text-white" />
            </div>
            <div className="space-y-2">
              <h3 className="font-heading font-bold text-3xl">AI Interview Coming Soon</h3>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                The AI-powered interview feature is currently in development. 
                This will require backend integration with Lovable Cloud.
              </p>
            </div>
            <div className="pt-4">
              <Badge variant="secondary" className="text-base px-4 py-2">
                Feature in Development
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6 space-y-3">
              <h4 className="font-heading font-semibold text-lg">Real-time Analysis</h4>
              <p className="text-sm text-muted-foreground">
                AI analyzes your responses in real-time and provides instant feedback after each answer
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6 space-y-3">
              <h4 className="font-heading font-semibold text-lg">Smart Monitoring</h4>
              <p className="text-sm text-muted-foreground">
                Advanced tab-switching detection ensures focused practice sessions
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6 space-y-3">
              <h4 className="font-heading font-semibold text-lg">Adaptive Questions</h4>
              <p className="text-sm text-muted-foreground">
                AI adjusts question difficulty based on your performance
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6 space-y-3">
              <h4 className="font-heading font-semibold text-lg">Detailed Reports</h4>
              <p className="text-sm text-muted-foreground">
                Comprehensive feedback and improvement suggestions after each session
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Interview;
