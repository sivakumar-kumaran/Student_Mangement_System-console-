import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, BookOpen, CheckCircle } from "lucide-react";

const Practice = () => {
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null);

  const courses = [
    {
      id: 1,
      name: "MERN Stack",
      description: "MongoDB, Express.js, React, Node.js",
      color: "from-blue-500 to-cyan-500",
      questions: [
        "What is Node.js and what are its advantages?",
        "Explain the concept of middleware in Express.js",
        "What are React hooks and why are they useful?",
        "How does MongoDB differ from SQL databases?",
        "Explain the event loop in Node.js",
        "What is JSX and why is it used in React?",
        "Describe RESTful API design principles",
        "What is the Virtual DOM in React?",
        "How do you handle asynchronous operations in Node.js?",
        "Explain the concept of state management in React"
      ]
    },
    {
      id: 2,
      name: "Data Science",
      description: "Python, Machine Learning, Statistics",
      color: "from-purple-500 to-pink-500",
      questions: [
        "What is the difference between supervised and unsupervised learning?",
        "Explain the concept of overfitting and how to prevent it",
        "What is the purpose of cross-validation?",
        "Describe the differences between classification and regression",
        "What is feature engineering and why is it important?",
        "Explain the bias-variance tradeoff",
        "What are the key metrics for evaluating ML models?",
        "Describe the k-means clustering algorithm",
        "What is regularization in machine learning?",
        "Explain the concept of gradient descent"
      ]
    },
    {
      id: 3,
      name: "Java Full Stack",
      description: "Java, Spring Boot, JPA, REST APIs",
      color: "from-orange-500 to-red-500",
      questions: [
        "What are the main features of Java?",
        "Explain the concept of Object-Oriented Programming",
        "What is Spring Boot and its advantages?",
        "Describe the difference between JPA and Hibernate",
        "What is dependency injection in Spring?",
        "Explain the MVC architecture pattern",
        "What are RESTful web services?",
        "Describe the Spring Bean lifecycle",
        "What is the purpose of annotations in Spring?",
        "Explain exception handling in Java"
      ]
    },
    {
      id: 4,
      name: "Python & Django",
      description: "Python, Django Framework, REST APIs",
      color: "from-green-500 to-emerald-500",
      questions: [
        "What is Django and what are its key features?",
        "Explain the MVT architecture in Django",
        "What are Django models and how do they work?",
        "Describe the Django ORM and its advantages",
        "What is middleware in Django?",
        "Explain Django's template system",
        "What are Django views and URL routing?",
        "Describe authentication in Django",
        "What is Django REST Framework?",
        "Explain Django's migration system"
      ]
    },
  ];

  const toggleCourse = (courseId: number) => {
    setExpandedCourse(expandedCourse === courseId ? null : courseId);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl">
            Practice{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Questions
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select a course to view important interview questions and start practicing
          </p>
        </div>

        {/* Courses Grid */}
        <div className="max-w-4xl mx-auto space-y-4">
          {courses.map((course, index) => (
            <Card 
              key={course.id} 
              className="glass-effect shadow-card border-0 overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`h-1.5 bg-gradient-to-r ${course.color}`}></div>
              
              <CardHeader 
                className="cursor-pointer hover:bg-muted/30 transition-colors"
                onClick={() => toggleCourse(course.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${course.color} flex items-center justify-center shadow-glow`}>
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="font-heading text-2xl">{course.name}</CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">
                      {course.questions.length} Questions
                    </Badge>
                    {expandedCourse === course.id ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>

              {expandedCourse === course.id && (
                <CardContent className="pt-0 animate-fade-in">
                  <div className="space-y-2 pl-16">
                    {course.questions.map((question, qIndex) => (
                      <div 
                        key={qIndex}
                        className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="mt-0.5">
                          <CheckCircle className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">
                            <span className="text-muted-foreground mr-2">{qIndex + 1}.</span>
                            {question}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="glass-effect shadow-glow border-0 max-w-4xl mx-auto">
          <CardContent className="p-8 text-center space-y-4">
            <h3 className="font-heading font-bold text-2xl">
              Ready to Test Your Skills?
            </h3>
            <p className="text-muted-foreground">
              Start an AI-powered mock interview to practice with real-time feedback
            </p>
            <Button className="gradient-primary text-white shadow-glow hover:opacity-90 transition-opacity">
              Start AI Interview
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Practice;
