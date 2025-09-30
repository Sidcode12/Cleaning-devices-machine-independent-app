// "use client"
// import type React from "react"
// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Navigation } from "@/components/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import { Activity, HardDrive, Thermometer, AlertTriangle, CheckCircle, RefreshCw } from "lucide-react"
// import { getProfile } from "@/lib/auth"
// import { checkDriveHealth } from "@/lib/api"

// interface DriveHealth {
//   health_score: number
//   health_class: number
//   prediction: string
//   message: string
//   temperature: number
//   smart_status: string
//   errors?: string[]
// }

// export default function HealthPage() {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [checking, setChecking] = useState(false)
//   const [driveId, setDriveId] = useState("")
//   const [healthData, setHealthData] = useState<DriveHealth | null>(null)
//   const [error, setError] = useState("")
//   const router = useRouter()

//   useEffect(() => {
//     const loadUser = async () => {
//       const profile = await getProfile()
//       if (!profile) {
//         router.push("/login")
//         return
//       }
//       setUser(profile)
//       setLoading(false)
//     }
//     loadUser()
//   }, [router])

//   const handleHealthCheck = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setChecking(true)
//     setError("")
//     setHealthData(null)

//     try {
//       const result = await checkDriveHealth({ drive_id: driveId })
//       setHealthData(result)
//     } catch (err: any) {
//       setError(err.message || "Failed to check drive health. Please try again.")
//     }

//     setChecking(false)
//   }

//   const getScoreColor = (score: number) => {
//     if (score < 0.3) return "text-green-500"
//     if (score < 0.5) return "text-yellow-500"
//     if (score < 0.8) return "text-orange-500"
//     return "text-red-500"
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
//       </div>
//     )
//   }

//   if (!user) return null

//   const { prediction = "N/A", message = "No message", temperature = 0, smart_status = "Unknown", errors = [] } = healthData || {}

//   return (
//     <div className="min-h-screen bg-background relative">
//       <Navigation />

//       <div className="md:pl-64">
//         <main className="p-6">
//           <div className="max-w-4xl mx-auto">
//             <div className="mb-8">
//               <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center">
//                 <Activity className="h-8 w-8 text-accent mr-3" />
//                 Drive Health Monitor
//               </h1>
//               <p className="text-muted-foreground">Monitor drive performance, temperature, and SMART status</p>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//               {/* Health Check Form */}
//               <div className="lg:col-span-1 relative">
//                 {checking && (
//                   <div className="absolute inset-0 bg-black/10 flex items-center justify-center z-10 rounded-lg">
//                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
//                   </div>
//                 )}
//                 <Card className="bg-card border-border">
//                   <CardHeader>
//                     <CardTitle className="text-foreground flex items-center">
//                       <HardDrive className="h-5 w-5 text-accent mr-2" />
//                       Check Drive Health
//                     </CardTitle>
//                     <CardDescription className="text-muted-foreground">
//                       Enter drive ID to check health status
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <form onSubmit={handleHealthCheck} className="space-y-4">
//                       {error && (
//                         <Alert className="border-destructive bg-destructive/10">
//                           <AlertDescription className="text-destructive">{error}</AlertDescription>
//                         </Alert>
//                       )}

//                       <div className="space-y-2">
//                         <Label htmlFor="driveId" className="text-foreground">
//                           Drive ID / Serial Number
//                         </Label>
//                         <Input
//                           id="driveId"
//                           placeholder="e.g., WD-WCAV12345678"
//                           value={driveId}
//                           onChange={(e) => setDriveId(e.target.value)}
//                           required
//                           className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                         />
//                       </div>

//                       <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={checking}>
//                         {checking ? (
//                           <div className="flex items-center">
//                             <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent-foreground mr-2"></div>
//                             Checking...
//                           </div>
//                         ) : (
//                           <>
//                             <RefreshCw className="h-4 w-4 mr-2" />
//                             Check Health
//                           </>
//                         )}
//                       </Button>
//                     </form>
//                   </CardContent>
//                 </Card>

