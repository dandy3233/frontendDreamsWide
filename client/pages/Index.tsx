import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Briefcase, 
  Globe, 
  BookOpen, 
  Star, 
  MapPin, 
  Calendar,
  Users,
  TrendingUp,
  Clock,
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const featuredJobs = [
    {
      id: 1,
      title: "Senior Software Developer",
      company: "Ethiopian Airlines",
      location: "Addis Ababa",
      type: "Full-time",
      salary: "ETB 25,000 - 35,000",
      verified: true,
      postedDays: 2,
      category: "NJO"
    },
    {
      id: 2,
      title: "Banking Operations Manager",
      company: "Commercial Bank of Ethiopia",
      location: "Addis Ababa",
      type: "Full-time",
      salary: "ETB 30,000 - 45,000",
      verified: true,
      postedDays: 1,
      category: "Banks"
    },
    {
      id: 3,
      title: "Airport Security Officer",
      company: "Ethiopian Airports Enterprise",
      location: "Bole International Airport",
      type: "Full-time",
      salary: "ETB 15,000 - 20,000",
      verified: true,
      postedDays: 3,
      category: "Airports"
    }
  ];

  const featuredCulture = [
    {
      id: 1,
      title: "Timkat Festival 2024: A Celebration of Faith and Tradition",
      excerpt: "Discover the rich traditions and cultural significance of Ethiopia's most important religious celebration.",
      image: "/placeholder.svg",
      readTime: "5 min read",
      category: "Festivals"
    },
    {
      id: 2,
      title: "The Ancient Rock Churches of Lalibela",
      excerpt: "Explore the architectural marvels and spiritual significance of these UNESCO World Heritage sites.",
      image: "/placeholder.svg",
      readTime: "8 min read",
      category: "History"
    }
  ];

  const stats = [
    { label: "Active Job Listings", value: "2,847", icon: Briefcase },
    { label: "Trusted Employers", value: "156", icon: CheckCircle },
    { label: "Success Stories", value: "4,293", icon: Users },
    { label: "Daily Updates", value: "50+", icon: TrendingUp }
  ];

  const jobCategories = [
    { name: "NJO Jobs", count: 342, color: "bg-ethiopian-green-500" },
    { name: "Banking", count: 158, color: "bg-ethiopian-yellow-500" },
    { name: "Airlines", count: 89, color: "bg-ethiopian-red-500" },
    { name: "Government", count: 276, color: "bg-ethiopian-green-600" },
    { name: "NGO & International", count: 193, color: "bg-ethiopian-yellow-600" },
    { name: "City Administration", count: 124, color: "bg-ethiopian-red-600" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-ethiopian-green-50 to-ethiopian-yellow-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Jobs • Culture • History
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Daily Updates from Ethiopia
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Ethiopia's leading hub for verified job opportunities and cultural knowledge. 
              Connect with trusted employers and celebrate our rich heritage.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-ethiopian-green-500 hover:bg-ethiopian-green-600">
                <Link to="/jobs">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Browse Jobs
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-ethiopian-yellow-500 text-ethiopian-yellow-700 hover:bg-ethiopian-yellow-50">
                <Link to="/culture">
                  <Globe className="mr-2 h-5 w-5" />
                  Explore Culture
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-ethiopian-red-500 text-ethiopian-red-700 hover:bg-ethiopian-red-50">
                <Link to="/history">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Learn History
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Latest Job Opportunities</h2>
            <p className="text-lg text-muted-foreground">Verified positions from trusted Ethiopian employers</p>
          </div>
          
          <div className="grid gap-6 mb-8">
            {featuredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
                        {job.verified && (
                          <Badge variant="secondary" className="bg-ethiopian-green-100 text-ethiopian-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-lg text-muted-foreground mb-2">{job.company}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.postedDays} days ago
                        </div>
                        <Badge variant="outline">{job.category}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-foreground mb-2">{job.salary}</p>
                      <p className="text-sm text-muted-foreground mb-4">{job.type}</p>
                      <Button asChild className="bg-ethiopian-green-500 hover:bg-ethiopian-green-600">
                        <Link to="/jobs">View All Jobs</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/jobs">View All Job Listings</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Browse by Category</h2>
            <p className="text-lg text-muted-foreground">Find opportunities in key Ethiopian sectors</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {jobCategories.map((category, index) => (
              <Link key={index} to={`/jobs?category=${encodeURIComponent(category.name)}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 ${category.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count} positions</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cultural Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Cultural Highlights</h2>
            <p className="text-lg text-muted-foreground">Celebrate Ethiopia's rich heritage and traditions</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {featuredCulture.map((article) => (
              <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span className="text-sm text-muted-foreground">{article.readTime}</span>
                  </div>
                  <CardTitle className="text-xl leading-tight">{article.title}</CardTitle>
                  <CardDescription className="text-base">{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/culture">Explore Culture</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/culture">Explore All Cultural Content</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-ethiopian-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Quick Access</h2>
            <p className="text-lg text-muted-foreground">Jump to what you're looking for</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <Briefcase className="h-12 w-12 text-ethiopian-green-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Job Vacancies</h3>
                <p className="text-sm text-muted-foreground mb-4">Browse latest opportunities from verified employers</p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/jobs">View Jobs</Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <Globe className="h-12 w-12 text-ethiopian-yellow-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Cultural Content</h3>
                <p className="text-sm text-muted-foreground mb-4">Discover traditions, festivals, and local events</p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/culture">Explore Culture</Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <BookOpen className="h-12 w-12 text-ethiopian-red-500 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Historical Posts</h3>
                <p className="text-sm text-muted-foreground mb-4">Learn about Ethiopia's fascinating history and heritage</p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/history">Learn History</Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <Star className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">News & Updates</h3>
                <p className="text-sm text-muted-foreground mb-4">Stay informed with the latest announcements</p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/news">Read News</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
