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
import { toast } from "@/components/ui/use-toast";
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  Heart,
  Share2,
  MessageCircle,
  BookOpen,
  Music,
  Coffee,
  Camera,
  Star,
  Trophy,
  Bell,
  Send,
  ChevronRight,
  ChevronDown,
  Globe,
  Utensils,
  Palette,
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
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";

interface CulturalPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishDate: string;
  readTime: string;
  image: string;
  tags: string[];
  likes: number;
  comments: number;
  views: number;
  featured: boolean;
}

interface Festival {
  id: number;
  name: string;
  date: string;
  location: string;
  description: string;
  daysUntil: number;
  image: string;
  category: string;
  significance: string;
  reminders: number;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface Comment {
  id: number;
  postId: number;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  avatar: string;
}

interface GuestPost {
  title: string;
  category: string;
  content: string;
  author: string;
  email: string;
}

export default function Culture() {
  const [activeTab, setActiveTab] = useState("articles");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [likedComments, setLikedComments] = useState<Set<number>>(new Set());
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      postId: 1,
      author: "Alemayehu Bekele",
      content: "Beautiful article! Timkat is truly one of our most cherished traditions. Thank you for sharing the deep cultural significance.",
      timestamp: "2 hours ago",
      likes: 12,
      avatar: "🇪🇹"
    },
    {
      id: 2,
      postId: 1,
      author: "Sara Tesfaye",
      content: "I participated in Timkat last year in Gondar. The spiritual atmosphere was incredible!",
      timestamp: "4 hours ago",
      likes: 8,
      avatar: "👩"
    },
    {
      id: 3,
      postId: 2,
      author: "Dawit Haile",
      content: "The coffee ceremony is the heart of Ethiopian hospitality. My grandmother taught me this tradition.",
      timestamp: "1 day ago",
      likes: 15,
      avatar: "☕"
    }
  ]);
  const [showComments, setShowComments] = useState<number | null>(null);
  const [expandedPosts, setExpandedPosts] = useState<Set<number>>(new Set());
  const [posts, setPosts] = useState<CulturalPost[]>([
    {
      id: 1,
      title: "Timkat Festival: Ethiopia's Sacred Water Celebration",
      excerpt: "Discover the spiritual significance and vibrant traditions of Ethiopia's most important Orthodox festival.",
      content: `Timkat, celebrated on January 19th, is Ethiopia's holiest festival commemorating the baptism of Jesus Christ in the Jordan River. This three-day celebration brings together millions of Orthodox Christians across Ethiopia in a display of faith, tradition, and community.

The festival begins with a colorful procession where ornate replicas of the Ark of the Covenant, called Tabot, are carried by priests wearing elaborate ceremonial robes. The Tabot represents the presence of God and is considered the most sacred object in Ethiopian Orthodox tradition.

On the main day of Timkat, believers gather at bodies of water where priests bless the water and sprinkle it on the faithful. This act symbolizes spiritual cleansing and renewal. The atmosphere is electric with singing, dancing, and prayers in Ge'ez, the ancient liturgical language.

The celebration of Timkat varies across different regions of Ethiopia, but the core elements remain the same: faith, community, and the sacred blessing of water. In Gondar, the festival takes place at Fasilides' Bath, creating one of the most spectacular celebrations in the world.

For Ethiopians, Timkat is more than a religious observance - it's a time for families to reunite, communities to come together, and traditions to be passed down to the next generation. The festival embodies the deep spiritual heritage that has sustained Ethiopian culture for over 1,500 years.`,
      category: "festivals",
      author: "Dr. Alemayehu Teshome",
      publishDate: "2024-01-15",
      readTime: "8 min read",
      image: "/placeholder.svg",
      tags: ["Orthodox", "Religious", "Water", "Baptism", "January"],
      likes: 234,
      comments: 56,
      views: 2847,
      featured: true
    },
    {
      id: 2,
      title: "The Art of Ethiopian Coffee Ceremony",
      excerpt: "Learn about the ancient traditions and cultural significance of Ethiopia's world-famous coffee ceremony.",
      content: `The Ethiopian coffee ceremony is a time-honored tradition that brings communities together in a ritual of hospitality, respect, and spiritual connection. This ancient practice, which can take up to three hours, is considered one of the most important social activities in Ethiopian culture.

The ceremony begins with the washing of green coffee beans, which are then roasted over an open flame in a special pan called a mukecha. The rich aroma of roasting coffee fills the air, and the host will often walk around the room, allowing guests to inhale the fragrant smoke - believed to carry prayers to heaven.

After roasting, the beans are ground by hand using a mortar and pestle called a mukecha and mukecha bet. The coffee is then brewed in a traditional clay pot called a jebena, which is placed over hot coals. The brewing process requires skill and patience, as the coffee must be heated slowly to achieve the perfect flavor.

The ceremony involves three rounds of coffee: abol (first round), tona (second round), and baraka (third round). Each round is believed to bring different blessings - the first for good health, the second for peace, and the third for prosperity.

Throughout the ceremony, frankincense is burned to ward off evil spirits and create a sacred atmosphere. The host, traditionally a woman, serves the coffee in small handleless cups called cini, starting with the eldest or most honored guest.

The coffee ceremony is deeply embedded in Ethiopian social life, serving as a time for discussion, conflict resolution, and community bonding. It represents the values of respect, patience, and hospitality that are central to Ethiopian culture.`,
      category: "traditions",
      author: "Meseret Wolde",
      publishDate: "2024-01-12",
      readTime: "6 min read",
      image: "/placeholder.svg",
      tags: ["Coffee", "Ceremony", "Tradition", "Community"],
      likes: 189,
      comments: 43,
      views: 1923,
      featured: true
    },
    {
      id: 3,
      title: "Meskel: The Finding of the True Cross",
      excerpt: "Explore the history and celebrations of Meskel, one of Ethiopia's most significant religious festivals.",
      content: `Meskel commemorates the finding of the True Cross by Empress Helena in the 4th century. This ancient festival, celebrated on September 27th (or 28th in leap years), is one of the most important dates in the Ethiopian Orthodox calendar.

The celebration centers around the lighting of a massive bonfire called Demera, which symbolizes the beacon that led Empress Helena to the buried cross of Christ. Communities across Ethiopia gather to build these towering structures from wood and decorated with flowers.

Legend tells us that Empress Helena, mother of Emperor Constantine, had a dream revealing the location of the True Cross. Following divine guidance through smoke and fire, she discovered the cross beneath a temple in Jerusalem. Ethiopian tradition holds that a piece of this true cross was brought to Ethiopia.

The Meskel festival begins with the preparation of the Demera, which can reach heights of over 20 feet. Yellow daisy flowers, called Meskel flowers, are used to crown the bonfire, creating a beautiful golden display that blooms specifically during this season.

As evening approaches, the patriarch or local priest blesses the Demera and lights it while the faithful sing traditional songs and perform religious dances. The direction of the smoke and flames is interpreted as an omen for the coming year.

The celebration continues with feasting, traditional music, and dancing that lasts throughout the night. Families gather to share special foods like doro wat and injera, strengthening community bonds and passing down cultural traditions to younger generations.`,
      category: "festivals",
      author: "Priest Gebre Mikael",
      publishDate: "2024-01-10",
      readTime: "7 min read",
      image: "/placeholder.svg",
      tags: ["Meskel", "Cross", "Religious", "Fire", "September"],
      likes: 156,
      comments: 29,
      views: 1456,
      featured: false
    },
    {
      id: 4,
      title: "Traditional Ethiopian Injera: More Than Just Bread",
      excerpt: "Understanding the cultural and nutritional importance of injera in Ethiopian society.",
      content: `Injera is not just a staple food but a symbol of Ethiopian unity and sharing. This spongy, sourdough flatbread made from teff grain is central to Ethiopian cuisine and culture, representing the values of community and togetherness that define Ethiopian society.

The preparation of injera is an art form passed down through generations of Ethiopian women. The process begins with fermenting teff flour for several days, creating a natural sourdough starter that gives injera its distinctive tangy flavor and airy texture.

Teff, the tiny grain used to make injera, is indigenous to Ethiopia and is considered a superfood due to its high protein content, essential amino acids, and mineral composition. This nutritional powerhouse has sustained Ethiopian communities for thousands of years.

The cooking process requires skill and timing. The fermented batter is poured onto a large clay plate called a mitad, which is heated over a fire. The injera cooks from the bottom up, creating its characteristic holes and spongy texture that makes it perfect for scooping up stews and vegetables.

In Ethiopian culture, sharing injera from the same plate symbolizes trust, friendship, and unity. The practice of feeding someone directly from your hand, called "gursha," is the highest form of respect and affection. This communal eating style reinforces social bonds and cultural identity.

Injera serves as both plate and utensil in Ethiopian dining. Various stews, vegetables, and meats are placed on top of the injera, and diners use pieces of the bread to scoop up the food. This creates a shared dining experience that brings people together around the table.

The cultural significance of injera extends beyond nutrition to encompass Ethiopian identity itself. The phrase "injera yelem" (there is no injera) is used to describe times of extreme hardship, emphasizing how central this bread is to Ethiopian life and survival.`,
      category: "cuisine",
      author: "Chef Rahel Getu",
      publishDate: "2024-01-08",
      readTime: "5 min read",
      image: "/placeholder.svg",
      tags: ["Injera", "Food", "Nutrition", "Sharing", "Unity"],
      likes: 267,
      comments: 78,
      views: 3234,
      featured: true
    },
    {
      id: 5,
      title: "Lalibela's Rock Churches: Architectural Marvels",
      excerpt: "Journey through the incredible rock-hewn churches of Lalibela and their spiritual significance.",
      content: `The churches of Lalibela represent one of the world's greatest architectural achievements. These 11 medieval churches, carved directly into solid volcanic rock in the 12th century, continue to serve as active places of worship and pilgrimage.

King Lalibela commissioned these churches with the vision of creating a "New Jerusalem" in Ethiopia. Each church was meticulously planned and carved from top to bottom, requiring incredible engineering skill and religious devotion. The most famous, the Church of St. George, stands as a perfect Greek cross carved 15 meters deep into the rock.

The churches are divided into two main groups, separated by the River Jordan (a symbolic representation of the biblical river). The northern group includes the Church of Our Savior of the World, which serves as the spiritual center of the complex, and the Church of St. Mary, believed to be the first church built by King Lalibela.

What makes Lalibela truly remarkable is that these are not just historical monuments - they remain living churches where daily prayers, religious ceremonies, and major festivals continue to take place. During Timkat and Christmas, thousands of pilgrims gather here, creating scenes that have remained unchanged for centuries.

The construction techniques used at Lalibela continue to baffle architects and engineers. The churches feature sophisticated drainage systems, hidden tunnels, and chambers that demonstrate advanced planning and execution. The precision of the carving is so exact that some passages are only wide enough for one person to pass through.

Each church has its own unique features and spiritual significance. The Church of St. George, with its perfect symmetry and iconic cruciform shape, is considered the masterpiece of Ethiopian architecture. The Church of Bet Maryam contains the Tomb of Adam, while Bet Golgotha is said to contain the tomb of King Lalibela himself.

UNESCO recognized Lalibela as a World Heritage Site in 1978, acknowledging its outstanding universal value to humanity. Today, these ancient churches continue to inspire visitors from around the world while serving their original purpose as centers of Ethiopian Orthodox worship and pilgrimage.`,
      category: "history",
      author: "Dr. Tadesse Tamrat",
      publishDate: "2024-01-05",
      readTime: "10 min read",
      image: "/placeholder.svg",
      tags: ["Lalibela", "Churches", "Architecture", "Pilgrimage", "UNESCO"],
      likes: 345,
      comments: 92,
      views: 4567,
      featured: true
    },
    {
      id: 6,
      title: "Ethiopian Traditional Music and Instruments",
      excerpt: "Discover the rich musical heritage of Ethiopia through its traditional instruments and melodies.",
      content: `Ethiopian music is characterized by its unique pentatonic scales and traditional instruments that have evolved over centuries. The country's diverse ethnic groups have contributed to a rich musical tapestry that reflects the complexity and beauty of Ethiopian culture.

The krar, often called the Ethiopian lyre, is perhaps the most iconic traditional instrument. With its five or six strings and bowl-shaped resonator covered with hide, the krar produces a distinctive sound that has accompanied Ethiopian storytelling and folk songs for generations.

The masinko, a one-stringed bowed instrument, creates haunting melodies that are central to Ethiopian classical music. Made from a wooden box covered with animal skin and played with a horsehair bow, the masinko requires great skill to master and is often used in religious and ceremonial music.

Wind instruments play an equally important role in Ethiopian music. The washint, a simple bamboo flute, produces ethereal melodies that often accompany pastoral songs and love ballads. The embilta, a traditional flute, creates deeper, more resonant tones used in ceremonial contexts.

Percussion instruments provide the rhythmic foundation of Ethiopian music. The kebero, a large drum made from animal hide stretched over a wooden frame, is essential in religious ceremonies and traditional dances. The tom, a smaller drum, adds intricate rhythmic patterns to musical performances.

Traditional Ethiopian music is deeply connected to the country's religious and cultural practices. Church music, with its ancient Ge'ez lyrics and complex modal systems, represents one of the oldest continuous musical traditions in the world. These sacred songs, passed down orally through generations of priests, maintain their original form and spiritual power.

Secular music includes work songs, love songs, and praise songs that reflect the daily lives and experiences of Ethiopian people. Each ethnic group has developed its own musical style, creating a diverse landscape of sounds and rhythms that continues to influence modern Ethiopian artists.

The influence of traditional Ethiopian music extends far beyond the country's borders. International musicians have incorporated Ethiopian scales and rhythms into jazz, world music, and contemporary compositions, introducing global audiences to the unique beauty of Ethiopian musical heritage.`,
      category: "music",
      author: "Mahmoud Ahmed",
      publishDate: "2024-01-03",
      readTime: "6 min read",
      image: "/placeholder.svg",
      tags: ["Music", "Instruments", "Krar", "Masinko", "Traditional"],
      likes: 198,
      comments: 34,
      views: 1876,
      featured: false
    }
  ]);
  const [festivals, setFestivals] = useState<Festival[]>([
    {
      id: 1,
      name: "Timkat (Epiphany)",
      date: "2024-01-19",
      location: "Gondar, Ethiopia",
      description: "The most important Orthodox festival celebrating the baptism of Jesus Christ",
      daysUntil: 5,
      image: "/placeholder.svg",
      category: "Religious",
      significance: "Commemorates the baptism of Jesus Christ in the Jordan River",
      reminders: 1247
    },
    {
      id: 2,
      name: "Ethiopian New Year (Enkutatash)",
      date: "2024-09-11",
      location: "Nationwide",
      description: "Celebration of the Ethiopian New Year with flowers and traditional foods",
      daysUntil: 235,
      image: "/placeholder.svg",
      category: "Cultural",
      significance: "Marks the end of the rainy season and beginning of spring",
      reminders: 892
    },
    {
      id: 3,
      name: "Meskel Festival",
      date: "2024-09-27",
      location: "Addis Ababa",
      description: "Celebration of the finding of the True Cross with massive bonfires",
      daysUntil: 251,
      image: "/placeholder.svg",
      category: "Religious",
      significance: "Commemorates the discovery of the True Cross by Empress Helena",
      reminders: 1456
    },
    {
      id: 4,
      name: "Irreecha Festival",
      date: "2024-10-06",
      location: "Bishoftu",
      description: "Oromo thanksgiving festival celebrating the end of winter",
      daysUntil: 260,
      image: "/placeholder.svg",
      category: "Traditional",
      significance: "Oromo people's thanksgiving celebration for the transition from winter to spring",
      reminders: 634
    }
  ]);
  const [festivalReminders, setFestivalReminders] = useState<Set<number>>(new Set());
  const [guestPost, setGuestPost] = useState<GuestPost>({
    title: "",
    category: "",
    content: "",
    author: "",
    email: ""
  });
  const [submittedPosts, setSubmittedPosts] = useState<GuestPost[]>([]);

  const categories = [
    { value: "all", label: "All Categories", icon: Globe },
    { value: "traditions", label: "Traditions", icon: Crown },
    { value: "festivals", label: "Festivals", icon: Sparkles },
    { value: "music", label: "Music & Art", icon: Music },
    { value: "cuisine", label: "Cuisine", icon: Utensils },
    { value: "lifestyle", label: "Lifestyle", icon: Coffee },
    { value: "history", label: "History", icon: BookOpen }
  ];

  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "What is the main ingredient used to make injera?",
      options: ["Wheat", "Teff", "Barley", "Corn"],
      correctAnswer: 1,
      explanation: "Injera is made from teff, a tiny grain native to Ethiopia that is highly nutritious and naturally gluten-free."
    },
    {
      id: 2,
      question: "When is Timkat celebrated?",
      options: ["January 7", "January 19", "December 25", "September 27"],
      correctAnswer: 1,
      explanation: "Timkat is celebrated on January 19th in the Ethiopian calendar, commemorating the baptism of Jesus Christ."
    },
    {
      id: 3,
      question: "What does 'Enkutatash' mean?",
      options: ["New Flower", "Gift of Jewels", "Blessed Day", "Spring Festival"],
      correctAnswer: 1,
      explanation: "Enkutatash means 'Gift of Jewels' and marks the Ethiopian New Year, traditionally celebrated with flowers."
    },
    {
      id: 4,
      question: "Which instrument is known as the Ethiopian lyre?",
      options: ["Masinko", "Krar", "Washint", "Kebero"],
      correctAnswer: 1,
      explanation: "The Krar is a traditional Ethiopian lyre with 5-6 strings, often used in folk music and storytelling."
    },
    {
      id: 5,
      question: "In which century were the Lalibela churches carved?",
      options: ["10th century", "12th century", "14th century", "16th century"],
      correctAnswer: 1,
      explanation: "The rock-hewn churches of Lalibela were carved in the 12th century during the reign of King Lalibela."
    }
  ];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleLike = (postId: number) => {
    const newLikedPosts = new Set(likedPosts);
    setPosts(posts.map(post => {
      if (post.id === postId) {
        if (newLikedPosts.has(postId)) {
          newLikedPosts.delete(postId);
          return { ...post, likes: post.likes - 1 };
        } else {
          newLikedPosts.add(postId);
          return { ...post, likes: post.likes + 1 };
        }
      }
      return post;
    }));
    setLikedPosts(newLikedPosts);
    
    toast({
      description: newLikedPosts.has(postId) ? "Article liked! ❤️" : "Like removed",
    });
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

  const handleShare = (post: CulturalPost) => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        description: "Link copied to clipboard! 📋",
      });
    }
  };

  const toggleReadMore = (postId: number) => {
    const newExpandedPosts = new Set(expandedPosts);
    if (newExpandedPosts.has(postId)) {
      newExpandedPosts.delete(postId);
    } else {
      newExpandedPosts.add(postId);
      // Increment view count when expanded
      setPosts(posts.map(post => 
        post.id === postId ? { ...post, views: post.views + 1 } : post
      ));
    }
    setExpandedPosts(newExpandedPosts);
  };

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === quizQuestions[currentQuiz].correctAnswer) {
      setQuizScore(quizScore + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuiz < quizQuestions.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
      toast({
        title: "Quiz Completed! 🎉",
        description: `You scored ${quizScore + (selectedAnswer === quizQuestions[currentQuiz].correctAnswer ? 1 : 0)} out of ${quizQuestions.length}`,
      });
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(0);
    setQuizScore(0);
    setQuizStarted(false);
    setQuizCompleted(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const addComment = (postId: number) => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now(),
        postId,
        author: "Guest User",
        content: newComment,
        timestamp: "Just now",
        likes: 0,
        avatar: "👤"
      };
      setComments([comment, ...comments]);
      setPosts(posts.map(post => 
        post.id === postId ? { ...post, comments: post.comments + 1 } : post
      ));
      setNewComment("");
      toast({
        description: "Comment added successfully! 💬",
      });
    }
  };

  const toggleFestivalReminder = (festivalId: number) => {
    const newReminders = new Set(festivalReminders);
    setFestivals(festivals.map(festival => {
      if (festival.id === festivalId) {
        if (newReminders.has(festivalId)) {
          newReminders.delete(festivalId);
          return { ...festival, reminders: festival.reminders - 1 };
        } else {
          newReminders.add(festivalId);
          return { ...festival, reminders: festival.reminders + 1 };
        }
      }
      return festival;
    }));
    setFestivalReminders(newReminders);
    
    toast({
      description: newReminders.has(festivalId) ? 
        "Reminder set! You'll be notified about this festival 🔔" : 
        "Reminder removed",
    });
  };

  const submitGuestPost = () => {
    if (guestPost.title && guestPost.category && guestPost.content && guestPost.author) {
      setSubmittedPosts([...submittedPosts, guestPost]);
      setGuestPost({ title: "", category: "", content: "", author: "", email: "" });
      toast({
        title: "Guest Post Submitted! ✅",
        description: "Thank you for your contribution. We'll review it and get back to you soon.",
      });
    } else {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-ethiopian-green-50 via-ethiopian-yellow-50 to-ethiopian-red-50 py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Cultural Heritage</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Celebrate Ethiopia's rich heritage and vibrant traditions
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search traditions, festivals, articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg bg-background border-2"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.value}
                    variant={selectedCategory === category.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.value)}
                    className={selectedCategory === category.value ? "bg-ethiopian-green-500 hover:bg-ethiopian-green-600" : ""}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {category.label}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="articles">Articles</TabsTrigger>
            <TabsTrigger value="festivals">Festivals</TabsTrigger>
            <TabsTrigger value="quiz">Cultural Quiz</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
          </TabsList>

          {/* Articles Tab */}
          <TabsContent value="articles" className="space-y-6">
            {/* Featured Articles */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.filter(post => post.featured).map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-muted relative">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-3 left-3 bg-ethiopian-yellow-500 text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">{categories.find(c => c.value === post.category)?.label}</Badge>
                        <span className="text-sm text-muted-foreground">{post.readTime}</span>
                      </div>
                      <CardTitle className="text-lg leading-tight">{post.title}</CardTitle>
                      <CardDescription>{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      {/* Full Article Content (when expanded) */}
                      {expandedPosts.has(post.id) && (
                        <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                          <div className="prose prose-sm max-w-none">
                            {post.content.split('\n\n').map((paragraph, index) => (
                              <p key={index} className="mb-3 text-sm leading-relaxed">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                          <div className="mt-4 pt-4 border-t">
                            <div className="flex flex-wrap gap-2">
                              {post.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{post.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Heart className="w-4 h-4" />
                            <span>{post.likes}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.comments}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toggleLike(post.id)}
                            className={likedPosts.has(post.id) ? "bg-red-50 border-red-200" : ""}
                          >
                            <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? "fill-red-500 text-red-500" : ""}`} />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleShare(post)}
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setShowComments(showComments === post.id ? null : post.id)}
                          >
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => toggleReadMore(post.id)}
                        >
                          {expandedPosts.has(post.id) ? (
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

                      {/* Comments Section */}
                      {showComments === post.id && (
                        <div className="mt-4 pt-4 border-t">
                          <h4 className="font-semibold mb-3">Comments ({comments.filter(c => c.postId === post.id).length})</h4>
                          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                            {comments.filter(c => c.postId === post.id).map((comment) => (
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
                              placeholder="Add a thoughtful comment..."
                              value={newComment}
                              onChange={(e) => setNewComment(e.target.value)}
                              className="flex-1"
                              onKeyPress={(e) => e.key === 'Enter' && addComment(post.id)}
                            />
                            <Button 
                              size="sm"
                              onClick={() => addComment(post.id)}
                              className="bg-ethiopian-green-500 hover:bg-ethiopian-green-600"
                              disabled={!newComment.trim()}
                            >
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* All Articles */}
            <div>
              <h2 className="text-2xl font-bold mb-6">All Articles</h2>
              <div className="space-y-6">
                {filteredPosts.filter(post => !post.featured).map((post) => (
                  <Card key={post.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="w-48 h-32 bg-muted rounded-lg flex-shrink-0">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="outline">{categories.find(c => c.value === post.category)?.label}</Badge>
                            <span className="text-sm text-muted-foreground">{post.readTime}</span>
                            <span className="text-sm text-muted-foreground">By {post.author}</span>
                          </div>
                          <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                          <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                          
                          {expandedPosts.has(post.id) && (
                            <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                              <div className="prose prose-sm max-w-none">
                                {post.content.split('\n\n').slice(0, 3).map((paragraph, index) => (
                                  <p key={index} className="mb-3 text-sm leading-relaxed">
                                    {paragraph}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex space-x-4 text-sm text-muted-foreground">
                              <span className="flex items-center space-x-1">
                                <Eye className="w-4 h-4" />
                                <span>{post.views.toLocaleString()}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Heart className="w-4 h-4" />
                                <span>{post.likes}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <MessageCircle className="w-4 h-4" />
                                <span>{post.comments}</span>
                              </span>
                            </div>
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => toggleLike(post.id)}
                                className={likedPosts.has(post.id) ? "bg-red-50 border-red-200" : ""}
                              >
                                <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? "fill-red-500 text-red-500" : ""}`} />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => toggleReadMore(post.id)}
                              >
                                {expandedPosts.has(post.id) ? "Show Less" : "Read More"}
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

          {/* Festivals Tab */}
          <TabsContent value="festivals" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Festival Countdown */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Upcoming Festivals</h2>
                <div className="space-y-4">
                  {festivals.map((festival) => (
                    <Card key={festival.id} className="overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-ethiopian-green-500 to-ethiopian-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            {festival.daysUntil}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold">{festival.name}</h3>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Calendar className="w-4 h-4 mr-1" />
                              {festival.date}
                              <MapPin className="w-4 h-4 ml-3 mr-1" />
                              {festival.location}
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground mb-3">{festival.description}</p>
                        <p className="text-sm text-muted-foreground mb-4 italic">"{festival.significance}"</p>
                        
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{festival.category}</Badge>
                          <div className="flex space-x-2">
                            <Button 
                              variant={festivalReminders.has(festival.id) ? "default" : "outline"}
                              size="sm"
                              onClick={() => toggleFestivalReminder(festival.id)}
                              className={festivalReminders.has(festival.id) ? "bg-ethiopian-green-500 hover:bg-ethiopian-green-600" : ""}
                            >
                              <Bell className="w-4 h-4 mr-1" />
                              {festivalReminders.has(festival.id) ? "Reminded" : "Remind Me"}
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                navigator.clipboard.writeText(`${festival.name} - ${festival.date} in ${festival.location}`);
                                toast({ description: "Festival details copied! 📋" });
                              }}
                            >
                              <Share2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Countdown Timer */}
                        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-ethiopian-green-600">
                              {festival.daysUntil} Days
                            </div>
                            <div className="text-sm text-muted-foreground">Until {festival.name}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {festival.reminders.toLocaleString()} people are waiting for this festival
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Festival Calendar */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Festival Calendar</h2>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      2024 Ethiopian Cultural Calendar
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {festivals.map((festival) => (
                        <div key={festival.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                          <div>
                            <div className="font-medium">{festival.name}</div>
                            <div className="text-sm text-muted-foreground">{festival.date}</div>
                            <div className="text-xs text-muted-foreground">{festival.location}</div>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline">{festival.category}</Badge>
                            <div className="text-xs text-muted-foreground mt-1">
                              {festival.daysUntil} days
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      className="w-full mt-4" 
                      variant="outline"
                      onClick={() => {
                        toast({ 
                          title: "Calendar Download", 
                          description: "Festival calendar would be downloaded as PDF/ICS file in a real app!" 
                        });
                      }}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Full Calendar
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Cultural Quiz Tab */}
          <TabsContent value="quiz" className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center">
                    <Trophy className="w-6 h-6 mr-2 text-ethiopian-yellow-500" />
                    Ethiopian Culture Quiz
                  </CardTitle>
                  <CardDescription>
                    Test your knowledge of Ethiopian traditions, history, and culture
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {!quizStarted ? (
                    <div className="text-center space-y-4">
                      <div className="text-6xl">🇪🇹</div>
                      <p className="text-muted-foreground">
                        Challenge yourself with {quizQuestions.length} questions about Ethiopian culture!
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Learn about traditions, festivals, food, music, and history
                      </p>
                      <Button 
                        onClick={() => setQuizStarted(true)}
                        className="bg-ethiopian-green-500 hover:bg-ethiopian-green-600"
                        size="lg"
                      >
                        Start Quiz
                      </Button>
                    </div>
                  ) : quizCompleted ? (
                    <div className="text-center space-y-4">
                      <div className="text-6xl">🎉</div>
                      <h3 className="text-2xl font-bold">Quiz Completed!</h3>
                      <div className="text-4xl font-bold text-ethiopian-green-600">
                        {quizScore}/{quizQuestions.length}
                      </div>
                      <div className="text-lg">
                        {quizScore === quizQuestions.length ? (
                          <span className="text-green-600">Perfect! You're a true Ethiopian culture expert! 🏆</span>
                        ) : quizScore >= quizQuestions.length * 0.8 ? (
                          <span className="text-blue-600">Excellent knowledge of Ethiopian culture! 🌟</span>
                        ) : quizScore >= quizQuestions.length * 0.6 ? (
                          <span className="text-yellow-600">Good job! Keep learning about Ethiopian culture. 📚</span>
                        ) : (
                          <span className="text-orange-600">Keep exploring to learn more about Ethiopian culture! 🔍</span>
                        )}
                      </div>
                      <div className="flex space-x-4 justify-center">
                        <Button onClick={resetQuiz}>Take Quiz Again</Button>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            navigator.clipboard.writeText(`I scored ${quizScore}/${quizQuestions.length} on the Ethiopian Culture Quiz!`);
                            toast({ description: "Results copied to share! 🎉" });
                          }}
                        >
                          Share Results
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Progress */}
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Question {currentQuiz + 1} of {quizQuestions.length}</span>
                          <span>Score: {quizScore}/{currentQuiz + (showExplanation ? 1 : 0)}</span>
                        </div>
                        <Progress value={((currentQuiz + 1) / quizQuestions.length) * 100} />
                      </div>

                      {/* Question */}
                      <div>
                        <h3 className="text-xl font-semibold mb-4">
                          {quizQuestions[currentQuiz].question}
                        </h3>
                        <div className="space-y-3">
                          {quizQuestions[currentQuiz].options.map((option, index) => (
                            <Button
                              key={index}
                              variant={
                                selectedAnswer === null ? "outline" :
                                index === quizQuestions[currentQuiz].correctAnswer ? "default" :
                                selectedAnswer === index ? "destructive" : "outline"
                              }
                              className={`w-full text-left justify-start h-auto p-4 ${
                                selectedAnswer === null ? "" :
                                index === quizQuestions[currentQuiz].correctAnswer ? "bg-green-500 hover:bg-green-600" :
                                selectedAnswer === index ? "bg-red-500 hover:bg-red-600" : "opacity-50"
                              }`}
                              onClick={() => handleQuizAnswer(index)}
                              disabled={selectedAnswer !== null}
                            >
                              <span className="mr-3 font-bold">{String.fromCharCode(65 + index)}.</span>
                              {option}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Explanation */}
                      {showExplanation && (
                        <Alert>
                          <CheckCircle className="h-4 w-4" />
                          <AlertDescription>
                            <strong>Explanation:</strong> {quizQuestions[currentQuiz].explanation}
                          </AlertDescription>
                        </Alert>
                      )}

                      {/* Next Button */}
                      {showExplanation && (
                        <div className="text-center">
                          <Button onClick={nextQuestion}>
                            {currentQuiz < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"}
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Photo Gallery */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Camera className="w-5 h-5 mr-2" />
                    Cultural Photo Gallery
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { title: "Timkat Celebration", views: "2.3k" },
                      { title: "Coffee Ceremony", views: "1.8k" },
                      { title: "Traditional Dance", views: "3.1k" },
                      { title: "Meskel Festival", views: "2.7k" },
                      { title: "Lalibela Churches", views: "4.2k" },
                      { title: "Traditional Clothing", views: "1.5k" }
                    ].map((photo, i) => (
                      <div 
                        key={i} 
                        className="aspect-square bg-muted rounded-lg flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer group relative overflow-hidden"
                        onClick={() => toast({ description: `Viewing ${photo.title} 📸` })}
                      >
                        <Camera className="w-8 h-8 text-muted-foreground group-hover:scale-110 transition-transform" />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 transform translate-y-full group-hover:translate-y-0 transition-transform">
                          <div className="text-xs font-medium">{photo.title}</div>
                          <div className="text-xs opacity-75">{photo.views} views</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full mt-4" 
                    variant="outline"
                    onClick={() => toast({ description: "Opening full photo gallery! 🖼️" })}
                  >
                    View All Photos ({(Math.random() * 500 + 200).toFixed(0)})
                  </Button>
                </CardContent>
              </Card>

              {/* Video Gallery */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Play className="w-5 h-5 mr-2" />
                    Cultural Videos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: "Traditional Dance Performance", duration: "5:32", views: "15k" },
                      { title: "Coffee Ceremony Tutorial", duration: "8:15", views: "23k" },
                      { title: "Timkat Festival Highlights", duration: "12:45", views: "45k" },
                      { title: "Ethiopian Music History", duration: "6:28", views: "8k" }
                    ].map((video, i) => (
                      <div 
                        key={i} 
                        className="aspect-video bg-muted rounded-lg flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer group relative"
                        onClick={() => toast({ description: `Playing: ${video.title} ▶️` })}
                      >
                        <Play className="w-8 h-8 text-muted-foreground group-hover:scale-110 transition-transform" />
                        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                          {video.duration}
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                          {video.views} views
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-black/70 text-white p-2 transform translate-y-full group-hover:translate-y-0 transition-transform">
                          <div className="text-xs font-medium">{video.title}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full mt-4" 
                    variant="outline"
                    onClick={() => toast({ description: "Opening video gallery! 🎥" })}
                  >
                    View All Videos
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Discussion Forum */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Community Discussions
                  </CardTitle>
                  <CardDescription>
                    Join conversations about Ethiopian culture
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { topic: "Best Ethiopian Coffee Regions", replies: 23, lastActivity: "2 hours ago", author: "CoffeeExpert", hot: true },
                      { topic: "Upcoming Timkat Celebrations", replies: 15, lastActivity: "4 hours ago", author: "FestivalGuide", hot: false },
                      { topic: "Traditional Wedding Customs", replies: 31, lastActivity: "1 day ago", author: "CultureKeeper", hot: true },
                      { topic: "Ethiopian New Year Preparations", replies: 8, lastActivity: "2 days ago", author: "TraditionLover", hot: false },
                      { topic: "Injera Making Tips & Techniques", replies: 42, lastActivity: "3 days ago", author: "ChefRahel", hot: true }
                    ].map((discussion, i) => (
                      <div 
                        key={i} 
                        className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => toast({ description: `Opening discussion: ${discussion.topic} 💬` })}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="font-medium flex items-center gap-2">
                            {discussion.hot && <Badge variant="destructive" className="text-xs">Hot</Badge>}
                            {discussion.topic}
                          </div>
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>{discussion.replies} replies • By {discussion.author}</span>
                          <span>{discussion.lastActivity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button 
                    className="w-full mt-4"
                    onClick={() => toast({ title: "New Discussion", description: "Feature would open discussion creation form! ✍️" })}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Start New Discussion
                  </Button>
                </CardContent>
              </Card>

              {/* Guest Post Submission */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Send className="w-5 h-5 mr-2" />
                    Submit Guest Post
                  </CardTitle>
                  <CardDescription>
                    Share your knowledge of Ethiopian culture
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Input 
                      placeholder="Article Title" 
                      value={guestPost.title}
                      onChange={(e) => setGuestPost({...guestPost, title: e.target.value})}
                    />
                    <Input 
                      placeholder="Your Name" 
                      value={guestPost.author}
                      onChange={(e) => setGuestPost({...guestPost, author: e.target.value})}
                    />
                    <Input 
                      placeholder="Your Email (optional)" 
                      type="email"
                      value={guestPost.email}
                      onChange={(e) => setGuestPost({...guestPost, email: e.target.value})}
                    />
                    <Select 
                      value={guestPost.category} 
                      onValueChange={(value) => setGuestPost({...guestPost, category: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.filter(c => c.value !== "all").map(category => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Textarea 
                      placeholder="Share your insights about Ethiopian culture..." 
                      rows={6}
                      value={guestPost.content}
                      onChange={(e) => setGuestPost({...guestPost, content: e.target.value})}
                    />
                    <Button 
                      className="w-full bg-ethiopian-green-500 hover:bg-ethiopian-green-600"
                      onClick={submitGuestPost}
                    >
                      Submit for Review
                    </Button>
                    
                    {submittedPosts.length > 0 && (
                      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="text-sm font-medium text-green-800">
                          📝 {submittedPosts.length} post(s) submitted successfully!
                        </div>
                        <div className="text-xs text-green-600 mt-1">
                          Thank you for contributing to our cultural knowledge base.
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
