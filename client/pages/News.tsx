import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  Heart,
  Share2,
  MessageCircle,
  BookOpen,
  Star,
  Trophy,
  Send,
  ChevronRight,
  ChevronDown,
  Globe,
  Crown,
  TreePine,
  Sparkles,
  Timer,
  ThumbsUp,
  Eye,
  Filter,
  Search,
  Play,
  Download,
  X,
  Plus,
  Bookmark,
  Share,
  CheckCircle,
  Bell,
  BellRing,
  AlertTriangle,
  Info,
  Megaphone,
  Building,
  GraduationCap,
  Briefcase,
  DollarSign,
  Calendar as CalendarIcon,
  Archive,
  Rss,
  Mail,
  ExternalLink,
  TrendingUp,
  Flag,
  Zap,
  FileText,
  Settings,
  Volume2
} from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  urgency: "low" | "medium" | "high" | "urgent";
  publishDate: string;
  deadline?: string;
  source: string;
  tags: string[];
  likes: number;
  comments: number;
  views: number;
  bookmarks: number;
  featured: boolean;
  image?: string;
  attachments?: string[];
  contactInfo?: {
    email?: string;
    phone?: string;
    website?: string;
  };
}

interface Opportunity {
  id: number;
  title: string;
  description: string;
  type: "scholarship" | "training" | "internship" | "job" | "grant";
  organization: string;
  location: string;
  deadline: string;
  requirements: string[];
  benefits: string[];
  applicationLink: string;
  amount?: string;
  duration?: string;
  category: string;
  likes: number;
  applications: number;
  views: number;
  featured: boolean;
  tags: string[];
}

interface Comment {
  id: number;
  itemId: number;
  itemType: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  avatar: string;
}

interface NotificationSettings {
  email: boolean;
  push: boolean;
  government: boolean;
  education: boolean;
  scholarships: boolean;
  internships: boolean;
  urgent: boolean;
  daily: boolean;
  weekly: boolean;
}