//                 {/* Health Tips */}
//                 <Card className="mt-6 bg-card border-border">
//                   <CardHeader>
//                     <CardTitle className="text-foreground">Health Monitoring Tips</CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-3 text-sm text-muted-foreground">
//                       <p>• Regular health checks help prevent data loss</p>
//                       <p>• Monitor temperature to avoid overheating</p>
//                       <p>• SMART errors indicate potential drive failure</p>
//                       <p>• Backup important data if warnings appear</p>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </div>

//               {/* Health Results */}
//               <div className="lg:col-span-2">
//                 {healthData ? (
//                   <div className="space-y-6">
//                     {/* Failure Analysis */}
//                     <Card className="bg-card border-border mt-6">
//                       <CardHeader>
//                         <CardTitle className={`text-foreground flex items-center ${getScoreColor(healthData.health_score)}`}>
//                           <Activity className="h-5 w-5 mr-2" />
//                           Failure Analysis
//                         </CardTitle>
//                       </CardHeader>
//                       <CardContent>
//                         <div className="space-y-2 text-sm text-muted-foreground">
//                           <p>
//                             <strong>Failure Score:</strong> {prediction}
//                           </p>
//                           <p>
//                             <strong>Message:</strong> {message}
//                           </p>
//                           <p className="text-xs">
//                             Failure score represents the probability of drive failure. A higher score indicates greater risk.
//                           </p>
//                         </div>
//                       </CardContent>
//                     </Card>

//                     {/* Metrics Grid */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       {/* Temperature */}
//                       <Card className="bg-card border-border">
//                         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                           <CardTitle className="text-sm font-medium text-muted-foreground">Temperature</CardTitle>
//                           <Thermometer className="h-4 w-4 text-accent" />
//                         </CardHeader>
//                         <CardContent>
//                           <div className="text-2xl font-bold text-foreground">{temperature}°C</div>
//                           <p className="text-xs text-muted-foreground">
//                             {temperature < 45
//                               ? "Normal operating temperature"
//                               : temperature < 60
//                               ? "Elevated temperature"
//                               : "High temperature warning"}
//                           </p>
//                         </CardContent>
//                       </Card>

//                       {/* SMART Status */}
//                       <Card className="bg-card border-border">
//                         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                           <CardTitle className="text-sm font-medium text-muted-foreground">SMART Status</CardTitle>
//                           <Activity className="h-4 w-4 text-accent" />
//                         </CardHeader>
//                         <CardContent>
//                           <div className="text-2xl font-bold text-foreground">{smart_status}</div>
//                           <p className="text-xs text-muted-foreground">
//                             Self-Monitoring Analysis and Reporting Technology
//                           </p>
//                         </CardContent>
//                       </Card>
//                     </div>

//                     {/* Errors */}
//                     {errors.length > 0 && (
//                       <Card className="bg-card border-border">
//                         <CardHeader>
//                           <CardTitle className="text-foreground flex items-center">
//                             <AlertTriangle className="h-5 w-5 text-destructive mr-2" />
//                             Detected Issues
//                           </CardTitle>
//                         </CardHeader>
//                         <CardContent>
//                           <div className="space-y-2">
//                             {errors.map((error, index) => (
//                               <Alert key={index} className="border-destructive bg-destructive/10">
//                                 <AlertDescription className="text-destructive">{error}</AlertDescription>
//                               </Alert>
//                             ))}
//                           </div>
//                         </CardContent>
//                       </Card>
//                     )}
//                   </div>
//                 ) : (
//                   <Card className="bg-card border-border">
//                     <CardContent className="pt-6">
//                       <div className="text-center py-12">
//                         <HardDrive className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
//                         <h3 className="text-lg font-medium text-foreground mb-2">No Health Data</h3>
//                         <p className="text-muted-foreground">
//                           Enter a drive ID and click "Check Health" to view drive status and metrics
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 )}
//               </div>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   )
// }
"use client"
import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Activity, HardDrive, Thermometer, AlertTriangle, CheckCircle, RefreshCw, TrendingUp, Shield } from "lucide-react"
import { getProfile } from "@/lib/auth"
import { checkDriveHealth } from "@/lib/api"

