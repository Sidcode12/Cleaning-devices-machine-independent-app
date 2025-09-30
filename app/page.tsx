// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import Link from "next/link"
// import { Navigation } from "@/components/navigation"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Shield, HardDrive, FileCheck, Activity, ArrowRight, Zap } from "lucide-react"
// import { getProfile, type User } from "@/lib/auth"
// import { listCertificates, type Certificate } from "@/lib/api"

// // Features for landing page and dashboard
// const features = [
//   {
//     icon: Shield,
//     title: "Secure Wipe",
//     description: "Military-grade data destruction with certified proof",
//     href: "/wipe",
//     color: "text-red-400",
//   },
//   {
//     icon: FileCheck,
//     title: "Certificate Verification",
//     description: "Verify authenticity of wipe certificates instantly",
//     href: "/verify",
//     color: "text-green-400",
//   },
//   {
//     icon: Activity,
//     title: "Drive Health",
//     description: "Monitor drive status and performance metrics",
//     href: "/health",
//     color: "text-blue-400",
//   },
//   {
//     icon: HardDrive,
//     title: "Certificate Management",
//     description: "View and manage all your certificates",
//     href: "/certificates",
//     color: "text-purple-400",
//   },
// ]

// export default function HomePage() {
//   const [user, setUser] = useState<User | null>(null)
//   const [certificates, setCertificates] = useState<Certificate[]>([])
//   const [loading, setLoading] = useState(true)
//   const router = useRouter()

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const profile = await getProfile()
//         if (!profile) {
//           setUser(null)
//         } else {
//           setUser(profile)
//           const certs = await listCertificates()
//           setCertificates(certs)
//         }
//       } catch {
//         setUser(null)
//       } finally {
//         setLoading(false)
//       }
//     }

//     loadData()
//   }, [router])

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
//       </div>
//     )
//   }

//   // ------------------- LANDING PAGE (Unauthenticated) -------------------
//   if (!user) {
//     return (
//       <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
//         <h1 className="text-5xl font-bold text-foreground mb-4 text-center">Welcome to SecureWipe</h1>
//         <p className="text-muted-foreground text-center mb-8 max-w-xl">
//           Military-grade data wiping, health monitoring, and certificate management. Keep your drives secure and data protected.
//         </p>
//         <div className="flex space-x-4 mb-12">
//           <Link href="/login">
//             <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Log In</Button>
//           </Link>
//           <Link href="/register">
//             <Button className="bg-green-500 hover:bg-green-600 text-white">Sign Up</Button>
//           </Link>
//         </div>

//         {/* Features Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full">
//           {features.map((feature) => {
//             const Icon = feature.icon
//             return (
//               <Card key={feature.title} className="bg-card border-border hover:border-accent/50 transition-colors group">
//                 <CardHeader>
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center space-x-3">
//                       <div className="p-2 rounded-lg bg-muted">
//                         <Icon className={`h-6 w-6 ${feature.color}`} />
//                       </div>
//                       <div>
//                         <CardTitle className="text-foreground">{feature.title}</CardTitle>
//                         <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
//                       </div>
//                     </div>
//                     <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <Link href={feature.href}>
//                     <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Get Started</Button>
//                   </Link>
//                 </CardContent>
//               </Card>
//             )
//           })}
//         </div>
//       </div>
//     )
//   }

//   // ------------------- DASHBOARD (Authenticated) -------------------
//   return (
//     <div className="min-h-screen bg-background">
//       <Navigation />
//       <div className="md:pl-64">
//         <main className="p-6">
//           {/* Header */}
//           <div className="mb-8">
//             <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user.username}</h1>
//             <p className="text-muted-foreground">Manage your secure drive operations and certificates</p>
//           </div>

//           {/* Stats Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             <Card className="bg-card border-border">
//               <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                 <CardTitle className="text-sm font-medium text-muted-foreground">Total Certificates</CardTitle>
//                 <FileCheck className="h-4 w-4 text-accent" />
//               </CardHeader>
//               <CardContent>
//                 <div className="text-2xl font-bold text-foreground">{certificates.length}</div>
//                 <p className="text-xs text-muted-foreground">Verified wipe certificates</p>
//               </CardContent>
//             </Card>

//             <Card className="bg-card border-border">
//               <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                 <CardTitle className="text-sm font-medium text-muted-foreground">Security Level</CardTitle>
//                 <Shield className="h-4 w-4 text-green-400" />
//               </CardHeader>
//               <CardContent>
//                 <div className="text-2xl font-bold text-foreground">Military</div>
//                 <p className="text-xs text-muted-foreground">DoD 5220.22-M compliant</p>
//               </CardContent>
//             </Card>