export default function News() {
  const [activeTab, setActiveTab] = useState("announcements");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedUrgency, setSelectedUrgency] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());
  const [likedComments, setLikedComments] = useState<Set<number>>(new Set());
  const [bookmarkedItems, setBookmarkedItems] = useState<Set<string>>(new Set());
  const [expandedNews, setExpandedNews] = useState<Set<number>>(new Set());
  const [showComments, setShowComments] = useState<string | null>(null);
  const [newComment, setNewComment] = useState("");
  const [emailSubscription, setEmailSubscription] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [notifications, setNotifications] = useState<NotificationSettings>({
    email: false,
    push: false,
    government: true,
    education: true,
    scholarships: true,
    internships: true,
    urgent: true,
    daily: false,
    weekly: true
  });
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      itemId: 1,
      itemType: "news",
      author: "Ministry Official",
      content: "This scholarship program represents our commitment to educational excellence. We encourage all qualified students to apply.",
      timestamp: "2 hours ago",
      likes: 15,
      avatar: "🏛️"
    },
    {
      id: 2,
      itemId: 2,
      itemType: "news",
      author: "University Student",
      content: "Thank you for this opportunity! The application process was straightforward and the information was very clear.",
      timestamp: "4 hours ago",
      likes: 8,
      avatar: "🎓"
    },
    {
      id: 3,
      itemId: 1,
      itemType: "opportunity",
      author: "Career Advisor",
      content: "This internship program offers excellent hands-on experience. I highly recommend it to recent graduates.",
      timestamp: "1 day ago",
      likes: 12,
      avatar: "💼"
    }
  ]);

  const [newsItems, setNewsItems] = useState<NewsItem[]>([
    {
      id: 1,
      title: "New National Scholarship Program Launched for STEM Students",
      content: `The Ministry of Education announces the launch of a comprehensive scholarship program aimed at supporting Ethiopian students pursuing Science, Technology, Engineering, and Mathematics (STEM) degrees at local and international universities.

This landmark initiative will provide full scholarships to 500 exceptional students annually, covering tuition fees, living expenses, and research allowances. The program is designed to address the growing demand for skilled professionals in Ethiopia's expanding technology and engineering sectors.

Key Features of the Program:
- Full tuition coverage for undergraduate and graduate STEM programs
- Monthly stipends of ETB 8,000 for living expenses
- Research grants up to ETB 50,000 for thesis projects
- Mentorship from industry professionals
- Guaranteed internship placements with leading Ethiopian companies
- Post-graduation employment assistance

The scholarship is open to Ethiopian citizens who have completed their high school education with excellent grades in mathematics and science subjects. Priority will be given to students from underserved regions and those demonstrating financial need.

Application Process:
Students must submit their applications through the Ministry of Education's online portal before the deadline. Required documents include academic transcripts, recommendation letters, a personal statement, and proof of Ethiopian citizenship.

The selection process will involve written examinations, interviews, and assessment of extracurricular activities. Selected candidates will be notified by email and SMS.

This initiative aligns with Ethiopia's Digital Ethiopia 2025 strategy and the government's commitment to building a knowledge-based economy. The program is expected to significantly boost the country's technological capabilities and innovation potential.

For more information and application forms, visit the Ministry of Education website or contact the scholarship office directly.`,
      excerpt: "Ministry of Education launches comprehensive STEM scholarship program providing full funding for 500 students annually with additional research grants and career support.",
      category: "education",
      urgency: "high",
      publishDate: "2024-01-20",
      deadline: "2024-03-15",
      source: "Ministry of Education",
      tags: ["Scholarship", "STEM", "Education", "University", "Research"],
      likes: 1847,
      comments: 234,
      views: 15678,
      bookmarks: 456,
      featured: true,
      contactInfo: {
        email: "scholarships@moe.gov.et",
        phone: "+251-11-155-0000",
        website: "www.moe.gov.et/scholarships"
      }
    },
    {
      id: 2,
      title: "Ethiopian Development Bank Announces Small Business Loan Program",
      content: `The Ethiopian Development Bank (EDB) has unveiled a new small business loan program designed to support micro, small, and medium enterprises (MSMEs) across the country. This initiative aims to boost economic growth and create employment opportunities for Ethiopian youth.

The program offers loans ranging from ETB 50,000 to ETB 2 million with competitive interest rates starting at 12% annually. The flexible repayment terms extend up to 7 years, making it accessible for entrepreneurs and small business owners.

Loan Features:
- Loan amounts: ETB 50,000 - ETB 2,000,000
- Interest rates: 12% - 15% per annum
- Repayment period: Up to 7 years
- Collateral requirements: Flexible based on business plan
- Processing time: 14-21 business days

Eligible businesses include agriculture, manufacturing, services, technology, and retail sectors. Priority will be given to women entrepreneurs, youth-led businesses, and enterprises in rural areas.

Application Requirements:
- Valid business license
- Detailed business plan
- Financial statements (for existing businesses)
- Collateral documentation
- Proof of Ethiopian citizenship

The bank will provide additional support through business development services, including training programs, mentorship, and market linkage assistance. This comprehensive approach ensures that borrowers have the necessary skills and knowledge to succeed.

To apply, visit any EDB branch or submit applications online through the bank's official website. The program is part of Ethiopia's broader economic development strategy aimed at achieving middle-income status by 2030.`,
      excerpt: "Ethiopian Development Bank launches new MSME loan program offering competitive rates and flexible terms to support small business growth and youth employment.",
      category: "economic",
      urgency: "medium",
      publishDate: "2024-01-18",
      deadline: "2024-04-30",
      source: "Ethiopian Development Bank",
      tags: ["Business", "Loans", "MSME", "Economy", "Youth"],
      likes: 923,
      comments: 156,
      views: 8934,
      bookmarks: 234,
      featured: true,
      contactInfo: {
        email: "loans@edb.gov.et",
        phone: "+251-11-551-7070",
        website: "www.edb.gov.et"
      }
    },
    {
      id: 3,
      title: "Digital Ethiopia Initiative Offers Free ICT Training Programs",
      content: `The Ministry of Innovation and Technology announces free Information and Communication Technology (ICT) training programs as part of the Digital Ethiopia 2025 initiative. These programs aim to equip Ethiopian citizens with essential digital skills for the modern economy.

The comprehensive training covers various areas including basic computer literacy, digital marketing, web development, mobile app development, and cybersecurity. Programs are designed for different skill levels, from complete beginners to advanced practitioners.

Training Programs Available:
- Basic Computer Literacy (4 weeks)
- Digital Marketing and E-commerce (6 weeks)
- Web Development Fundamentals (8 weeks)
- Mobile App Development (10 weeks)
- Cybersecurity Essentials (6 weeks)
- Data Analysis and Visualization (8 weeks)

All programs include hands-on practical sessions, real-world projects, and certification upon completion. Training materials are provided in Amharic and English to ensure accessibility for all participants.

Eligibility Criteria:
- Ethiopian citizenship
- Basic education completion (Grade 8 minimum)
- Commitment to attend all sessions
- Age between 18-35 years for priority enrollment

Training centers are established in major cities including Addis Ababa, Dire Dawa, Mekelle, Bahir Dar, Hawassa, and Adama. Remote learning options are also available for participants in other regions.

Upon completion, participants will receive internationally recognized certificates and job placement assistance. The program also provides networking opportunities with tech companies and startup incubators.

Registration is now open and will close on February 28, 2024. Interested individuals can register online or visit designated training centers for in-person registration.`,
      excerpt: "Ministry of Innovation and Technology offers free ICT training programs covering web development, digital marketing, and cybersecurity with job placement assistance.",
      category: "technology",
      urgency: "medium",
      publishDate: "2024-01-16",
      deadline: "2024-02-28",
      source: "Ministry of Innovation and Technology",
      tags: ["ICT", "Training", "Digital Skills", "Technology", "Certification"],
      likes: 1234,
      comments: 89,
      views: 12456,
      bookmarks: 345,
      featured: false,
      contactInfo: {
        email: "training@mint.gov.et",
        phone: "+251-11-510-0000",
        website: "www.mint.gov.et/training"
      }
    },
    {
      id: 4,
      title: "URGENT: COVID-19 Vaccination Campaign for Rural Communities",
      content: `The Ministry of Health announces an urgent COVID-19 vaccination campaign targeting rural communities across Ethiopia. Mobile vaccination units will be deployed to ensure vaccine access for all citizens regardless of location.

The campaign will run for six weeks, covering remote areas in all regional states. Vaccination is free and voluntary, with priority given to elderly individuals, pregnant women, and those with underlying health conditions.

Campaign Details:
- Duration: January 22 - March 5, 2024
- Target: Rural and remote communities
- Vaccines: WHO-approved COVID-19 vaccines
- Cost: Free for all participants
- Documentation: Vaccination cards provided

Mobile vaccination teams include qualified healthcare professionals, cold chain equipment, and necessary medical supplies. Community health workers will assist with registration and follow-up care.

Health and safety protocols will be strictly followed at all vaccination sites, including proper sanitation, social distancing, and use of personal protective equipment.

Citizens are encouraged to bring their identification documents and any previous vaccination records. Those with questions about vaccine safety or eligibility should consult with healthcare professionals at vaccination sites.

The campaign is part of Ethiopia's national vaccination strategy to achieve herd immunity and protect public health. Regular updates will be provided through local radio stations and community announcements.

For schedule information specific to your area, contact your local health office or listen to community radio announcements.`,
      excerpt: "Ministry of Health launches urgent COVID-19 vaccination campaign for rural communities using mobile units, providing free vaccines with priority for vulnerable populations.",
      category: "health",
      urgency: "urgent",
      publishDate: "2024-01-21",
      deadline: "2024-03-05",
      source: "Ministry of Health",
      tags: ["COVID-19", "Vaccination", "Health", "Rural", "Public Health"],
      likes: 2156,
      comments: 445,
      views: 23678,
      bookmarks: 678,
      featured: true,
      contactInfo: {
        email: "vaccination@moh.gov.et",
        phone: "+251-11-551-7011",
        website: "www.moh.gov.et"
      }
    },
    {
      id: 5,
      title: "African Union Internship Program Now Open for Ethiopian Students",
      content: `The African Union Commission announces the opening of its annual internship program for Ethiopian students and recent graduates. This prestigious program offers unique opportunities to gain experience in continental governance and diplomacy.

The six-month internship program provides hands-on experience in various AU departments including Political Affairs, Economic Development, Peace and Security, and Social Affairs. Interns will work alongside senior AU officials and contribute to important continental initiatives.

Program Benefits:
- Monthly stipend of USD 1,200
- Accommodation assistance in Addis Ababa
- Professional development workshops
- Networking with African leaders
- Certificate of completion
- Career guidance and mentorship

Eligible candidates must be Ethiopian citizens aged 21-30 with strong academic records in relevant fields. Proficiency in English and French is preferred, with knowledge of other African languages considered an advantage.

Application Requirements:
- Bachelor's degree minimum (Master's preferred)
- GPA of 3.5 or higher
- Two letters of recommendation
- Statement of purpose
- CV highlighting relevant experience

The application deadline is February 20, 2024, with internships beginning in June 2024. Selected candidates will be notified by April 15, 2024.

This program has launched the careers of many prominent African leaders and provides invaluable exposure to continental development issues. Past interns have gone on to work for international organizations, government agencies, and leading NGOs.

Applications must be submitted through the AU's online portal. Incomplete applications will not be considered.`,
      excerpt: "African Union opens prestigious internship program for Ethiopian students offering continental governance experience with monthly stipends and professional development.",
      category: "international",
      urgency: "high",
      publishDate: "2024-01-19",
      deadline: "2024-02-20",
      source: "African Union Commission",
      tags: ["Internship", "African Union", "Diplomacy", "International", "Career"],
      likes: 1567,
      comments: 234,
      views: 14523,
      bookmarks: 789,
      featured: true,
      contactInfo: {
        email: "internships@au.int",
        phone: "+251-11-551-7700",
        website: "au.int/internships"
      }
    },
    {
      id: 6,
      title: "New Tax Regulations for Small Businesses Effective February 1, 2024",
      content: `The Ethiopian Revenues and Customs Authority (ERCA) announces new tax regulations for small businesses that will take effect on February 1, 2024. These changes aim to simplify tax compliance and support business growth.

Key Changes:
- Simplified tax calculation methods
- Reduced documentation requirements
- Extended filing deadlines for micro businesses
- Digital tax payment options
- Reduced penalties for first-time violations

Businesses with annual turnover below ETB 500,000 will benefit from streamlined procedures and reduced tax rates. The new regulations also introduce incentives for businesses that maintain proper records and file taxes electronically.

Small businesses must register for the new system by January 31, 2024, to benefit from the simplified procedures. Training sessions will be conducted in major cities to help business owners understand the new requirements.

For more information, contact ERCA offices or visit their website for detailed guidelines and registration procedures.`,
      excerpt: "ERCA introduces simplified tax regulations for small businesses effective February 2024, featuring reduced rates and streamlined compliance procedures.",
      category: "taxation",
      urgency: "high",
      publishDate: "2024-01-17",
      deadline: "2024-01-31",
      source: "Ethiopian Revenues and Customs Authority",
      tags: ["Tax", "Business", "Regulations", "ERCA", "Compliance"],
      likes: 678,
      comments: 123,
      views: 9876,
      bookmarks: 234,
      featured: false,
      contactInfo: {
        email: "info@erca.gov.et",
        phone: "+251-11-551-8000",
        website: "www.erca.gov.et"
      }
    }
  ]);

  const [opportunities, setOpportunities] = useState<Opportunity[]>([
    {
      id: 1,
      title: "UN Women Ethiopia Graduate Internship Program",
      description: "Join UN Women Ethiopia as a graduate intern and contribute to gender equality and women empowerment initiatives across the country.",
      type: "internship",
      organization: "UN Women Ethiopia",
      location: "Addis Ababa",
      deadline: "2024-02-15",
      requirements: [
        "Bachelor's degree in relevant field",
        "Strong English communication skills",
        "Interest in gender equality and human rights",
        "Computer literacy (MS Office Suite)",
        "Ethiopian citizenship or legal residency"
      ],
      benefits: [
        "Monthly stipend of USD 800",
        "Professional development training",
        "Networking opportunities",
        "Certificate of completion",
        "Potential for full-time employment"
      ],
      applicationLink: "https://unwomen.org/ethiopia/internships",
      amount: "USD 800/month",
      duration: "6 months",
      category: "international",
      likes: 234,
      applications: 567,
      views: 3456,
      featured: true,
      tags: ["Gender", "Human Rights", "UN", "Development", "Advocacy"]
    },
    {
      id: 2,
      title: "MasterCard Foundation Scholars Program",
      description: "Full scholarship program for academically talented yet economically disadvantaged young people from Africa to pursue undergraduate and graduate studies.",
      type: "scholarship",
      organization: "MasterCard Foundation",
      location: "Various Universities",
      deadline: "2024-03-01",
      requirements: [
        "African citizenship",
        "Demonstrated financial need",
        "Strong academic performance",
        "Leadership potential",
        "Commitment to giving back"
      ],
      benefits: [
        "Full tuition coverage",
        "Living expenses",
        "Academic support",
        "Leadership development",
        "Career mentorship"
      ],
      applicationLink: "https://mastercardfdn.org/scholars",
      amount: "Full scholarship",
      duration: "2-4 years",
      category: "education",
      likes: 892,
      applications: 1234,
      views: 8765,
      featured: true,
      tags: ["Scholarship", "Full Funding", "Leadership", "Africa", "Education"]
    },
    {
      id: 3,
      title: "Ethiopian Space Science and Technology Institute Research Fellowship",
      description: "Research fellowship opportunities for graduate students and young researchers in space science, satellite technology, and geospatial analysis.",
      type: "training",
      organization: "Ethiopian Space Science and Technology Institute",
      location: "Addis Ababa / Entoto Observatory",
      deadline: "2024-02-28",
      requirements: [
        "Master's degree in relevant field",
        "Research experience in space science",
        "Strong analytical skills",
        "Programming knowledge (Python, R, MATLAB)",
        "Ethiopian citizenship"
      ],
      benefits: [
        "Research stipend of ETB 15,000/month",
        "Access to advanced facilities",
        "Collaboration with international researchers",
        "Publication opportunities",
        "Career development support"
      ],
      applicationLink: "https://essti.gov.et/fellowships",
      amount: "ETB 15,000/month",
      duration: "12 months",
      category: "research",
      likes: 345,
      applications: 89,
      views: 2134,
      featured: false,
      tags: ["Space Science", "Research", "Technology", "Fellowship", "Observatory"]
    },
    {
      id: 4,
      title: "German Development Cooperation (GIZ) Young Professionals Program",
      description: "International development program offering young professionals the opportunity to work on sustainable development projects in Ethiopia.",
      type: "job",
      organization: "GIZ Ethiopia",
      location: "Addis Ababa",
      deadline: "2024-02-10",
      requirements: [
        "Bachelor's degree minimum",
        "2-3 years relevant experience",
        "Fluent English and German",
        "Development sector knowledge",
        "Cultural adaptability"
      ],
      benefits: [
        "Competitive salary (EUR 3,000-4,500)",
        "Health insurance",
        "Professional development",
        "International exposure",
        "Return ticket to home country"
      ],
      applicationLink: "https://giz.de/ethiopia/careers",
      amount: "EUR 3,000-4,500/month",
      duration: "24 months",
      category: "international",
      likes: 456,
      applications: 234,
      views: 3421,
      featured: true,
      tags: ["Development", "International", "GIZ", "Sustainability", "Young Professionals"]
    },
    {
      id: 5,
      title: "Women in Tech Ethiopia Coding Bootcamp Scholarship",
      description: "Full scholarship for women to participate in an intensive coding bootcamp covering web development, mobile apps, and data science.",
      type: "training",
      organization: "Women in Tech Ethiopia",
      location: "Addis Ababa / Online",
      deadline: "2024-02-25",
      requirements: [
        "Ethiopian women aged 18-35",
        "High school completion",
        "Basic computer literacy",
        "Commitment to full program",
        "Interest in technology career"
      ],
      benefits: [
        "Free training (worth ETB 50,000)",
        "Laptop provided",
        "Job placement assistance",
        "Mentorship program",
        "Networking opportunities"
      ],
      applicationLink: "https://womenintech.et/bootcamp",
      amount: "Free (ETB 50,000 value)",
      duration: "16 weeks",
      category: "technology",
      likes: 789,
      applications: 1567,
      views: 6789,
      featured: true,
      tags: ["Women", "Technology", "Coding", "Bootcamp", "Career Change"]
    },
    {
      id: 6,
      title: "Ethiopian Agricultural Research Institute Youth Researcher Program",
      description: "Research program for young agricultural graduates to conduct applied research in crop improvement, livestock development, and sustainable farming.",
      type: "training",
      organization: "Ethiopian Institute of Agricultural Research",
      location: "Various research centers nationwide",
      deadline: "2024-03-10",
      requirements: [
        "Bachelor's in Agriculture or related field",
        "GPA of 3.0 or higher",
        "Research interest",
        "Willingness to work in rural areas",
        "Ethiopian citizenship"
      ],
      benefits: [
        "Monthly allowance ETB 8,000",
        "Research training",
        "Publication opportunities",
        "Networking with experts",
        "Potential permanent employment"
      ],
      applicationLink: "https://eiar.gov.et/youth-program",
      amount: "ETB 8,000/month",
      duration: "18 months",
      category: "agriculture",
      likes: 234,
      applications: 345,
      views: 1987,
      featured: false,
      tags: ["Agriculture", "Research", "Youth", "Rural Development", "Innovation"]
    }
  ]);

  const categories = [
    { value: "all", label: "All Categories", icon: Globe },
    { value: "government", label: "Government", icon: Building },
    { value: "education", label: "Education", icon: GraduationCap },
    { value: "economic", label: "Economic", icon: DollarSign },
    { value: "health", label: "Health", icon: Heart },
    { value: "technology", label: "Technology", icon: Zap },
    { value: "international", label: "International", icon: Flag },
    { value: "taxation", label: "Taxation", icon: FileText }
  ];

  const urgencyLevels = [
    { value: "all", label: "All Urgency", color: "bg-gray-500" },
    { value: "low", label: "Low", color: "bg-green-500" },
    { value: "medium", label: "Medium", color: "bg-yellow-500" },
    { value: "high", label: "High", color: "bg-orange-500" },
    { value: "urgent", label: "Urgent", color: "bg-red-500" }
  ];

  const opportunityTypes = [
    { value: "all", label: "All Types", icon: Star },
    { value: "scholarship", label: "Scholarships", icon: GraduationCap },
    { value: "internship", label: "Internships", icon: Briefcase },
    { value: "training", label: "Training", icon: BookOpen },
    { value: "job", label: "Jobs", icon: Users },
    { value: "grant", label: "Grants", icon: DollarSign }
  ];

  const filteredNews = newsItems.filter(item => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesUrgency = selectedUrgency === "all" || item.urgency === selectedUrgency;
    const matchesSearch = searchQuery === "" || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesUrgency && matchesSearch;
  });

  const filteredOpportunities = opportunities.filter(item => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleLike = (type: string, id: number) => {
    const key = `${type}-${id}`;
    const newLikedItems = new Set(likedItems);
    
    if (newLikedItems.has(key)) {
      newLikedItems.delete(key);
      // Decrease like count
      if (type === "news") {
        setNewsItems(newsItems.map(item => 
          item.id === id ? { ...item, likes: item.likes - 1 } : item
        ));
      } else if (type === "opportunity") {
        setOpportunities(opportunities.map(item => 
          item.id === id ? { ...item, likes: item.likes - 1 } : item
        ));
      }
    } else {
      newLikedItems.add(key);
      // Increase like count
      if (type === "news") {
        setNewsItems(newsItems.map(item => 
          item.id === id ? { ...item, likes: item.likes + 1 } : item
        ));
      } else if (type === "opportunity") {
        setOpportunities(opportunities.map(item => 
          item.id === id ? { ...item, likes: item.likes + 1 } : item
        ));
      }
    }
    
    setLikedItems(newLikedItems);
    
    toast({
      description: newLikedItems.has(key) ? "Liked! ❤️" : "Like removed",
    });
  };

  const toggleBookmark = (type: string, id: number) => {
    const key = `${type}-${id}`;
    const newBookmarks = new Set(bookmarkedItems);
    if (newBookmarks.has(key)) {
      newBookmarks.delete(key);
      // Decrease bookmark count
      if (type === "news") {
        setNewsItems(newsItems.map(item => 
          item.id === id ? { ...item, bookmarks: item.bookmarks - 1 } : item
        ));
      }
    } else {
      newBookmarks.add(key);
      // Increase bookmark count
      if (type === "news") {
        setNewsItems(newsItems.map(item => 
          item.id === id ? { ...item, bookmarks: item.bookmarks + 1 } : item
        ));
      }
    }
    setBookmarkedItems(newBookmarks);
    
    toast({
      description: newBookmarks.has(key) ? "Bookmarked! 📖" : "Bookmark removed",
    });
  };

  const incrementViews = (type: string, id: number) => {
    if (type === "news") {
      setNewsItems(newsItems.map(item => 
        item.id === id ? { ...item, views: item.views + 1 } : item
      ));
    } else if (type === "opportunity") {
      setOpportunities(opportunities.map(item => 
        item.id === id ? { ...item, views: item.views + 1 } : item
      ));
    }
  };

  const handleShare = (title: string, description: string) => {
    if (navigator.share) {
      navigator.share({
        title,
        text: description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${title} - ${description}`);
      toast({
        description: "Content copied to clipboard! 📋",
      });
    }
  };

  const toggleExpandNews = (newsId: number) => {
    const newExpanded = new Set(expandedNews);
    if (newExpanded.has(newsId)) {
      newExpanded.delete(newsId);
    } else {
      newExpanded.add(newsId);
      incrementViews("news", newsId);
    }
    setExpandedNews(newExpanded);
  };

  const addComment = (itemType: string, itemId: number) => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now(),
        itemId,
        itemType,
        author: "Concerned Citizen",
        content: newComment,
        timestamp: "Just now",
        likes: 0,
        avatar: "👤"
      };
      setComments([comment, ...comments]);
      
      // Increment comment count
      if (itemType === "news") {
        setNewsItems(newsItems.map(item => 
          item.id === itemId ? { ...item, comments: item.comments + 1 } : item
        ));
      }
      
      setNewComment("");
      toast({
        description: "Comment added successfully! 💬",
      });
    }
  };

  const toggleCommentLike = (commentId: number) => {
    const newLikedComments = new Set(likedComments);
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        if (newLikedComments.has(commentId)) {
          newLikedComments.delete(commentId);
          return { ...comment, likes: comment.likes - 1 };
        } else {
          newLikedComments.add(commentId);
          return { ...comment, likes: comment.likes + 1 };
        }
      }
      return comment;
    }));
    setLikedComments(newLikedComments);
  };

  const subscribeToNewsletter = () => {
    if (emailSubscription.trim() && emailSubscription.includes('@')) {
      setIsSubscribed(true);
      toast({
        title: "Subscribed Successfully! ✅",
        description: "You'll receive news updates and opportunities via email.",
      });
    } else {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
      });
    }
  };

  const updateNotificationSettings = (key: keyof NotificationSettings, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
    toast({
      description: `${key} notifications ${value ? 'enabled' : 'disabled'}`,
    });
  };

  const getUrgencyBadge = (urgency: string) => {
    const urgencyConfig = urgencyLevels.find(u => u.value === urgency);
    return (
      <Badge className={`${urgencyConfig?.color} text-white`}>
        {urgency === "urgent" && <AlertTriangle className="w-3 h-3 mr-1" />}
        {urgencyConfig?.label}
      </Badge>
    );
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-ethiopian-green-50 via-ethiopian-yellow-50 to-ethiopian-red-50 py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">News & Announcements</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Stay updated with the latest official announcements and opportunities
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search announcements, opportunities, updates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg bg-background border-2"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedUrgency} onValueChange={setSelectedUrgency}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select Urgency" />
                </SelectTrigger>
                <SelectContent>
                  {urgencyLevels.map(level => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Newsletter Subscription */}
            {!isSubscribed && (
              <div className="max-w-md mx-auto">
                <div className="flex space-x-2">
                  <Input
                    type="email"
                    placeholder="Enter email for updates"
                    value={emailSubscription}
                    onChange={(e) => setEmailSubscription(e.target.value)}
                    className="flex-1"
                  />
                  <Button 
                    onClick={subscribeToNewsletter}
                    className="bg-ethiopian-green-500 hover:bg-ethiopian-green-600"
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    Subscribe
                  </Button>
                </div>
              </div>
            )}

            {isSubscribed && (
              <div className="max-w-md mx-auto">
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    ✅ You're subscribed to news updates! Check your email for confirmation.
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="announcements">Latest News</TabsTrigger>
            <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
            <TabsTrigger value="urgent">Urgent Updates</TabsTrigger>
            <TabsTrigger value="archive">Archive</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          {/* Latest News Tab */}
          <TabsContent value="announcements" className="space-y-6">
            {/* Featured/Urgent News */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Megaphone className="w-6 h-6 mr-2 text-ethiopian-red-500" />
                Breaking News & Featured Announcements
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredNews.filter(item => item.featured || item.urgency === "urgent").map((item) => (
                  <Card key={item.id} className={`overflow-hidden hover:shadow-lg transition-shadow ${item.urgency === "urgent" ? "border-red-300 bg-red-50/30" : item.featured ? "border-ethiopian-yellow-300 bg-ethiopian-yellow-50/30" : ""}`}>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getUrgencyBadge(item.urgency)}
                          <Badge variant="outline">{categories.find(c => c.value === item.category)?.label}</Badge>
                          {item.featured && (
                            <Badge className="bg-ethiopian-yellow-500 text-white">
                              <Star className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBookmark("news", item.id)}
                        >
                          <Bookmark className={`w-4 h-4 ${bookmarkedItems.has(`news-${item.id}`) ? "fill-current" : ""}`} />
                        </Button>
                      </div>
                      <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                      <CardDescription>{item.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{item.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Heart className="w-4 h-4" />
                            <span>{item.likes.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{item.comments}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Bookmark className="w-4 h-4" />
                            <span>{item.bookmarks}</span>
                          </div>
                        </div>
                      </div>

                      {item.deadline && (
                        <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Application Deadline:</span>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm">{item.deadline}</span>
                              <Badge variant={getDaysUntilDeadline(item.deadline) <= 7 ? "destructive" : "secondary"}>
                                {getDaysUntilDeadline(item.deadline)} days left
                              </Badge>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toggleLike("news", item.id)}
                            className={likedItems.has(`news-${item.id}`) ? "bg-red-50 border-red-200" : ""}
                          >
                            <Heart className={`w-4 h-4 ${likedItems.has(`news-${item.id}`) ? "fill-red-500 text-red-500" : ""}`} />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleShare(item.title, item.excerpt)}
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setShowComments(showComments === `news-${item.id}` ? null : `news-${item.id}`)}
                          >
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => toggleExpandNews(item.id)}
                        >
                          {expandedNews.has(item.id) ? (
                            <>
                              Show Less
                              <ChevronDown className="w-4 h-4 ml-1" />
                            </>
                          ) : (
                            <>
                              Read More
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </>
                          )}
                        </Button>
                      </div>

                      {/* Expanded Content */}
                      {expandedNews.has(item.id) && (
                        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                          <div className="prose prose-sm max-w-none mb-4">
                            {item.content.split('\n\n').slice(0, 6).map((paragraph, index) => (
                              <p key={index} className="mb-3 text-sm leading-relaxed">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                          
                          <div className="border-t pt-4">
                            <div className="flex flex-wrap gap-2 mb-3">
                              {item.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>
                            
                            {item.contactInfo && (
                              <div className="bg-muted/50 p-3 rounded-lg">
                                <h4 className="font-semibold mb-2 text-sm">Contact Information:</h4>
                                <div className="space-y-1 text-xs">
                                  {item.contactInfo.email && (
                                    <div className="flex items-center space-x-2">
                                      <Mail className="w-3 h-3" />
                                      <span>{item.contactInfo.email}</span>
                                    </div>
                                  )}
                                  {item.contactInfo.phone && (
                                    <div className="flex items-center space-x-2">
                                      <Phone className="w-3 h-3" />
                                      <span>{item.contactInfo.phone}</span>
                                    </div>
                                  )}
                                  {item.contactInfo.website && (
                                    <div className="flex items-center space-x-2">
                                      <ExternalLink className="w-3 h-3" />
                                      <span>{item.contactInfo.website}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Comments Section */}
                      {showComments === `news-${item.id}` && (
                        <div className="mt-4 pt-4 border-t">
                          <h4 className="font-semibold mb-3">Comments ({comments.filter(c => c.itemType === "news" && c.itemId === item.id).length})</h4>
                          <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                            {comments.filter(c => c.itemType === "news" && c.itemId === item.id).map((comment) => (
                              <div key={comment.id} className="bg-muted/50 p-3 rounded-lg">
                                <div className="flex justify-between items-start mb-2">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-lg">{comment.avatar}</span>
                                    <span className="font-medium text-sm">{comment.author}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => toggleCommentLike(comment.id)}
                                      className="h-6 w-6 p-0"
                                    >
                                      <ThumbsUp className={`w-3 h-3 ${likedComments.has(comment.id) ? "fill-blue-500 text-blue-500" : ""}`} />
                                    </Button>
                                    <span className="text-xs text-muted-foreground">{comment.likes}</span>
                                  </div>
                                </div>
                                <p className="text-sm">{comment.content}</p>
                              </div>
                            ))}
                          </div>
                          <div className="flex space-x-2">
                            <Input
                              placeholder="Share your thoughts or questions..."
                              value={newComment}
                              onChange={(e) => setNewComment(e.target.value)}
                              className="flex-1"
                              onKeyPress={(e) => e.key === 'Enter' && addComment("news", item.id)}
                            />
                            <Button 
                              size="sm"
                              onClick={() => addComment("news", item.id)}
                              className="bg-ethiopian-green-500 hover:bg-ethiopian-green-600"
                              disabled={!newComment.trim()}
                            >
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      )}

                      <div className="mt-4 pt-3 border-t text-xs text-muted-foreground">
                        <div className="flex justify-between items-center">
                          <span>Source: {item.source}</span>
                          <span>Published: {item.publishDate}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Regular News */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Recent Announcements</h2>
              <div className="space-y-6">
                {filteredNews.filter(item => !item.featured && item.urgency !== "urgent").map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                              {getUrgencyBadge(item.urgency)}
                              <Badge variant="outline">{categories.find(c => c.value === item.category)?.label}</Badge>
                              <span className="text-sm text-muted-foreground">{item.publishDate}</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleBookmark("news", item.id)}
                            >
                              <Bookmark className={`w-4 h-4 ${bookmarkedItems.has(`news-${item.id}`) ? "fill-current" : ""}`} />
                            </Button>
                          </div>
                          
                          <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                          <p className="text-muted-foreground mb-3">{item.excerpt}</p>
                          
                          {item.deadline && (
                            <div className="mb-3 p-2 bg-orange-50 border border-orange-200 rounded-lg">
                              <div className="flex items-center justify-between text-sm">
                                <span className="font-medium text-orange-800">⏰ Deadline: {item.deadline}</span>
                                <Badge variant={getDaysUntilDeadline(item.deadline) <= 7 ? "destructive" : "secondary"}>
                                  {getDaysUntilDeadline(item.deadline)} days left
                                </Badge>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex space-x-4 text-sm text-muted-foreground">
                              <span className="flex items-center space-x-1">
                                <Eye className="w-4 h-4" />
                                <span>{item.views.toLocaleString()}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Heart className="w-4 h-4" />
                                <span>{item.likes.toLocaleString()}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <MessageCircle className="w-4 h-4" />
                                <span>{item.comments}</span>
                              </span>
                              <span>By {item.source}</span>
                            </div>
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => toggleLike("news", item.id)}
                                className={likedItems.has(`news-${item.id}`) ? "bg-red-50 border-red-200" : ""}
                              >
                                <Heart className={`w-4 h-4 ${likedItems.has(`news-${item.id}`) ? "fill-red-500 text-red-500" : ""}`} />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => toggleExpandNews(item.id)}
                              >
                                {expandedNews.has(item.id) ? "Show Less" : "Read More"}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Opportunities Tab */}
          <TabsContent value="opportunities" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Current Opportunities</h2>
              <div className="flex space-x-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    {opportunityTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredOpportunities.map((opportunity) => (
                <Card key={opportunity.id} className={`overflow-hidden hover:shadow-lg transition-shadow ${opportunity.featured ? 'border-ethiopian-green-300 bg-ethiopian-green-50/30' : ''}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-ethiopian-blue-500 text-white">
                          {opportunity.type.charAt(0).toUpperCase() + opportunity.type.slice(1)}
                        </Badge>
                        {opportunity.featured && (
                          <Badge className="bg-ethiopian-green-500 text-white">
                            <Star className="w-3 h-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleBookmark("opportunity", opportunity.id)}
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarkedItems.has(`opportunity-${opportunity.id}`) ? "fill-current" : ""}`} />
                      </Button>
                    </div>
                    <CardTitle className="text-lg leading-tight">{opportunity.title}</CardTitle>
                    <CardDescription>{opportunity.organization} • {opportunity.location}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-4">{opportunity.description}</p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Amount:</span>
                        <span className="text-ethiopian-green-600 font-semibold">{opportunity.amount}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Duration:</span>
                        <span>{opportunity.duration}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Deadline:</span>
                        <div className="flex items-center space-x-2">
                          <span>{opportunity.deadline}</span>
                          <Badge variant={getDaysUntilDeadline(opportunity.deadline) <= 7 ? "destructive" : "secondary"}>
                            {getDaysUntilDeadline(opportunity.deadline)} days
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{opportunity.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{opportunity.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{opportunity.applications} applied</span>
                        </div>
                      </div>
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full mb-4 bg-ethiopian-green-500 hover:bg-ethiopian-green-600"
                          onClick={() => {
                            incrementViews("opportunity", opportunity.id);
                            setOpportunities(opportunities.map(opp => 
                              opp.id === opportunity.id ? { ...opp, applications: opp.applications + 1 } : opp
                            ));
                          }}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Details & Apply
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{opportunity.title}</DialogTitle>
                          <DialogDescription>{opportunity.organization} • {opportunity.location}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Description</h4>
                            <p className="text-sm">{opportunity.description}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Requirements</h4>
                            <ul className="text-sm space-y-1">
                              {opportunity.requirements.map((req, index) => (
                                <li key={index} className="flex items-start">
                                  <CheckCircle className="w-4 h-4 mt-0.5 mr-2 text-green-500 flex-shrink-0" />
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Benefits</h4>
                            <ul className="text-sm space-y-1">
                              {opportunity.benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start">
                                  <Star className="w-4 h-4 mt-0.5 mr-2 text-ethiopian-yellow-500 flex-shrink-0" />
                                  {benefit}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex space-x-2">
                            <Button 
                              className="flex-1 bg-ethiopian-green-500 hover:bg-ethiopian-green-600"
                              onClick={() => {
                                window.open(opportunity.applicationLink, '_blank');
                                toast({ description: "Opening application page! 🚀" });
                              }}
                            >
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Apply Now
                            </Button>
                            <Button 
                              variant="outline"
                              onClick={() => toggleLike("opportunity", opportunity.id)}
                              className={likedItems.has(`opportunity-${opportunity.id}`) ? "bg-red-50 border-red-200" : ""}
                            >
                              <Heart className={`w-4 h-4 ${likedItems.has(`opportunity-${opportunity.id}`) ? "fill-red-500 text-red-500" : ""}`} />
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => toggleLike("opportunity", opportunity.id)}
                        className={`flex-1 ${likedItems.has(`opportunity-${opportunity.id}`) ? "bg-red-50 border-red-200" : ""}`}
                      >
                        <Heart className={`w-4 h-4 mr-1 ${likedItems.has(`opportunity-${opportunity.id}`) ? "fill-red-500 text-red-500" : ""}`} />
                        Like
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleShare(opportunity.title, opportunity.description)}
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {opportunity.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Urgent Updates Tab */}
          <TabsContent value="urgent" className="space-y-6">
            <div className="mb-6">
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  This section contains time-sensitive announcements requiring immediate attention.
                </AlertDescription>
              </Alert>
            </div>

            <div className="space-y-6">
              {newsItems.filter(item => item.urgency === "urgent" || item.urgency === "high").map((item) => (
                <Card key={item.id} className="border-red-300 bg-red-50/30">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getUrgencyBadge(item.urgency)}
                        <Badge variant="outline">{categories.find(c => c.value === item.category)?.label}</Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            toast({ description: "Urgent notification sent! 🚨" });
                          }}
                        >
                          <BellRing className="w-4 h-4 text-red-500" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleBookmark("news", item.id)}
                        >
                          <Bookmark className={`w-4 h-4 ${bookmarkedItems.has(`news-${item.id}`) ? "fill-current" : ""}`} />
                        </Button>
                      </div>
                    </div>
                    <CardTitle className="text-xl text-red-800">{item.title}</CardTitle>
                    <CardDescription className="text-red-700">{item.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    {item.deadline && (
                      <div className="mb-4 p-3 bg-red-100 border border-red-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-red-800">⚠️ URGENT DEADLINE:</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-bold text-red-800">{item.deadline}</span>
                            <Badge variant="destructive">
                              {getDaysUntilDeadline(item.deadline)} days left
                            </Badge>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="prose prose-sm max-w-none mb-4">
                      {item.content.split('\n\n').slice(0, 3).map((paragraph, index) => (
                        <p key={index} className="mb-3 text-sm leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{item.views.toLocaleString()}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{item.likes.toLocaleString()}</span>
                        </span>
                        <span>By {item.source}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => toggleLike("news", item.id)}
                          className={likedItems.has(`news-${item.id}`) ? "bg-red-50 border-red-200" : ""}
                        >
                          <Heart className={`w-4 h-4 ${likedItems.has(`news-${item.id}`) ? "fill-red-500 text-red-500" : ""}`} />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleShare(item.title, item.excerpt)}
                        >
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Archive Tab */}
          <TabsContent value="archive" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center">
                <Archive className="w-6 h-6 mr-2" />
                News Archive
              </h2>
              <div className="flex space-x-4">
                <Select defaultValue="2024">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Months</SelectItem>
                    <SelectItem value="january">January</SelectItem>
                    <SelectItem value="december">December</SelectItem>
                    <SelectItem value="november">November</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {newsItems.slice(0, 6).map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">{item.category}</Badge>
                      <span className="text-xs text-muted-foreground">{item.publishDate}</span>
                    </div>
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-3">{item.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{item.views.toLocaleString()} views</span>
                        <span>{item.likes} likes</span>
                      </div>
                      <Button variant="outline" size="sm" className="text-xs h-7">
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button variant="outline" className="mt-6">
                <Archive className="w-4 h-4 mr-2" />
                Load More Archives
              </Button>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Customize how you receive updates and announcements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Delivery Methods</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Email Notifications</div>
                        <div className="text-sm text-muted-foreground">Receive updates via email</div>
                      </div>
                      <Switch 
                        checked={notifications.email}
                        onCheckedChange={(checked) => updateNotificationSettings('email', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Push Notifications</div>
                        <div className="text-sm text-muted-foreground">Browser push notifications</div>
                      </div>
                      <Switch 
                        checked={notifications.push}
                        onCheckedChange={(checked) => updateNotificationSettings('push', checked)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Content Categories</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Government Announcements</div>
                        <div className="text-sm text-muted-foreground">Official government communications</div>
                      </div>
                      <Switch 
                        checked={notifications.government}
                        onCheckedChange={(checked) => updateNotificationSettings('government', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Educational Opportunities</div>
                        <div className="text-sm text-muted-foreground">Scholarships and educational updates</div>
                      </div>
                      <Switch 
                        checked={notifications.education}
                        onCheckedChange={(checked) => updateNotificationSettings('education', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Scholarship Programs</div>
                        <div className="text-sm text-muted-foreground">New scholarship opportunities</div>
                      </div>
                      <Switch 
                        checked={notifications.scholarships}
                        onCheckedChange={(checked) => updateNotificationSettings('scholarships', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Internship Programs</div>
                        <div className="text-sm text-muted-foreground">Training and internship opportunities</div>
                      </div>
                      <Switch 
                        checked={notifications.internships}
                        onCheckedChange={(checked) => updateNotificationSettings('internships', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Urgent Announcements</div>
                        <div className="text-sm text-muted-foreground">Time-sensitive updates</div>
                      </div>
                      <Switch 
                        checked={notifications.urgent}
                        onCheckedChange={(checked) => updateNotificationSettings('urgent', checked)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-semibold mb-4">Frequency</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Daily Digest</div>
                        <div className="text-sm text-muted-foreground">Daily summary of updates</div>
                      </div>
                      <Switch 
                        checked={notifications.daily}
                        onCheckedChange={(checked) => updateNotificationSettings('daily', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Weekly Summary</div>
                        <div className="text-sm text-muted-foreground">Weekly compilation of news</div>
                      </div>
                      <Switch 
                        checked={notifications.weekly}
                        onCheckedChange={(checked) => updateNotificationSettings('weekly', checked)}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Bell className="w-5 h-5 text-ethiopian-green-500 mt-0.5" />
                    <div>
                      <div className="font-medium">Notification Status</div>
                      <div className="text-sm text-muted-foreground">
                        {Object.values(notifications).some(Boolean) ? 
                          "✅ You have active notifications enabled" : 
                          "⚠️ All notifications are disabled"
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
