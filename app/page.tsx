"use client"

import { useState } from "react"
import {
  Home,
  Map,
  Leaf,
  Users,
  BookOpen,
  TreeDeciduous,
  Thermometer,
  Wind,
  Heart,
  Play,
  Lightbulb,
  Info,
} from "lucide-react"

// Types
type Page = "home" | "heatmap" | "ai" | "community" | "learning"
type LearningTab = "videos" | "tips" | "species" | "facts"

// Home Page Component
function HomePage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-green-600 p-6 text-white">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">Grow Trees, Cool Cities</h1>
          <p className="mt-2 text-emerald-100">Join the green revolution in Tamil Nadu</p>
        </div>
        <TreeDeciduous className="absolute -bottom-4 -right-4 h-32 w-32 text-emerald-400/30" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={<TreeDeciduous className="h-5 w-5" />} value="12,450" label="Trees Planted" color="emerald" />
        <StatCard icon={<Thermometer className="h-5 w-5" />} value="-2.5°C" label="Temp Reduced" color="blue" />
        <StatCard icon={<Wind className="h-5 w-5" />} value="8.2T" label="CO₂ Absorbed" color="teal" />
      </div>

      {/* Eco Points */}
      <div className="rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-amber-100">Your Eco Points</p>
            <p className="text-3xl font-bold">2,450</p>
          </div>
          <div className="rounded-full bg-white/20 p-3">
            <Leaf className="h-8 w-8" />
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/30">
          <div className="h-full w-3/4 rounded-full bg-white" />
        </div>
        <p className="mt-2 text-xs text-amber-100">550 points to next level</p>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <ActionButton
            icon={<Map className="h-5 w-5" />}
            label="Find Heat Zones"
            onClick={() => onNavigate("heatmap")}
          />
          <ActionButton
            icon={<TreeDeciduous className="h-5 w-5" />}
            label="Get Tree Advice"
            onClick={() => onNavigate("ai")}
          />
          <ActionButton icon={<Users className="h-5 w-5" />} label="Community" onClick={() => onNavigate("community")} />
          <ActionButton icon={<BookOpen className="h-5 w-5" />} label="Learn More" onClick={() => onNavigate("learning")} />
        </div>
      </div>
    </div>
  )
}

// Stat Card Component
function StatCard({
  icon,
  value,
  label,
  color,
}: {
  icon: React.ReactNode
  value: string
  label: string
  color: "emerald" | "blue" | "teal"
}) {
  const colorClasses = {
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    teal: "bg-teal-50 text-teal-600",
  }

  return (
    <div className="rounded-2xl bg-white p-3 shadow-sm transition-transform hover:scale-105">
      <div className={`mb-2 inline-flex rounded-full p-2 ${colorClasses[color]}`}>{icon}</div>
      <p className="text-lg font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  )
}

// Action Button Component
function ActionButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition-all hover:scale-105 hover:shadow-md"
    >
      <div className="rounded-full bg-emerald-100 p-2 text-emerald-600">{icon}</div>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </button>
  )
}

