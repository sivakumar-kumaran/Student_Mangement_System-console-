import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  Award, 
  Target,
  ArrowRight,
  Clock
} from "lucide-react";

const Dashboard = () => {
  // Mock data - will be replaced with real data from backend
  const userStats = {
    name: "John Doe",
    email: "john.doe@example.com",
    interviewsCompleted: 12,
    averageScore: 78,
    currentStreak: 5,
    totalPracticeHours: 24
  };

  const enrolledCourses = [
    { id: 1, name: "MERN Stack", progress: 65, color: "from-blue-500 to-cyan-500" },
    { id: 2, name: "Data Science", progress: 40, color: "from-purple-500 to-pink-500" },
    { id: 3, name: "Java Full Stack", progress: 85, color: "from-orange-500 to-red-500" },
  ];

  const upcomingInterviews = [
    { id: 1, course: "MERN Stack", date: "2025-10-15", time: "10:00 AM", type: "AI Mock" },
    { id: 2, course: "Data Science", date: "2025-10-16", time: "2:00 PM", type: "Practice" },
  ];

  const recentActivity = [
    { id: 1, action: "Completed MERN Stack Interview", score: 82, date: "2 hours ago" },
    { id: 2, action: "Practiced Data Science Questions", score: 75, date: "1 day ago" },
    { id: 3, action: "Completed Java Full Stack Interview", score: 88, date: "2 days ago" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="font-heading font-bold text-4xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {userStats.name}
              </span>
            </h1>
            <p className="text-muted-foreground">Track your progress and continue learning</p>
          </div>
          <Link to="/interview">
            <Button className="gradient-primary text-white shadow-glow hover:opacity-90 transition-opacity">
              Start AI Interview <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Interviews</p>
                  <p className="text-2xl font-bold">{userStats.interviewsCompleted}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg Score</p>
                  <p className="text-2xl font-bold">{userStats.averageScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                  <p className="text-2xl font-bold">{userStats.currentStreak} days</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-card border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Practice Hours</p>
                  <p className="text-2xl font-bold">{userStats.totalPracticeHours}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enrolled Courses */}
          <div className="lg:col-span-2">
            <Card className="glass-effect shadow-card border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-heading text-2xl">My Courses</CardTitle>
                    <CardDescription>Your learning progress</CardDescription>
                  </div>
                  <Link to="/practice">
                    <Button variant="ghost" size="sm">
                      View All <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${course.color} flex items-center justify-center`}>
                          <BookOpen className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">{course.name}</p>
                          <p className="text-sm text-muted-foreground">{course.progress}% complete</p>
                        </div>
                      </div>
                      <Link to="/practice">
                        <Button size="sm" variant="outline">Continue</Button>
                      </Link>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="glass-effect shadow-card border-0 mt-6">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">Recent Activity</CardTitle>
                <CardDescription>Your latest practice sessions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div className="space-y-1">
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.date}</p>
                    </div>
                    <Badge className="bg-primary text-primary-foreground">
                      {activity.score}%
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Profile Card */}
            <Card className="glass-effect shadow-card border-0">
              <CardHeader>
                <CardTitle className="font-heading text-xl">Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white text-2xl font-bold">
                    {userStats.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{userStats.name}</p>
                    <p className="text-sm text-muted-foreground">{userStats.email}</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  <User className="mr-2 h-4 w-4" /> Edit Profile
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Interviews */}
            <Card className="glass-effect shadow-card border-0">
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  <Calendar className="inline mr-2 h-5 w-5" />
                  Upcoming
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingInterviews.map((interview) => (
                  <div key={interview.id} className="p-4 rounded-lg bg-muted/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{interview.course}</p>
                      <Badge variant="outline">{interview.type}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {interview.date} at {interview.time}
                    </p>
                  </div>
                ))}
                <Link to="/interview">
                  <Button className="w-full gradient-primary text-white">
                    Schedule New <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