//             <Card className="bg-card border-border">
//               <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                 <CardTitle className="text-sm font-medium text-muted-foreground">System Status</CardTitle>
//                 <Zap className="h-4 w-4 text-accent" />
//               </CardHeader>
//               <CardContent>
//                 <div className="text-2xl font-bold text-green-400">Online</div>
//                 <p className="text-xs text-muted-foreground">All systems operational</p>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Features Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {features.map((feature) => {
//               const Icon = feature.icon
//               return (
//                 <Card
//                   key={feature.title}
//                   className="bg-card border-border hover:border-accent/50 transition-colors group"
//                 >
//                   <CardHeader>
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center space-x-3">
//                         <div className="p-2 rounded-lg bg-muted">
//                           <Icon className={`h-6 w-6 ${feature.color}`} />
//                         </div>
//                         <div>
//                           <CardTitle className="text-foreground">{feature.title}</CardTitle>
//                           <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
//                         </div>
//                       </div>
//                       <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
//                     </div>
//                   </CardHeader>
//                   <CardContent>
//                     <Link href={feature.href}>
//                       <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
//                         Get Started
//                       </Button>
//                     </Link>
//                   </CardContent>
//                 </Card>
//               )
//             })}
//           </div>

//           {/* Recent Certificates */}
//           {certificates.length > 0 && (
//             <Card className="mt-8 bg-card border-border">
//               <CardHeader>
//                 <CardTitle className="text-foreground">Recent Certificates</CardTitle>
//                 <CardDescription className="text-muted-foreground">Your latest wipe certificates</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   {certificates.slice(0, 3).map((cert) => (
//                     <div
//                       key={cert.certificate_id || cert.device_id || Math.random()}
//                       className="flex items-center justify-between p-3 rounded-lg bg-muted"
//                     >
//                       <div className="flex items-center space-x-3">
//                         <FileCheck className="h-5 w-5 text-accent" />
//                         <div>
//                           <p className="text-sm font-medium text-foreground">
//                             Certificate {cert.certificate_id ? cert.certificate_id.slice(0, 8) : "Unknown"}...
//                           </p>
//                           <p className="text-xs text-muted-foreground">Device: {cert.device_id || "Unknown"}</p>
//                         </div>
//                       </div>
//                       <Link href={`/certificates/${cert.certificate_id}`}>
//                         <Button
//                           variant="ghost"
//                           size="sm"
//                           className="text-accent hover:text-accent-foreground hover:bg-accent"
//                         >
//                           View
//                         </Button>
//                       </Link>
//                     </div>
//                   ))}
//                 </div>
//                 {certificates.length > 3 && (
//                   <div className="mt-4 text-center">
//                     <Link href="/certificates">
//                       <Button
//                         variant="outline"
//                         className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
//                       >
//                         View All Certificates
//                       </Button>
//                     </Link>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           )}
//         </main>
//       </div>
//     </div>
//   )
// }
"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, HardDrive, FileCheck, Activity, ArrowRight, Zap, CheckCircle2 } from "lucide-react"
import { getProfile, type User } from "@/lib/auth"
import { listCertificates, type Certificate } from "@/lib/api"

// Features for landing page and dashboard
const features = [
  {
    icon: Shield,
    title: "Secure Wipe",
    description: "Military-grade data destruction with certified proof",
    href: "/wipe",
    color: "text-red-600",
    bgColor: "bg-red-50",
    hoverBg: "hover:bg-red-100",
  },
  {
    icon: FileCheck,
    title: "Certificate Verification",
    description: "Verify authenticity of wipe certificates instantly",
    href: "/verify",
    color: "text-green-600",
    bgColor: "bg-green-50",
    hoverBg: "hover:bg-green-100",
  },
  {
    icon: Activity,
    title: "Drive Health",
    description: "Monitor drive status and performance metrics",
    href: "/health",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    hoverBg: "hover:bg-blue-100",
  },
  {
    icon: HardDrive,
    title: "Certificate Management",
    description: "View and manage all your certificates",
    href: "/certificates",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    hoverBg: "hover:bg-purple-100",
  },
]