// Heat Map Page Component
function HeatMapPage() {
  const zones = [
    { name: "Fairlands", temp: 38, level: "high" as const },
    { name: "Suramangalam", temp: 35, level: "medium" as const },
    { name: "Yercaud", temp: 28, level: "low" as const },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Heat Map</h1>
        <p className="text-gray-500">Salem District Heat Zones</p>
      </div>

      <div className="space-y-4">
        {zones.map((zone) => (
          <HeatZoneCard key={zone.name} {...zone} />
        ))}
      </div>

      <div className="rounded-2xl bg-emerald-50 p-4">
        <h3 className="font-semibold text-emerald-800">Legend</h3>
        <div className="mt-3 flex gap-4">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-red-500" />
            <span className="text-sm text-gray-600">High (&gt;36°C)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-amber-400" />
            <span className="text-sm text-gray-600">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-emerald-500" />
            <span className="text-sm text-gray-600">Low</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Heat Zone Card Component
function HeatZoneCard({
  name,
  temp,
  level,
}: {
  name: string
  temp: number
  level: "high" | "medium" | "low"
}) {
  const levelStyles = {
    high: "border-red-200 bg-gradient-to-r from-red-50 to-orange-50",
    medium: "border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50",
    low: "border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50",
  }

  const indicatorStyles = {
    high: "bg-red-500",
    medium: "bg-amber-400",
    low: "bg-emerald-500",
  }

  return (
    <div className={`rounded-2xl border-2 p-4 transition-transform hover:scale-[1.02] ${levelStyles[level]}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`h-3 w-3 animate-pulse rounded-full ${indicatorStyles[level]}`} />
          <div>
            <h3 className="font-semibold text-gray-800">{name}</h3>
            <p className="text-sm text-gray-500">{temp}°C current temperature</p>
          </div>
        </div>
        <button className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700">
          Plant Here
        </button>
      </div>
    </div>
  )
}

// AI Recommendation Page Component
function AIRecommendationPage() {
  const [selectedLocation, setSelectedLocation] = useState("fairlands")

  const locations = {
    fairlands: { temp: 38, trees: [
      { name: "Neem", suitability: 95 },
      { name: "Banyan", suitability: 88 },
      { name: "Tulip Tree", suitability: 72 },
    ]},
    suramangalam: { temp: 35, trees: [
      { name: "Banyan", suitability: 92 },
      { name: "Neem", suitability: 85 },
      { name: "Tulip Tree", suitability: 78 },
    ]},
    yercaud: { temp: 28, trees: [
      { name: "Tulip Tree", suitability: 96 },
      { name: "Neem", suitability: 80 },
      { name: "Banyan", suitability: 75 },
    ]},
  }

  const currentData = locations[selectedLocation as keyof typeof locations]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">AI Tree Advisor</h1>
        <p className="text-gray-500">Smart recommendations for your area</p>
      </div>

      {/* Location Selector */}
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <label className="mb-2 block text-sm font-medium text-gray-700">Select Location</label>
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="w-full rounded-xl border-2 border-gray-200 p-3 text-gray-700 focus:border-emerald-500 focus:outline-none"
        >
          <option value="fairlands">Fairlands</option>
          <option value="suramangalam">Suramangalam</option>
          <option value="yercaud">Yercaud</option>
        </select>
      </div>

      {/* Temperature Display */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 p-4 text-white">
        <div className="flex items-center gap-3">
          <Thermometer className="h-8 w-8" />
          <div>
            <p className="text-sm text-blue-100">Current Temperature</p>
            <p className="text-3xl font-bold">{currentData.temp}°C</p>
          </div>
        </div>
      </div>

      {/* Tree Recommendations */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800">Recommended Trees</h2>
        {currentData.trees.map((tree, index) => (
          <TreeRecommendationCard key={tree.name} {...tree} rank={index + 1} />
        ))}
      </div>
    </div>
  )
}

// Tree Recommendation Card Component
function TreeRecommendationCard({
  name,
  suitability,
  rank,
}: {
  name: string
  suitability: number
  rank: number
}) {
  const barColor = suitability >= 90 ? "bg-emerald-500" : suitability >= 80 ? "bg-amber-400" : "bg-orange-400"

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm transition-transform hover:scale-[1.02]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-600">
          {rank}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">{name}</h3>
            <span className="text-sm font-medium text-emerald-600">{suitability}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
            <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${suitability}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Community Page Component
function CommunityPage() {
  const [posts, setPosts] = useState([
    { id: 1, username: "Priya_Green", tree: "Neem Tree", location: "Fairlands", likes: 24, liked: false },
    { id: 2, username: "Kumar_Eco", tree: "Banyan Tree", location: "Suramangalam", likes: 18, liked: true },
    { id: 3, username: "Lakshmi_Nature", tree: "Tulip Tree", location: "Yercaud", likes: 32, liked: false },
    { id: 4, username: "Rajan_Earth", tree: "Mango Tree", location: "Fairlands", likes: 15, liked: false },
  ])

  const toggleLike = (id: number) => {
    setPosts(posts.map((post) => 
      post.id === id 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Community</h1>
        <p className="text-gray-500">See what others are planting</p>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <CommunityPostCard key={post.id} {...post} onLike={() => toggleLike(post.id)} />
        ))}
      </div>
    </div>
  )
}

// Community Post Card Component
function CommunityPostCard({
  username,
  tree,
  location,
  likes,
  liked,
  onLike,
}: {
  username: string
  tree: string
  location: string
  likes: number
  liked: boolean
  onLike: () => void
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm transition-transform hover:scale-[1.02]">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-500 text-sm font-bold text-white">
          {username.charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">@{username}</h3>
          <p className="mt-1 text-gray-600">
            Planted a <span className="font-medium text-emerald-600">{tree}</span> in {location}! 🌱
          </p>
          <div className="mt-3 flex items-center gap-4">
            <button
              onClick={onLike}
              className={`flex items-center gap-1 transition-colors ${liked ? "text-red-500" : "text-gray-400 hover:text-red-400"}`}
            >
              <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} />
              <span className="text-sm font-medium">{likes}</span>
            </button>
            <span className="text-xs text-gray-400">2 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Learning Page Component
function LearningPage() {
  const [activeTab, setActiveTab] = useState<LearningTab>("videos")

  const tabs: { id: LearningTab; label: string; icon: React.ReactNode }[] = [
    { id: "videos", label: "Videos", icon: <Play className="h-4 w-4" /> },
    { id: "tips", label: "Tips", icon: <Lightbulb className="h-4 w-4" /> },
    { id: "species", label: "Species", icon: <TreeDeciduous className="h-4 w-4" /> },
    { id: "facts", label: "Facts", icon: <Info className="h-4 w-4" /> },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Learn</h1>
        <p className="text-gray-500">Discover the world of trees</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto rounded-2xl bg-gray-100 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {activeTab === "videos" && <VideosContent />}
        {activeTab === "tips" && <TipsContent />}
        {activeTab === "species" && <SpeciesContent />}
        {activeTab === "facts" && <FactsContent />}
      </div>
    </div>
  )
}

function VideosContent() {
  const videos = [
    { title: "How to Plant a Neem Tree", duration: "5:30", views: "12K" },
    { title: "Benefits of Urban Forestry", duration: "8:45", views: "8.5K" },
    { title: "Watering Tips for New Trees", duration: "3:20", views: "15K" },
  ]

  return (
    <>
      {videos.map((video, index) => (
        <div key={index} className="rounded-2xl bg-white p-4 shadow-sm transition-transform hover:scale-[1.02]">
          <div className="flex gap-4">
            <div className="flex h-20 w-28 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-green-500">
              <Play className="h-8 w-8 text-white" />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-semibold text-gray-800">{video.title}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {video.duration} • {video.views} views
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

function TipsContent() {
  const tips = [
    "Water newly planted trees deeply once a week",
    "Mulch around the base to retain moisture",
    "Plant trees at least 3 meters from buildings",
    "Best time to plant is during monsoon season",
  ]

  return (
    <>
      {tips.map((tip, index) => (
        <div key={index} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-600">
            {index + 1}
          </div>
          <p className="text-gray-700">{tip}</p>
        </div>
      ))}
    </>
  )
}

function SpeciesContent() {
  const species = [
    { name: "Neem", scientific: "Azadirachta indica", benefit: "Natural pesticide" },
    { name: "Banyan", scientific: "Ficus benghalensis", benefit: "Provides shade" },
    { name: "Tulip Tree", scientific: "Spathodea campanulata", benefit: "Beautiful flowers" },
  ]

  return (
    <>
      {species.map((tree, index) => (
        <div key={index} className="rounded-2xl bg-white p-4 shadow-sm transition-transform hover:scale-[1.02]">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <TreeDeciduous className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">{tree.name}</h3>
              <p className="text-xs italic text-gray-400">{tree.scientific}</p>
              <p className="mt-1 text-sm text-emerald-600">{tree.benefit}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

function FactsContent() {
  const facts = [
    "One mature tree absorbs about 22 kg of CO₂ per year",
    "Trees can reduce surrounding temperature by 2-8°C",
    "Tamil Nadu has a tree cover of about 23% of its area",
    "A single tree can provide oxygen for 4 people daily",
  ]

  return (
    <>
      {facts.map((fact, index) => (
        <div key={index} className="rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 p-4">
          <div className="flex items-start gap-3">
            <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <p className="text-gray-700">{fact}</p>
          </div>
        </div>
      ))}
    </>
  )
}

// Bottom Navigation Component
function BottomNav({ activePage, onNavigate }: { activePage: Page; onNavigate: (page: Page) => void }) {
  const navItems: { id: Page; icon: React.ReactNode; label: string }[] = [
    { id: "home", icon: <Home className="h-5 w-5" />, label: "Home" },
    { id: "heatmap", icon: <Map className="h-5 w-5" />, label: "Heat Map" },
    { id: "ai", icon: <Leaf className="h-5 w-5" />, label: "AI" },
    { id: "community", icon: <Users className="h-5 w-5" />, label: "Community" },
    { id: "learning", icon: <BookOpen className="h-5 w-5" />, label: "Learn" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-md justify-around py-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 px-3 py-2 transition-colors ${
              activePage === item.id ? "text-emerald-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {item.icon}
            <span className="text-xs font-medium">{item.label}</span>
            {activePage === item.id && <div className="h-1 w-1 rounded-full bg-emerald-600" />}
          </button>
        ))}
      </div>
    </nav>
  )
}

// Main App Component
export default function GreenTamilNadu() {
  const [currentPage, setCurrentPage] = useState<Page>("home")

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />
      case "heatmap":
        return <HeatMapPage />
      case "ai":
        return <AIRecommendationPage />
      case "community":
        return <CommunityPage />
      case "learning":
        return <LearningPage />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Container */}
      <div className="mx-auto max-w-md">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/95 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-600">
                <TreeDeciduous className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-800">Green Tamil Nadu</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-4 pb-24 pt-2">{renderPage()}</main>

        {/* Bottom Navigation */}
        <BottomNav activePage={currentPage} onNavigate={setCurrentPage} />
      </div>
    </div>
  )
}
