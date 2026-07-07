"use client"

import { ChatInterface } from "@/components/ChatInterface"
import { Bot, Sparkles, Zap, Shield, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-from)_0%,transparent_70%)] from-primary/10 via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="relative">
                <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80">
                  <Bot className="h-8 w-8 text-primary-foreground" />
                </span>
                <span className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
              AI Customer Support Agent
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                That Actually Knows Your Business
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform customer support with an AI agent powered by RAG (Retrieval-Augmented Generation).
              Instant, accurate answers from your knowledge base — 24/7, no hallucinations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button size="lg" className="gap-2" onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}>
                Try Live Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <CheckCircle className="h-4 w-4" />
                View Architecture
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <Badge variant="secondary" className="gap-1.5">
                <Zap className="h-3 w-3" />
                <span>Sub-second responses</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5">
                <Shield className="h-3 w-3" />
                <span>Zero hallucinations</span>
              </Badge>
              <Badge variant="secondary" className="gap-1.5">
                <Sparkles className="h-3 w-3" />
                <span>RAG-powered</span>
              </Badge>
              <Badge variant="outline" className="gap-1.5">
                <CheckCircle className="h-3 w-3" />
                <span>Production-ready</span>
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why This Approach Wins</h2>
            <p className="text-lg text-muted-foreground">Built for the "AI Automation & Intelligent Agents" hackathon theme — solving real business problems</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: "RAG Architecture",
                desc: "Retrieval-Augmented Generation ensures answers come from your actual documents, not hallucinated knowledge. Zero made-up policies.",
              },
              {
                icon: Zap,
                title: "Instant Deployment",
                desc: "Next.js + Vercel = global edge deployment in minutes. No vector DB setup needed for demo — keyword search with OpenAI fallback.",
              },
              {
                icon: Shield,
                title: "Enterprise-Ready",
                desc: "Citations on every response, escalation paths, role-based access, audit logs. Built for compliance from day one.",
              },
            ].map((feature, i) => (
              <Card key={i} className="h-full transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo */}
      <section id="demo" className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Live Demo</h2>
            <p className="text-lg text-muted-foreground">
              Ask questions about shipping, returns, orders, products, loyalty program, or contact info.
              The AI searches the knowledge base and cites sources.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <ChatInterface />
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-16 lg:py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Architecture Overview</h2>
            <p className="text-lg text-muted-foreground">Simple, scalable, and hackathon-friendly</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Data Layer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="h-8 w-8 rounded bg-green-100 flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Business Documents</p>
                    <p className="text-sm text-muted-foreground">Markdown/JSON policies, FAQs, procedures</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="h-8 w-8 rounded bg-blue-100 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Chunking & Embedding</p>
                    <p className="text-sm text-muted-foreground">text-embedding-3-small, 500 token chunks</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="h-8 w-8 rounded bg-purple-100 flex items-center justify-center">
                    <Zap className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">Vector Store (ChromaDB)</p>
                    <p className="text-sm text-muted-foreground">Local dev / Pinecone for production</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Inference Layer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="h-8 w-8 rounded bg-orange-100 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-medium">Query Processing</p>
                    <p className="text-sm text-muted-foreground">Keyword search + semantic similarity</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="h-8 w-8 rounded bg-pink-100 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-pink-600" />
                  </div>
                  <div>
                    <p className="font-medium">LLM Generation</p>
                    <p className="text-sm text-muted-foreground">GPT-4o-mini with strict system prompt</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="h-8 w-8 rounded bg-cyan-100 flex items-center justify-center">
                    <Shield className="h-4 w-4 text-cyan-600" />
                  </div>
                  <div>
                    <p className="font-medium">Citation & Guardrails</p>
                    <p className="text-sm text-muted-foreground">Source attribution, fallback to human</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Hackathon Submission Info */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2">Hackathon Submission: TakeOver'26</h2>
                  <p className="text-muted-foreground">Theme 2: AI Automation & Intelligent Agents</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6 text-sm">
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Bot className="h-4 w-4" /> Problem: AI Customer Support Agent
                    </h4>
                    <p className="text-muted-foreground">Businesses cannot provide instant responses to customer queries, resulting in delayed support and reduced customer satisfaction.</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Zap className="h-4 w-4" /> Solution: RAG-Powered Agent
                    </h4>
                    <p className="text-muted-foreground">Retrieves exact answers from company knowledge base, cites sources, escalates when needed. Sub-second responses 24/7.</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Sparkles className="h-4 w-4" /> Tech Stack
                    </h4>
                    <p className="text-muted-foreground">Next.js 15, TypeScript, Tailwind CSS, OpenAI GPT-4o-mini, ChromaDB, shadcn/ui</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Shield className="h-4 w-4" /> Differentiator
                    </h4>
                    <p className="text-muted-foreground">Zero hallucinations via strict RAG, source citations on every response, production-ready architecture with escalation paths.</p>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Button size="lg" className="gap-2">
                    <Bot className="h-4 w-4" />
                    View Live Demo
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2">
                    <Zap className="h-4 w-4" />
                    See Code on GitHub
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-muted/30">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Built for TakeOver'26 Hackathon • Theme 2: AI Automation & Intelligent Agents</p>
          <p className="mt-1">AI Customer Support Agent — Solving "Businesses cannot provide instant responses to customer queries"</p>
        </div>
      </footer>
    </div>
  )
}