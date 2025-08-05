import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle,
  Filter,
  Star,
  Users,
  Calendar,
  ExternalLink,
  Building2,
  Globe,
  Heart,
  Share2
} from "lucide-react";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  salary: string;
  category: string;
  description: string;
  requirements: string[];
  verified: boolean;
  postedDays: number;
  deadline: string;
  applicants: number;
  featured: boolean;
  remote: boolean;
  logo?: string;
  logoFallback?: string;
}

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [salaryRange, setSalaryRange] = useState<string>("all");
  const [showOnlyVerified, setShowOnlyVerified] = useState(false);
  const [showOnlyRemote, setShowOnlyRemote] = useState(false);
  const [sortBy, setSortBy] = useState<string>("newest");
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set());

  const categories = [
    { value: "all", label: "All Categories", count: 847 },
    { value: "njo", label: "NJO Jobs", count: 142 },
    { value: "banking", label: "Banking & Finance", count: 89 },
    { value: "airlines", label: "Ethiopian Airlines", count: 34 },
    { value: "airports", label: "Airports Enterprise", count: 28 },
    { value: "government", label: "Government", count: 156 },
    { value: "city-admin", label: "City Administration", count: 67 },
    { value: "ngo", label: "NGO & International", count: 93 },
    { value: "education", label: "Education", count: 78 },
    { value: "healthcare", label: "Healthcare", count: 65 },
    { value: "technology", label: "Technology", count: 45 },
    { value: "engineering", label: "Engineering", count: 50 }
  ];

  const locations = [
    { value: "all", label: "All Locations" },
    { value: "addis-ababa", label: "Addis Ababa" },
    { value: "dire-dawa", label: "Dire Dawa" },
    { value: "mekelle", label: "Mekelle" },
    { value: "bahir-dar", label: "Bahir Dar" },
    { value: "hawassa", label: "Hawassa" },
    { value: "adama", label: "Adama" },
    { value: "jimma", label: "Jimma" },
    { value: "gondar", label: "Gondar" },
    { value: "multiple", label: "Multiple Locations" },
    { value: "remote", label: "Remote" }
  ];

  const jobTypes = [
    { value: "all", label: "All Types" },
    { value: "Full-time", label: "Full-time" },
    { value: "Part-time", label: "Part-time" },
    { value: "Contract", label: "Contract" },
    { value: "Internship", label: "Internship" }
  ];

  const salaryRanges = [
    { value: "all", label: "All Salaries" },
    { value: "0-10000", label: "ETB 0 - 10,000" },
    { value: "10000-20000", label: "ETB 10,000 - 20,000" },
    { value: "20000-30000", label: "ETB 20,000 - 30,000" },
    { value: "30000-50000", label: "ETB 30,000 - 50,000" },
    { value: "50000+", label: "ETB 50,000+" }
  ];

  const jobs: Job[] = [
    {
      id: 1,
      title: "Senior Software Developer",
      company: "Ethiopian Airlines",
      location: "Addis Ababa",
      type: "Full-time",
      salary: "ETB 25,000 - 35,000",
      category: "airlines",
      description: "We are seeking a Senior Software Developer to join our IT team and help modernize our airline systems.",
      requirements: ["Bachelor's degree in Computer Science", "5+ years of experience", "React, Node.js, Python", "Database design experience"],
      verified: true,
      postedDays: 2,
      deadline: "2024-02-15",
      applicants: 45,
      featured: true,
      remote: false,
      logo: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=120&h=120&fit=crop&crop=center",
      logoFallback: "ET"
    },
    {
      id: 2,
      title: "Banking Operations Manager",
      company: "Commercial Bank of Ethiopia",
      location: "Addis Ababa",
      type: "Full-time",
      salary: "ETB 30,000 - 45,000",
      category: "banking",
      description: "Lead banking operations and ensure efficient customer service delivery across our branch network.",
      requirements: ["Bachelor's in Finance/Banking", "7+ years banking experience", "Management experience", "Strong analytical skills"],
      verified: true,
      postedDays: 1,
      deadline: "2024-02-20",
      applicants: 67,
      featured: true,
      remote: false,
      logo: "https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=120&h=120&fit=crop&crop=center",
      logoFallback: "CB"
    },
    {
      id: 3,
      title: "Airport Security Officer",
      company: "Ethiopian Airports Enterprise",
      location: "Bole International Airport",
      type: "Full-time",
      salary: "ETB 15,000 - 20,000",
      category: "airports",
      description: "Ensure airport security and safety protocols are maintained at all times.",
      requirements: ["High school diploma", "Security training certification", "Physical fitness", "Background check clearance"],
      verified: true,
      postedDays: 3,
      deadline: "2024-02-10",
      applicants: 123,
      featured: false,
      remote: false,
      logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=120&h=120&fit=crop&crop=center",
      logoFallback: "EA"
    },
    {
      id: 4,
      title: "Data Analyst",
      company: "Ministry of Health",
      location: "Addis Ababa",
      type: "Full-time",
      salary: "ETB 18,000 - 25,000",
      category: "government",
      description: "Analyze health data to support evidence-based policy making and program planning.",
      requirements: ["Bachelor's in Statistics/Data Science", "R/Python programming", "Data visualization tools", "Public health knowledge"],
      verified: true,
      postedDays: 4,
      deadline: "2024-02-25",
      applicants: 89,
      featured: false,
      remote: true,
      logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=120&h=120&fit=crop&crop=center",
      logoFallback: "MH"
    },
    {
      id: 5,
      title: "Project Manager",
      company: "World Vision Ethiopia",
      location: "Multiple Locations",
      type: "Full-time",
      salary: "ETB 35,000 - 50,000",
      category: "ngo",
      description: "Manage development projects focused on child welfare and community development.",
      requirements: ["Master's in Development Studies", "PMP certification preferred", "5+ years project management", "Field work experience"],
      verified: true,
      postedDays: 5,
      deadline: "2024-03-01",
      applicants: 34,
      featured: true,
      remote: false,
      logo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=120&h=120&fit=crop&crop=center",
      logoFallback: "WV"
    },
    {
      id: 6,
      title: "English Teacher",
      company: "International Community School",
      location: "Addis Ababa",
      type: "Full-time",
      salary: "ETB 20,000 - 28,000",
      category: "education",
      description: "Teach English to international students in grades 6-12 using modern pedagogical approaches.",
      requirements: ["Bachelor's in English/Education", "Teaching certification", "2+ years experience", "Native/near-native English"],
      verified: true,
      postedDays: 6,
      deadline: "2024-02-18",
      applicants: 56,
      featured: false,
      remote: false,
      logo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=120&fit=crop&crop=center",
      logoFallback: "IC"
    },
    {
      id: 7,
      title: "Mechanical Engineer",
      company: "Ethiopian Electric Power",
      location: "Dire Dawa",
      type: "Full-time",
      salary: "ETB 22,000 - 32,000",
      category: "engineering",
      description: "Design and maintain power generation equipment and infrastructure.",
      requirements: ["Bachelor's in Mechanical Engineering", "Professional license", "Power systems knowledge", "CAD software proficiency"],
      verified: true,
      postedDays: 7,
      deadline: "2024-02-28",
      applicants: 78,
      featured: false,
      remote: false,
      logo: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=120&h=120&fit=crop&crop=center",
      logoFallback: "EP"
    },
    {
      id: 8,
      title: "Digital Marketing Specialist",
      company: "Dashen Bank",
      location: "Addis Ababa",
      type: "Contract",
      salary: "ETB 16,000 - 22,000",
      category: "banking",
      description: "Develop and execute digital marketing campaigns to promote our banking services.",
      requirements: ["Bachelor's in Marketing", "Google Ads certified", "Social media management", "Analytics tools experience"],
      verified: true,
      postedDays: 8,
      deadline: "2024-02-12",
      applicants: 92,
      featured: false,
      remote: true,
      logo: "https://images.unsplash.com/photo-1486312338219-ce68e2c6b696?w=120&h=120&fit=crop&crop=center",
      logoFallback: "DB"
    }
  ];

  const filteredJobs = useMemo(() => {
    let filtered = jobs.filter(job => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!job.title.toLowerCase().includes(query) && 
            !job.company.toLowerCase().includes(query) &&
            !job.description.toLowerCase().includes(query)) {
          return false;
        }
      }

      // Category filter
      if (selectedCategory !== "all" && job.category !== selectedCategory) {
        return false;
      }

      // Location filter
      if (selectedLocation !== "all") {
        const jobLocation = job.location.toLowerCase().replace(/\s+/g, "-");
        if (selectedLocation === "remote" && !job.remote) return false;
        if (selectedLocation !== "remote" && selectedLocation !== jobLocation && job.location !== "Multiple Locations") {
          return false;
        }
      }

      // Type filter
      if (selectedType !== "all" && job.type !== selectedType) {
        return false;
      }

      // Salary filter
      if (salaryRange !== "all") {
        const salaryNum = parseInt(job.salary.split(" ")[1].replace(",", ""));
        const [min, max] = salaryRange.split("-").map(s => parseInt(s));
        if (salaryRange === "50000+" && salaryNum < 50000) return false;
        if (salaryRange !== "50000+" && (salaryNum < min || salaryNum > max)) return false;
      }

      // Verified filter
      if (showOnlyVerified && !job.verified) {
        return false;
      }

      // Remote filter
      if (showOnlyRemote && !job.remote) {
        return false;
      }

      return true;
    });

    // Sort jobs
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => a.postedDays - b.postedDays);
        break;
      case "oldest":
        filtered.sort((a, b) => b.postedDays - a.postedDays);
        break;
      case "salary-high":
        filtered.sort((a, b) => {
          const salaryA = parseInt(a.salary.split(" - ")[1].split(" ")[1].replace(",", ""));
          const salaryB = parseInt(b.salary.split(" - ")[1].split(" ")[1].replace(",", ""));
          return salaryB - salaryA;
        });
        break;
      case "salary-low":
        filtered.sort((a, b) => {
          const salaryA = parseInt(a.salary.split(" - ")[0].split(" ")[1].replace(",", ""));
          const salaryB = parseInt(b.salary.split(" - ")[0].split(" ")[1].replace(",", ""));
          return salaryA - salaryB;
        });
        break;
      case "applicants":
        filtered.sort((a, b) => a.applicants - b.applicants);
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedLocation, selectedType, salaryRange, showOnlyVerified, showOnlyRemote, sortBy, jobs]);

  const toggleSaveJob = (jobId: number) => {
    const newSavedJobs = new Set(savedJobs);
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
    } else {
      newSavedJobs.add(jobId);
    }
    setSavedJobs(newSavedJobs);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-ethiopian-green-50 to-ethiopian-yellow-50 py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Job Vacancies</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your gateway to Ethiopia's best employment opportunities
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for jobs, companies, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg bg-background border-2"
              />
            </div>

            <div className="text-sm text-muted-foreground">
              Showing {filteredJobs.length} of {jobs.length} jobs
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Category Filter */}
                <div>
                  <label className="text-sm font-semibold mb-3 block">Category</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label} ({category.count})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location Filter */}
                <div>
                  <label className="text-sm font-semibold mb-3 block">Location</label>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(location => (
                        <SelectItem key={location.value} value={location.value}>
                          {location.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Job Type Filter */}
                <div>
                  <label className="text-sm font-semibold mb-3 block">Job Type</label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {jobTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Salary Range Filter */}
                <div>
                  <label className="text-sm font-semibold mb-3 block">Salary Range</label>
                  <Select value={salaryRange} onValueChange={setSalaryRange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {salaryRanges.map(range => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Additional Filters */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="verified"
                      checked={showOnlyVerified}
                      onCheckedChange={(checked) => setShowOnlyVerified(!!checked)}
                    />
                    <label htmlFor="verified" className="text-sm font-medium">
                      Verified employers only
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remote"
                      checked={showOnlyRemote}
                      onCheckedChange={(checked) => setShowOnlyRemote(!!checked)}
                    />
                    <label htmlFor="remote" className="text-sm font-medium">
                      Remote work available
                    </label>
                  </div>
                </div>

                {/* Clear Filters */}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedLocation("all");
                    setSelectedType("all");
                    setSalaryRange("all");
                    setShowOnlyVerified(false);
                    setShowOnlyRemote(false);
                  }}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Job Listings */}
          <div className="lg:col-span-3">
            {/* Sort Options */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Available Positions</h2>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                  <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                  <SelectItem value="applicants">Fewest Applicants</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Job Cards */}
            <div className="space-y-6">
              {filteredJobs.map((job) => (
                <Card key={job.id} className={`hover:shadow-lg transition-shadow ${job.featured ? 'border-ethiopian-yellow-300 bg-ethiopian-yellow-50/30' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
                          {job.featured && (
                            <Badge className="bg-ethiopian-yellow-500 text-white">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          {job.verified && (
                            <Badge variant="secondary" className="bg-ethiopian-green-100 text-ethiopian-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                          {job.remote && (
                            <Badge variant="outline">
                              <Globe className="w-3 h-3 mr-1" />
                              Remote
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-3 mb-2">
                          <Avatar className="h-10 w-10 border-2 border-ethiopian-green-200">
                            <AvatarImage src={job.logo} alt={`${job.company} logo`} />
                            <AvatarFallback className="bg-ethiopian-green-100 text-ethiopian-green-700 font-semibold">
                              {job.logoFallback}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-lg font-medium text-foreground">{job.company}</span>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {job.postedDays} days ago
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {job.applicants} applicants
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Deadline: {job.deadline}
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-4">{job.description}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          <Badge variant="outline">{job.type}</Badge>
                          <Badge variant="outline">{categories.find(c => c.value === job.category)?.label}</Badge>
                        </div>
                      </div>

                      <div className="ml-6 text-right">
                        <p className="text-xl font-semibold text-foreground mb-1">{job.salary}</p>
                        <p className="text-sm text-muted-foreground mb-4">per month</p>
                        
                        <div className="flex flex-col gap-2">
                          <Button className="bg-ethiopian-green-500 hover:bg-ethiopian-green-600">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Apply Now
                          </Button>
                          
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => toggleSaveJob(job.id)}
                              className={savedJobs.has(job.id) ? "bg-red-50 border-red-200" : ""}
                            >
                              <Heart className={`w-4 h-4 ${savedJobs.has(job.id) ? "fill-red-500 text-red-500" : ""}`} />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Share2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Requirements */}
                    <div>
                      <h4 className="font-semibold mb-2">Key Requirements:</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {job.requirements.slice(0, 3).map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                        {job.requirements.length > 3 && (
                          <li className="text-primary">+ {job.requirements.length - 3} more requirements</li>
                        )}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* No Results */}
            {filteredJobs.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <Briefcase className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your filters or search terms to find more opportunities.
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setSelectedLocation("all");
                      setSelectedType("all");
                      setSalaryRange("all");
                      setShowOnlyVerified(false);
                      setShowOnlyRemote(false);
                    }}
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Load More */}
            {filteredJobs.length > 0 && (
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  Load More Jobs
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