interface DriveHealth {
  health_score: number
  health_class: number
  prediction: string
  message: string
  temperature: number
  smart_status: string
  errors?: string[]
}

export default function HealthPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [checking, setChecking] = useState(false)
  const [driveId, setDriveId] = useState("")
  const [healthData, setHealthData] = useState<DriveHealth | null>(null)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    const loadUser = async () => {
      const profile = await getProfile()
      if (!profile) {
        router.push("/login")
        return
      }
      setUser(profile)
      setLoading(false)
    }
    loadUser()
  }, [router])

  const handleHealthCheck = async (e: React.FormEvent) => {
    e.preventDefault()
    setChecking(true)
    setError("")
    setHealthData(null)

    try {
      const result = await checkDriveHealth({ drive_id: driveId })
      setHealthData(result)
    } catch (err: any) {
      setError(err.message || "Failed to check drive health. Please try again.")
    }

    setChecking(false)
  }

  const getScoreColor = (score: number) => {
    if (score < 0.3) return "text-green-600"
    if (score < 0.5) return "text-yellow-600"
    if (score < 0.8) return "text-orange-600"
    return "text-red-600"
  }

  const getScoreBgColor = (score: number) => {
    if (score < 0.3) return "bg-green-100 border-green-300"
    if (score < 0.5) return "bg-yellow-100 border-yellow-300"
    if (score < 0.8) return "bg-orange-100 border-orange-300"
    return "bg-red-100 border-red-300"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading health monitor...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const { prediction = "N/A", message = "No message", temperature = 0, smart_status = "Unknown", errors = [] } = healthData || {}

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative">
      <Navigation />

      <div className="md:pl-64">
        <main className="p-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 bg-white rounded-2xl p-6 shadow-md border-2 border-gray-200">
              <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center">
                <div className="p-2 bg-blue-100 rounded-xl mr-3">
                  <Activity className="h-8 w-8 text-blue-600" />
                </div>
                Drive Health Monitor
              </h1>
              <p className="text-gray-600 text-lg">Monitor drive performance, temperature, and SMART status</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Health Check Form */}
              <div className="lg:col-span-1 relative">
                {checking && (
                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 rounded-lg">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-200 border-t-blue-600 mx-auto mb-3"></div>
                      <p className="text-gray-600 font-medium">Analyzing drive...</p>
                    </div>
                  </div>
                )}
                <Card className="bg-white border-2 border-gray-200 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                      <div className="p-2 bg-purple-100 rounded-lg mr-2">
                        <HardDrive className="h-5 w-5 text-purple-600" />
                      </div>
                      Check Drive Health
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Enter drive ID to check health status
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleHealthCheck} className="space-y-4">
                      {error && (
                        <Alert className="border-2 border-red-300 bg-red-50">
                          <AlertDescription className="text-red-700 font-medium">{error}</AlertDescription>
                        </Alert>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="driveId" className="text-gray-700 font-semibold text-sm">
                          Drive ID / Serial Number
                        </Label>
                        <div className="relative">
                          <HardDrive className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <Input
                            id="driveId"
                            placeholder="e.g., WD-WCAV12345678"
                            value={driveId}
                            onChange={(e) => setDriveId(e.target.value)}
                            required
                            className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                          />
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white h-12 text-base font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02]" 
                        disabled={checking}
                      >
                        {checking ? (
                          <div className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                            Checking...
                          </div>
                        ) : (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Check Health
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Health Tips */}
                <Card className="mt-6 bg-white border-2 border-gray-200 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
                      <Shield className="h-5 w-5 text-blue-600 mr-2" />
                      Health Monitoring Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm text-gray-700">
                      <div className="flex items-start bg-blue-50 rounded-lg p-3 border border-blue-200">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <p>Regular health checks help prevent data loss</p>
                      </div>
                      <div className="flex items-start bg-blue-50 rounded-lg p-3 border border-blue-200">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <p>Monitor temperature to avoid overheating</p>
                      </div>
                      <div className="flex items-start bg-blue-50 rounded-lg p-3 border border-blue-200">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <p>SMART errors indicate potential drive failure</p>
                      </div>
                      <div className="flex items-start bg-blue-50 rounded-lg p-3 border border-blue-200">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        <p>Backup important data if warnings appear</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Health Results */}
              <div className="lg:col-span-2">
                {healthData ? (
                  <div className="space-y-6">
                    {/* Failure Analysis */}
                    <Card className={`border-2 shadow-md ${getScoreBgColor(healthData.health_score)}`}>
                      <CardHeader>
                        <CardTitle className={`text-xl font-bold flex items-center ${getScoreColor(healthData.health_score)}`}>
                          <TrendingUp className="h-6 w-6 mr-2" />
                          Failure Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
                            <p className="text-sm font-semibold text-gray-600 mb-1">Failure Score</p>
                            <p className={`text-2xl font-bold ${getScoreColor(healthData.health_score)}`}>{prediction}</p>
                          </div>
                          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
                            <p className="text-sm font-semibold text-gray-600 mb-1">Message</p>
                            <p className="text-gray-900 font-medium">{message}</p>
                          </div>
                          <p className="text-xs text-gray-700 bg-white rounded-lg p-3 border border-gray-200">
                            <strong>Note:</strong> Failure score represents the probability of drive failure. A higher score indicates greater risk.
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Temperature */}
                      <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-all duration-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Temperature</CardTitle>
                          <div className="p-2 bg-orange-100 rounded-lg">
                            <Thermometer className="h-5 w-5 text-orange-600" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-bold text-gray-900 mb-2">{temperature}°C</div>
                          <p className={`text-sm font-medium ${
                            temperature < 45
                              ? "text-green-600"
                              : temperature < 60
                              ? "text-yellow-600"
                              : "text-red-600"
                          }`}>
                            {temperature < 45
                              ? "Normal operating temperature"
                              : temperature < 60
                              ? "Elevated temperature"
                              : "High temperature warning"}
                          </p>
                        </CardContent>
                      </Card>

                      {/* SMART Status */}
                      <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-all duration-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">SMART Status</CardTitle>
                          <div className="p-2 bg-green-100 rounded-lg">
                            <Activity className="h-5 w-5 text-green-600" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-bold text-gray-900 mb-2">{smart_status}</div>
                          <p className="text-sm text-gray-600">
                            Self-Monitoring Analysis and Reporting Technology
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Errors */}
                    {errors.length > 0 && (
                      <Card className="bg-white border-2 border-red-300 shadow-md">
                        <CardHeader>
                          <CardTitle className="text-xl font-bold text-red-700 flex items-center">
                            <AlertTriangle className="h-6 w-6 mr-2" />
                            Detected Issues
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {errors.map((error, index) => (
                              <Alert key={index} className="border-2 border-red-300 bg-red-50">
                                <AlertDescription className="text-red-700 font-medium flex items-start">
                                  <AlertTriangle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                                  {error}
                                </AlertDescription>
                              </Alert>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                ) : (
                  <Card className="bg-white border-2 border-gray-200 shadow-md">
                    <CardContent className="pt-6">
                      <div className="text-center py-12">
                        <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                          <HardDrive className="h-10 w-10 text-blue-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">No Health Data</h3>
                        <p className="text-gray-600 text-lg max-w-md mx-auto">
                          Enter a drive ID and click "Check Health" to view drive status and metrics
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}