const trustIndicators = [
  "Military-grade encryption",
  "DoD 5220.22-M compliant",
  "Instant verification",
  "Tamper-proof certificates"
]

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null)
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const loadData = async () => {
      try {
        const profile = await getProfile()
        if (!profile) {
          setUser(null)
        } else {
          setUser(profile)
          const certs = await listCertificates()
          setCertificates(certs)
        }
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading SecureWipe...</p>
        </div>
      </div>
    )
  }

  // ------------------- LANDING PAGE (Unauthenticated) -------------------
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Hero Section */}
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm">
              <Shield className="h-4 w-4" />
              Trusted by Security Professionals
            </div>
            
            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Secure Your Data with
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Military-Grade </span>
              Protection
            </h1>
            
            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
              Professional data wiping, health monitoring, and certificate management. 
              Keep your drives secure and your data protected with confidence.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/register">
                <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-6 text-lg font-semibold rounded-xl border-2 border-gray-300 shadow-md hover:shadow-lg transition-all duration-200">
                  Log In
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              {trustIndicators.map((indicator) => (
                <div key={indicator} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span className="font-medium">{indicator}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Everything You Need to Secure Your Data
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <Card 
                    key={feature.title} 
                    className="bg-white border-2 border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl ${feature.bgColor} ${feature.hoverBg} transition-colors group-hover:scale-110 duration-200`}>
                            <Icon className={`h-7 w-7 ${feature.color}`} />
                          </div>
                          <div>
                            <CardTitle className="text-xl text-gray-900 mb-2 font-bold">{feature.title}</CardTitle>
                            <CardDescription className="text-gray-600 text-base leading-relaxed">
                              {feature.description}
                            </CardDescription>
                          </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0" />
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <Link href={feature.href}>
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-5 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200">
                          Get Started
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-20 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Secure Your Data?
            </h3>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who trust SecureWipe for their data security needs.
            </p>
            <Link href="/register">
              <Button className="bg-white hover:bg-gray-100 text-blue-600 px-10 py-6 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                Start Your Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // ------------------- DASHBOARD (Authenticated) -------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      <div className="md:pl-64">
        <main className="p-6">
          {/* Header */}
          <div className="mb-8 bg-white rounded-2xl p-8 shadow-md border border-gray-200">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, {user.username}!</h1>
            <p className="text-gray-600 text-lg">Manage your secure drive operations and certificates with ease</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-white border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Certificates</CardTitle>
                <FileCheck className="h-5 w-5 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">{certificates.length}</div>
                <p className="text-sm text-gray-600 mt-1">Verified wipe certificates</p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-gray-200 hover:border-green-400 hover:shadow-lg transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Security Level</CardTitle>
                <Shield className="h-5 w-5 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">Military</div>
                <p className="text-sm text-gray-600 mt-1">DoD 5220.22-M compliant</p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-gray-200 hover:border-purple-400 hover:shadow-lg transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">System Status</CardTitle>
                <Zap className="h-5 w-5 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">Online</div>
                <p className="text-sm text-gray-600 mt-1">All systems operational</p>
              </CardContent>
            </Card>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card
                  key={feature.title}
                  className="bg-white border-2 border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${feature.bgColor} ${feature.hoverBg} transition-colors group-hover:scale-110 duration-200`}>
                          <Icon className={`h-7 w-7 ${feature.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-gray-900 mb-2 font-bold">{feature.title}</CardTitle>
                          <CardDescription className="text-gray-600 text-base">
                            {feature.description}
                          </CardDescription>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0" />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link href={feature.href}>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-5 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200">
                        Get Started
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Recent Certificates */}
          {certificates.length > 0 && (
            <Card className="bg-white border-2 border-gray-200 shadow-md">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 font-bold">Recent Certificates</CardTitle>
                <CardDescription className="text-gray-600 text-base">Your latest wipe certificates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {certificates.slice(0, 3).map((cert) => (
                    <div
                      key={cert.certificate_id || cert.device_id || Math.random()}
                      className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 transition-all duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-blue-100">
                          <FileCheck className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            Certificate {cert.certificate_id ? cert.certificate_id.slice(0, 8) : "Unknown"}...
                          </p>
                          <p className="text-xs text-gray-600">Device: {cert.device_id || "Unknown"}</p>
                        </div>
                      </div>
                      <Link href={`/certificates/${cert.certificate_id}`}>
                        <Button
                          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200"
                        >
                          View Details
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
                {certificates.length > 3 && (
                  <div className="mt-6 text-center">
                    <Link href="/certificates">
                      <Button className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 hover:border-blue-700 px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200">
                        View All Certificates
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}