import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Brain, Target, TrendingUp, Video, CheckCircle, Zap } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Interviews",
      description: "Experience realistic interviews with advanced AI that adapts to your responses"
    },
    {
      icon: Target,
      title: "Targeted Practice",
      description: "Practice specific courses with curated interview questions for each domain"
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description: "Monitor your improvement with detailed analytics and performance tracking"
    },
    {
      icon: Video,
      title: "Real-time Feedback",
      description: "Get instant feedback on your answers and presentation skills"
    }
  ];

  const courses = [
    { name: "MERN Stack", color: "from-blue-500 to-cyan-500" },
    { name: "Data Science", color: "from-purple-500 to-pink-500" },
    { name: "Java Full Stack", color: "from-orange-500 to-red-500" },
    { name: "Python & Django", color: "from-green-500 to-emerald-500" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        <div className="absolute inset-0 gradient-hero opacity-10"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                🚀 Your Interview Success Partner
              </span>
            </div>
            
            <h1 className="font-heading font-bold text-5xl md:text-7xl leading-tight">
              Master Your{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Interview Skills
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Practice with AI-powered mock interviews, get instant feedback, and land your dream job with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link to="/login">
                <Button size="lg" className="gradient-primary text-white shadow-glow hover:opacity-90 transition-opacity text-lg px-8 h-14">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/practice">
                <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 h-14">
                  Explore Practice <Zap className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Real-time Feedback</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Progress Tracking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                MockInterview
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to excel in your interviews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="glass-effect shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2 border-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl">
              Popular{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Courses
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Practice interviews for your specific domain
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {courses.map((course, index) => (
              <Link to="/practice" key={index}>
                <Card className="glass-effect shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2 border-0 overflow-hidden group">
                  <div className={`h-2 bg-gradient-to-r ${course.color}`}></div>
                  <CardContent className="p-6">
                    <h3 className="font-heading font-semibold text-xl text-center group-hover:text-primary transition-colors">
                      {course.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <Card className="glass-effect shadow-glow border-0 overflow-hidden">
            <div className="absolute inset-0 gradient-hero opacity-10"></div>
            <CardContent className="p-12 md:p-16 text-center space-y-6 relative z-10">
              <h2 className="font-heading font-bold text-4xl md:text-5xl">
                Ready to Start Your{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Journey?
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join thousands of students who have improved their interview skills
              </p>
              <Link to="/login">
                <Button size="lg" className="gradient-primary text-white shadow-glow hover:opacity-90 transition-opacity text-lg px-8 h-14 mt-4">
                  Start Practicing Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
