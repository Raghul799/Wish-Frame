import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Heart, Sparkles, Clock, Users, Palette, BookOpen, Star, ArrowRight, Play, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import CreateExperience from './src/components/CreateExperience.jsx'
import WishFrameViewer from './src/components/WishFrameViewer.jsx'
import CreateModeModal from './src/components/CreateModeModal.jsx'
import CraftingTool from './src/components/CraftingTool.jsx'
import TemplatesModal from './src/components/TemplatesModal.jsx'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showCreateExperience, setShowCreateExperience] = useState(false)
  const [currentView, setCurrentView] = useState('home') // 'home', 'create', 'view'
  const [linkId, setLinkId] = useState(null)

  // Check if this is a wish link on page load
  useEffect(() => {
    const path = window.location.pathname;
    const wishMatch = path.match(/^\/wish\/(.+)$/);
    
    if (wishMatch) {
      setLinkId(wishMatch[1]);
      setCurrentView('view');
    }
    // If URL contains ?mode=craft open crafting tool directly
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'craft') {
        setShowCraftTool(true);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Confetti animation state
  const [showConfetti, setShowConfetti] = useState(false)

  const triggerConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showCraftTool, setShowCraftTool] = useState(false)
  const [showTemplatesModal, setShowTemplatesModal] = useState(false)
  const [selectedTemplateId, setSelectedTemplateId] = useState(null)

  const startCreateExperience = () => {
    setShowCreateModal(true)
    triggerConfetti()
  }

  const handleSelectMode = (mode) => {
    setShowCreateModal(false)
    if (mode === 'craft') {
      setShowCraftTool(true)
      setShowCreateExperience(false)
    } else if (mode === 'templates') {
      // Open templates picker modal first
      setShowTemplatesModal(true)
      setShowCraftTool(false)
    }
  }

  const closeCreateExperience = () => {
    setShowCreateExperience(false)
  }

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <>
      {showCreateModal && (
        <CreateModeModal onClose={() => setShowCreateModal(false)} onSelectMode={handleSelectMode} />
      )}
      {currentView === 'view' && <WishFrameViewer linkId={linkId} />}
      {showCraftTool && (
        <div className="min-h-screen py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <CraftingTool onDesignSave={(design) => { alert('Design saved!'); setShowCraftTool(false); }} />
          </div>
        </div>
      )}
      {showCreateExperience && <CreateExperience onClose={closeCreateExperience} initialThemeId={selectedTemplateId} />}

      {/* Home / Landing content (shown when not in view/craft/createExperience) */}
      {currentView !== 'view' && !showCraftTool && !showCreateExperience && (
        <>
            {showTemplatesModal && (
              <TemplatesModal onClose={() => setShowTemplatesModal(false)} onSelect={(id) => {
                setSelectedTemplateId(id);
                setShowTemplatesModal(false);
                setShowCreateExperience(true);
              }} />
            )}

            <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-peach-50">
              {/* Confetti Animation */}
              {showConfetti && (
                <div className="fixed inset-0 pointer-events-none z-50">
                  {[...Array(50)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"
                      initial={{
                        x: Math.random() * window.innerWidth,
                        y: -10,
                        rotate: 0,
                        scale: Math.random() * 0.5 + 0.5
                      }}
                      animate={{
                        y: window.innerHeight + 10,
                        rotate: 360,
                        x: Math.random() * window.innerWidth
                      }}
                      transition={{
                        duration: Math.random() * 2 + 2,
                        ease: "easeOut"
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Navigation */}
              <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-pink-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center space-x-2">
                      <Heart className="h-8 w-8 text-pink-500" />
                      <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                        WishFrame
                      </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                      <button 
                        onClick={() => scrollToSection('how-it-works')}
                        className="text-gray-700 hover:text-pink-600 transition-colors"
                      >
                        How It Works
                      </button>
                      <button 
                        onClick={() => scrollToSection('templates')}
                        className="text-gray-700 hover:text-pink-600 transition-colors"
                      >
                        Templates
                      </button>
                      <button 
                        onClick={() => scrollToSection('features')}
                        className="text-gray-700 hover:text-pink-600 transition-colors"
                      >
                        Features
                      </button>
                      <button 
                        onClick={() => scrollToSection('pricing')}
                        className="text-gray-700 hover:text-pink-600 transition-colors"
                      >
                        Pricing
                      </button>
                      <button 
                        onClick={() => scrollToSection('about')}
                        className="text-gray-700 hover:text-pink-600 transition-colors"
                      >
                        About
                      </button>
                      <Button 
                        onClick={startCreateExperience}
                        className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
                      >
                        Create Your Wish
                      </Button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                      <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-gray-700 hover:text-pink-600"
                      >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  {isMenuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="md:hidden bg-white border-t border-pink-100 py-4"
                    >
                      <div className="flex flex-col space-y-4">
                        <button onClick={() => scrollToSection('how-it-works')} className="text-left text-gray-700 hover:text-pink-600">How It Works</button>
                        <button onClick={() => scrollToSection('templates')} className="text-left text-gray-700 hover:text-pink-600">Templates</button>
                        <button onClick={() => scrollToSection('features')} className="text-left text-gray-700 hover:text-pink-600">Features</button>
                        <button onClick={() => scrollToSection('pricing')} className="text-left text-gray-700 hover:text-pink-600">Pricing</button>
                        <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-pink-600">About</button>
                        <Button onClick={startCreateExperience} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white w-full">
                          Create Your Wish
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </nav>

              {/* Hero Section */}
              <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                      Moments That{' '}
                      <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                        Live Forever
                      </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                      Create stunning, personal websites for birthdays and beyond. Turn your heartfelt wishes into beautiful digital experiences that surprise and delight.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                      <Button 
                        onClick={startCreateExperience}
                        size="lg"
                        className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white text-lg px-8 py-4 transform hover:scale-105 transition-all duration-200"
                      >
                        Create Your First Wish
                        <Sparkles className="ml-2 h-5 w-5" />
                      </Button>
                      <Button 
                        variant="outline"
                        size="lg"
                        onClick={() => scrollToSection('how-it-works')}
                        className="text-lg px-8 py-4 border-pink-300 text-pink-600 hover:bg-pink-50"
                      >
                        <Play className="mr-2 h-5 w-5" />
                        See How It Works
                      </Button>
                    </div>
                  </motion.div>

                  {/* Live Demo Preview */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-16"
                  >
                    <Card className="max-w-2xl mx-auto bg-white/60 backdrop-blur-sm border-pink-200 shadow-xl">
                      <CardContent className="p-8">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">See the Magic in Action</h3>
                        <p className="text-gray-600 mb-6">
                          Experience how a simple birthday wish transforms into an unforgettable digital celebration.
                        </p>
                        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg p-6 mb-6">
                          <div className="flex items-center justify-center h-32">
                            <div className="text-center">
                              <Heart className="h-12 w-12 text-pink-500 mx-auto mb-2" />
                              <p className="text-sm text-gray-600">Interactive Demo Preview</p>
                            </div>
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
                        >
                          Try Interactive Demo
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Social Proof */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
                  >
                    <div className="text-center">
                      <div className="text-3xl font-bold text-pink-600 mb-2">10,000+</div>
                      <div className="text-gray-600">Magical Moments Created</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">99%</div>
                      <div className="text-gray-600">Happiness Rate from Recipients</div>
                    </div>
                    <div className="text-center">
                      <div className="flex justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <div className="text-gray-600">Featured in TechCrunch, Product Hunt</div>
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* Features Preview */}
              <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                      Everything You Need to Create Unforgettable Moments
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="text-center"
                    >
                      <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Sparkles className="h-8 w-8 text-pink-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Beautiful Templates</h3>
                      <p className="text-gray-600 text-sm">Choose from romantic, funny, minimal, and vintage designs</p>
                    </motion.div>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="text-center"
                    >
                      <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Clock className="h-8 w-8 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Time Capsule Wishes</h3>
                      <p className="text-gray-600 text-sm">Schedule surprises for future birthdays</p>
                    </motion.div>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="text-center"
                    >
                      <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Users className="h-8 w-8 text-pink-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Personalization</h3>
                      <p className="text-gray-600 text-sm">Smart suggestions for the perfect message</p>
                    </motion.div>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="text-center"
                    >
                      <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Heart className="h-8 w-8 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Share Anywhere</h3>
                      <p className="text-gray-600 text-sm">One magic link works on all devices</p>
                    </motion.div>
                  </div>
                </div>
              </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Four Simple Steps to Create Magic
            </h2>
          </div>
          
          <div className="space-y-16">
            {[
              {
                step: 1,
                title: "Pick Your Perfect Theme",
                description: "Choose from our collection of beautiful, emotion-driven templates. Whether it's romantic, playful, or elegantly minimal, we have the perfect style for your special someone.",
                icon: Palette
              },
              {
                step: 2,
                title: "Add Your Memories",
                description: "Upload photos, videos, and heartfelt messages. Our intuitive editor makes it easy to arrange your memories into a stunning digital experience.",
                icon: Heart
              },
              {
                step: 3,
                title: "Share with a Magic Link",
                description: "Generate a unique, shareable link that works on any device. Schedule it to go live at the perfect moment, or send it right away.",
                icon: Sparkles
              },
              {
                step: 4,
                title: "Surprise & Celebrate",
                description: "Watch as your loved one discovers their personalized celebration. Every click, every scroll reveals another layer of your thoughtfulness.",
                icon: Star
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl mr-4">
                      {item.step}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{item.title}</h3>
                  </div>
                  <p className="text-lg text-gray-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-12 w-full max-w-md">
                    <item.icon className="h-24 w-24 text-pink-600 mx-auto" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Templates Designed to Touch Hearts
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Romantic", description: "Soft roses, golden accents, and elegant typography", color: "from-rose-200 to-pink-200" },
              { name: "Funny", description: "Bright colors, playful illustrations, and whimsical animations", color: "from-yellow-200 to-orange-200" },
              { name: "Minimal", description: "Clean lines, subtle shadows, and thoughtful spacing", color: "from-gray-200 to-slate-200" },
              { name: "Vintage", description: "Sepia tones, classic typography, and nostalgic elements", color: "from-amber-200 to-brown-200" },
              { name: "For Kids", description: "Colorful designs, cartoon characters, and interactive elements", color: "from-blue-200 to-purple-200" },
              { name: "For Best Friends", description: "Warm tones, friendship quotes, and inside-joke placeholders", color: "from-green-200 to-teal-200" }
            ].map((template, index) => (
              <motion.div
                key={template.name}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group cursor-pointer"
              >
                <Card className="overflow-hidden border-2 border-transparent group-hover:border-pink-300 transition-all duration-300">
                  <div className={`h-48 bg-gradient-to-br ${template.color} flex items-center justify-center`}>
                    <div className="text-center">
                      <Heart className="h-12 w-12 text-gray-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Template Preview</p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{template.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{template.description}</p>
                    <Button variant="outline" className="w-full border-pink-300 text-pink-600 hover:bg-pink-50">
                      Use This Template
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Features That Make Every Moment Unforgettable
            </h2>
          </div>
          
          <div className="space-y-16">
            {[
              {
                title: "Time Capsule Wishes",
                description: "Schedule messages, photos, and videos to be revealed on future birthdays. Create a tradition that grows more meaningful with each passing year.",
                icon: Clock
              },
              {
                title: "AI Future Voice Messages",
                description: "Our AI helps you craft the perfect message, suggests photo arrangements, and even helps with voice message timing for maximum emotional impact.",
                icon: Sparkles
              },
              {
                title: "Digital Surprise Party Mode",
                description: "Coordinate with friends and family to create collaborative wish sites. Everyone contributes their own messages, creating a symphony of love and celebration.",
                icon: Users
              },
              {
                title: "Emotion Palette",
                description: "Our smart theming system reads the emotional tone of your content and automatically adjusts colors, fonts, and animations to match the perfect mood.",
                icon: Palette
              },
              {
                title: "Printable Memory Books",
                description: "Transform your digital wishes into beautiful physical keepsakes. High-quality printing options turn your creation into a treasured memento.",
                icon: BookOpen
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">{feature.description}</p>
                  <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                    See It In Action
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-12 w-full max-w-md">
                    <feature.icon className="h-24 w-24 text-pink-600 mx-auto" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Choose Your Perfect Plan
            </h2>
            <p className="text-xl text-gray-600">Start free and upgrade anytime. No hidden fees, cancel whenever you want.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Free",
                price: "$0",
                period: "/month",
                description: "Perfect for trying out WishFrame",
                features: [
                  "Create 1 wish site per month",
                  "Access to 3 basic templates",
                  "7-day hosting included",
                  "WishFrame branding",
                  "Email support"
                ],
                cta: "Start Free",
                popular: false
              },
              {
                name: "Premium",
                price: "$9",
                period: "/month",
                description: "Most popular for regular users",
                features: [
                  "Unlimited wish sites",
                  "Access to all templates",
                  "Custom domain support",
                  "1-year hosting included",
                  "Remove WishFrame branding",
                  "Priority email support",
                  "Advanced customization options"
                ],
                cta: "Go Premium",
                popular: true
              },
              {
                name: "Creator Pro",
                price: "$19",
                period: "/month",
                description: "For power users and professionals",
                features: [
                  "Everything in Premium",
                  "AI-powered content suggestions",
                  "Voice message features",
                  "Collaboration tools",
                  "Analytics and insights",
                  "Phone support",
                  "Early access to new features"
                ],
                cta: "Go Pro",
                popular: false
              }
            ].map((plan, index) => (
              <motion.div
                key={plan.name}
                whileHover={{ scale: 1.05 }}
                className={`relative ${plan.popular ? 'transform scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <Card className={`h-full ${plan.popular ? 'border-pink-300 shadow-xl' : 'border-gray-200'}`}>
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <div className="flex items-baseline justify-center mb-2">
                        <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                        <span className="text-gray-600 ml-1">{plan.period}</span>
                      </div>
                      <p className="text-gray-600">{plan.description}</p>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className={`w-full ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white' 
                          : 'border-pink-300 text-pink-600 hover:bg-pink-50'
                      }`}
                      variant={plan.popular ? 'default' : 'outline'}
                      onClick={triggerConfetti}
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Emotions Deserve Their Own Space
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
              <p className="text-xl mb-8">
                WishFrame was born from a simple realization: in our digital age, we've lost the art of creating truly personal, meaningful celebrations. Text messages feel too casual, social media posts get lost in the noise, and traditional cards can't capture the full depth of our feelings.
              </p>
              
              <p className="text-xl mb-8">
                We believe that every birthday, anniversary, and milestone deserves more than a quick 'Happy Birthday' post. These moments deserve their own space – a beautiful, personal digital experience that honors the relationship and creates lasting memories.
              </p>
              
              <p className="text-xl mb-12">
                Our mission is to help you transform your heartfelt intentions into stunning digital experiences that surprise, delight, and create connections that last long after the candles are blown out.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Technology Should Amplify Human Connection</h3>
                <p className="text-gray-600">We use cutting-edge technology not to replace human emotion, but to amplify it.</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Beauty Matters</h3>
                <p className="text-gray-600">Beautiful design isn't just aesthetic – it's emotional. When something looks beautiful, it communicates care and love.</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Simplicity Enables Creativity</h3>
                <p className="text-gray-600">The best tools disappear into the background, letting your creativity shine through effortlessly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

  {/* Crafting Tool is now available via Create modal */}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-8 w-8 text-pink-500" />
                <span className="text-2xl font-bold">WishFrame</span>
              </div>
              <p className="text-gray-400 mb-4">
                Creating magical moments that live forever.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-pink-600 cursor-pointer transition-colors">
                  <span className="text-xs">f</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-pink-600 cursor-pointer transition-colors">
                  <span className="text-xs">t</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-pink-600 cursor-pointer transition-colors">
                  <span className="text-xs">in</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Examples</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 WishFrame. All rights reserved. Made with ❤️ for creating magical moments.</p>
          </div>
        </div>
      </footer>
        </div>
      </>
    )}
    </>
  )
}

export default App

