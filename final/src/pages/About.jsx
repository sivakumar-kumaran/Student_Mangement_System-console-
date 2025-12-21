import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Award, Zap } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower students with the confidence and skills needed to excel in technical interviews through AI-powered practice."
    },
    {
      icon: Users,
      title: "Student-Focused",
      description: "Built by students, for students. We understand the challenges and provide personalized learning experiences."
    },
    {
      icon: Award,
      title: "Quality Content",
      description: "Curated interview questions from top companies and experienced professionals in the industry."
    },
    {
      icon: Zap,
      title: "Real-time Feedback",
      description: "Get instant AI-powered feedback on your answers, helping you improve with every practice session."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <h1 className="font-heading font-bold text-5xl md:text-6xl">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MockInterview
            </span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We're on a mission to help students ace their placement interviews with confidence
            through AI-powered mock interviews and comprehensive practice resources.
          </p>
        </div>

        {/* Story Section */}
        <Card className="glass-effect shadow-card border-0 max-w-4xl mx-auto">
          <CardContent className="p-8 md:p-12 space-y-6">
            <h2 className="font-heading font-bold text-3xl text-center mb-8">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                MockInterview was born from a simple observation: students struggle with interview
                preparation not because they lack knowledge, but because they lack practice in a
                realistic interview environment.
              </p>
              <p>
                We created an AI-powered platform that simulates real interview scenarios, providing
                instant feedback and personalized improvement suggestions. Our goal is to bridge the
                gap between academic knowledge and interview readiness.
              </p>
              <p>
                Today, thousands of students use MockInterview to prepare for their dream jobs,
                building confidence and improving their interview skills one practice session at a time.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Values Grid */}
        <div className="space-y-8">
          <h2 className="font-heading font-bold text-4xl text-center">
            What We{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Stand For
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card 
                key={index}
                className="glass-effect shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2 border-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                    <value.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-heading font-semibold text-2xl">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <Card className="glass-effect shadow-glow border-0 max-w-4xl mx-auto">
          <div className="absolute inset-0 gradient-hero opacity-10 rounded-lg"></div>
          <CardContent className="p-12 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <p className="font-heading font-bold text-5xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  10K+
                </p>
                <p className="text-muted-foreground font-medium">Students Helped</p>
              </div>
              <div className="space-y-2">
                <p className="font-heading font-bold text-5xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  50K+
                </p>
                <p className="text-muted-foreground font-medium">Mock Interviews</p>
              </div>
              <div className="space-y-2">
                <p className="font-heading font-bold text-5xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  85%
                </p>
                <p className="text-muted-foreground font-medium">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;
