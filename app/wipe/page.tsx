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
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Shield, AlertTriangle, CheckCircle, HardDrive } from "lucide-react"
// import { getProfile } from "@/lib/auth"
// import { startWipe } from "@/lib/api"

// export default function WipePage() {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [wiping, setWiping] = useState(false)
//   const [driveId, setDriveId] = useState("")
//   const [driveModel, setDriveModel] = useState("")
//   const [driveFirmware, setDriveFirmware] = useState("")
//   const [driveCapacity, setDriveCapacity] = useState("")
//   const [devPath, setDevPath] = useState("")
//   const [wipeMethod, setWipeMethod] = useState("")
//   const [error, setError] = useState("")
//   const [success, setSuccess] = useState(false)
//   const [certificateId, setCertificateId] = useState("")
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

//   const handleWipe = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setWiping(true)
//     setError("")

//     try {
//       const wipeData = {
//         device: {
//           id: driveId,
//           model: driveModel,
//           firmware: driveFirmware,
//           capacity_gb: Number.parseInt(driveCapacity),
//         },
//         dev_path: devPath,
//         method: wipeMethod,
//       }

//       const result = await startWipe(wipeData)


//       if (result.status == 'completed' || result.certificate_json) {
//           setSuccess(true)
//           setCertificateId(result.certificate_json?.certificate_id || "Generated")
//         } else {
//           setError(result.error || "Wipe operation failed")
//         }
//       } catch (err) {
//         setError(`Network error occurred:`)
//       }

//     setWiping(false)
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
//       </div>
//     )
//   }

//   if (!user) return null

//   if (success) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navigation />
//         <div className="md:pl-64">
//           <main className="p-6">
//             <Card className="max-w-2xl mx-auto bg-card border-border">
//               <CardContent className="pt-6">
//                 <div className="text-center">
//                   <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
//                   <h2 className="text-2xl font-bold text-foreground mb-2">Wipe Completed Successfully!</h2>
//                   <p className="text-muted-foreground mb-6">
//                     Your drive has been securely wiped and a certificate has been generated.
//                   </p>

//                   <div className="bg-muted p-4 rounded-lg mb-6">
//                     <p className="text-sm text-muted-foreground mb-1">Certificate ID</p>
//                     <p className="font-mono text-foreground">{certificateId}</p>
//                   </div>

//                   <div className="flex gap-4 justify-center">
//                     <Button
//                       onClick={() => router.push("/certificates")}
//                       className="bg-accent hover:bg-accent/90 text-accent-foreground"
//                     >
//                       View Certificates
//                     </Button>
//                     <Button
//                       variant="outline"
//                       onClick={() => window.location.reload()}
//                       className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
//                     >
//                       Wipe Another Drive
//                     </Button>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </main>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <Navigation />

//       <div className="md:pl-64">
//         <main className="p-6">
//           <div className="max-w-2xl mx-auto">
//             <div className="mb-8">
//               <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center">
//                 <Shield className="h-8 w-8 text-accent mr-3" />
//                 Secure Drive Wipe
//               </h1>
//               <p className="text-muted-foreground">Permanently destroy data with military-grade security standards</p>
//             </div>

//             {/* Warning Alert */}
//             <Alert className="mb-6 border-destructive bg-destructive/10">
//               <AlertTriangle className="h-4 w-4 text-destructive" />
//               <AlertDescription className="text-destructive">
//                 <strong>Warning:</strong> This operation will permanently destroy all data on the selected drive. This
//                 action cannot be undone. Ensure you have backed up any important data.
//               </AlertDescription>
//             </Alert>

//             <Card className="bg-card border-border">
//               <CardHeader>
//                 <CardTitle className="text-foreground flex items-center">
//                   <HardDrive className="h-5 w-5 text-accent mr-2" />
//                   Drive Information
//                 </CardTitle>
//                 <CardDescription className="text-muted-foreground">
//                   Enter the details of the drive you want to securely wipe
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <form onSubmit={handleWipe} className="space-y-6">
//                   {error && (
//                     <Alert className="border-destructive bg-destructive/10">
//                       <AlertDescription className="text-destructive">{error}</AlertDescription>
//                     </Alert>
//                   )}

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="space-y-2">
//                       <Label htmlFor="driveId" className="text-foreground">
//                         Drive ID / Serial Number
//                       </Label>
//                       <Input
//                         id="driveId"
//                         placeholder="e.g., WD-WCAV12345678"
//                         value={driveId}
//                         onChange={(e) => setDriveId(e.target.value)}
//                         required
//                         className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                       />
//                     </div>

//                     <div className="space-y-2">
//                       <Label htmlFor="driveModel" className="text-foreground">
//                         Drive Model
//                       </Label>
//                       <Input
//                         id="driveModel"
//                         placeholder="e.g., WD Blue SN570 1TB"
//                         value={driveModel}
//                         onChange={(e) => setDriveModel(e.target.value)}
//                         required
//                         className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                       />
//                     </div>

//                     <div className="space-y-2">
//                       <Label htmlFor="driveFirmware" className="text-foreground">
//                         Firmware Version
//                       </Label>
//                       <Input
//                         id="driveFirmware"
//                         placeholder="e.g., 233010WD"
//                         value={driveFirmware}
//                         onChange={(e) => setDriveFirmware(e.target.value)}
//                         required
//                         className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                       />
//                     </div>

//                     <div className="space-y-2">
//                       <Label htmlFor="driveCapacity" className="text-foreground">
//                         Capacity (GB)
//                       </Label>
//                       <Input
//                         id="driveCapacity"
//                         type="number"
//                         placeholder="e.g., 1000"
//                         value={driveCapacity}
//                         onChange={(e) => setDriveCapacity(e.target.value)}
//                         required
//                         className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                       />
//                     </div>

//                     <div className="space-y-2 md:col-span-2">
//                       <Label htmlFor="devPath" className="text-foreground">
//                         Device Path
//                       </Label>
//                       <Input
//                         id="devPath"
//                         placeholder="e.g., /dev/sda or \\?\PhysicalDrive0"
//                         value={devPath}
//                         onChange={(e) => setDevPath(e.target.value)}
//                         required
//                         className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                       />
//                     </div>
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="wipeMethod" className="text-foreground">
//                       Wipe Method
//                     </Label>
//                     <Select value={wipeMethod} onValueChange={setWipeMethod} required>
//                       <SelectTrigger className="bg-input border-border text-foreground focus:ring-accent focus:border-accent">
//                         <SelectValue placeholder="Select a wipe method" />
//                       </SelectTrigger>
//                       <SelectContent className="bg-popover border-border">
//                         <SelectItem
//                           value="dod_5220_22_m"
//                           className="text-foreground hover:bg-accent hover:text-accent-foreground"
//                         >
//                           DoD 5220.22-M (3-pass)
//                         </SelectItem>
//                         <SelectItem
//                           value="nist_800_88"
//                           className="text-foreground hover:bg-accent hover:text-accent-foreground"
//                         >
//                           NIST 800-88 (1-pass)
//                         </SelectItem>
//                         <SelectItem
//                           value="gutmann"
//                           className="text-foreground hover:bg-accent hover:text-accent-foreground"
//                         >
//                           Gutmann Method (35-pass)
//                         </SelectItem>
//                         <SelectItem
//                           value="random_overwrite"
//                           className="text-foreground hover:bg-accent hover:text-accent-foreground"
//                         >
//                           Random Overwrite (7-pass)
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div className="bg-muted p-4 rounded-lg">
//                     <h4 className="font-medium text-foreground mb-2">Security Standards</h4>
//                     <ul className="text-sm text-muted-foreground space-y-1">
//                       <li>• Military-grade data destruction</li>
//                       <li>• Cryptographically signed certificates</li>
//                       <li>• Compliance with DoD and NIST standards</li>
//                       <li>• Tamper-evident verification</li>
//                     </ul>
//                   </div>

//                   <Button
//                     type="submit"
//                     className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
//                     disabled={wiping}
//                   >
//                     {wiping ? (
//                       <div className="flex items-center">
//                         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent-foreground mr-2"></div>
//                         Wiping Drive...
//                       </div>
//                     ) : (
//                       <>
//                         <Shield className="h-4 w-4 mr-2" />
//                         Start Secure Wipe
//                       </>
//                     )}
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, AlertTriangle, CheckCircle, HardDrive, Server, Cpu, Database } from "lucide-react"
import { getProfile } from "@/lib/auth"
import { startWipe } from "@/lib/api"

export default function WipePage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [wiping, setWiping] = useState(false)
  const [driveId, setDriveId] = useState("")
  const [driveModel, setDriveModel] = useState("")
  const [driveFirmware, setDriveFirmware] = useState("")
  const [driveCapacity, setDriveCapacity] = useState("")
  const [devPath, setDevPath] = useState("")
  const [wipeMethod, setWipeMethod] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [certificateId, setCertificateId] = useState("")
  const router = useRouter()

  useEffect(() => {
    const loadUser = async () => {
      // const profile = await getProfile()
      // if (!profile) {
      //   router.push("/login")
      //   return
      // }
      // setUser(profile)
      setLoading(false)
    }
    loadUser()
  }, [router])

  const handleWipe = async (e: React.FormEvent) => {
    e.preventDefault()
    setWiping(true)
    setError("")

    try {
      const wipeData = {
        device: {
          id: driveId,
          model: driveModel,
          firmware: driveFirmware,
          capacity_gb: Number.parseInt(driveCapacity),
        },
        dev_path: devPath,
        method: wipeMethod,
      }

      const result = await startWipe(wipeData)


      if (result.status == 'completed' || result.certificate_json) {
          setSuccess(true)
          setCertificateId(result.certificate_json?.certificate_id || "Generated")
        } else {
          setError(result.error || "Wipe operation failed")
        }
      } catch (err) {
        setError(`Network error occurred:`)
      }

    setWiping(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading secure wipe...</p>
        </div>
      </div>
    )
  }

  // if (!user) return null

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Navigation />
        <div className="md:pl-64">
          <main className="p-6">
            <Card className="max-w-2xl mx-auto bg-white border-2 border-gray-200 shadow-xl">
              <CardContent className="pt-12 pb-12">
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
                    <div className="relative bg-gradient-to-br from-green-400 to-green-600 p-4 rounded-full">
                      <CheckCircle className="h-16 w-16 text-white" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">Wipe Completed Successfully!</h2>
                  <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                    Your drive has been securely wiped and a certificate has been generated.
                  </p>

                  <div className="bg-gray-50 p-6 rounded-xl mb-8 border-2 border-gray-200">
                    <p className="text-sm font-semibold text-gray-600 mb-2">Certificate ID</p>
                    <p className="font-mono text-lg text-gray-900 break-all">{certificateId}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={() => router.push("/certificates")}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                    >
                      View Certificates
                    </Button>
                    <Button
                      onClick={() => window.location.reload()}
                      className="bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300 hover:border-gray-400 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
                    >
                      Wipe Another Drive
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />

      <div className="md:pl-64">
        <main className="p-6">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8 bg-white rounded-2xl p-6 shadow-md border-2 border-gray-200">
              <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center">
                <div className="p-2 bg-red-100 rounded-xl mr-3">
                  <Shield className="h-8 w-8 text-red-600" />
                </div>
                Secure Drive Wipe
              </h1>
              <p className="text-gray-600 text-lg">Permanently destroy data with military-grade security standards</p>
            </div>

            {/* Warning Alert */}
            <Alert className="mb-6 border-2 border-red-300 bg-red-50 shadow-md">
              <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />
              <AlertDescription className="text-red-700 font-medium">
                <strong>Warning:</strong> This operation will permanently destroy all data on the selected drive. This
                action cannot be undone. Ensure you have backed up any important data.
              </AlertDescription>
            </Alert>

            <Card className="bg-white border-2 border-gray-200 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg mr-2">
                    <HardDrive className="h-6 w-6 text-purple-600" />
                  </div>
                  Drive Information
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  Enter the details of the drive you want to securely wipe
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleWipe} className="space-y-6">
                  {error && (
                    <Alert className="border-2 border-red-300 bg-red-50">
                      <AlertDescription className="text-red-700 font-medium">{error}</AlertDescription>
                    </Alert>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                    <div className="space-y-2">
                      <Label htmlFor="driveModel" className="text-gray-700 font-semibold text-sm">
                        Drive Model
                      </Label>
                      <div className="relative">
                        <Server className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="driveModel"
                          placeholder="e.g., WD Blue SN570 1TB"
                          value={driveModel}
                          onChange={(e) => setDriveModel(e.target.value)}
                          required
                          className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="driveFirmware" className="text-gray-700 font-semibold text-sm">
                        Firmware Version
                      </Label>
                      <div className="relative">
                        <Cpu className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="driveFirmware"
                          placeholder="e.g., 233010WD"
                          value={driveFirmware}
                          onChange={(e) => setDriveFirmware(e.target.value)}
                          required
                          className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="driveCapacity" className="text-gray-700 font-semibold text-sm">
                        Capacity (GB)
                      </Label>
                      <div className="relative">
                        <Database className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="driveCapacity"
                          type="number"
                          placeholder="e.g., 1000"
                          value={driveCapacity}
                          onChange={(e) => setDriveCapacity(e.target.value)}
                          required
                          className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="devPath" className="text-gray-700 font-semibold text-sm">
                        Device Path
                      </Label>
                      <div className="relative">
                        <HardDrive className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="devPath"
                          placeholder="e.g., /dev/sda or \\?\PhysicalDrive0"
                          value={devPath}
                          onChange={(e) => setDevPath(e.target.value)}
                          required
                          className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="wipeMethod" className="text-gray-700 font-semibold text-sm">
                      Wipe Method
                    </Label>
                    <Select value={wipeMethod} onValueChange={setWipeMethod} required>
                      <SelectTrigger className="bg-gray-50 border-2 border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-12 rounded-lg">
                        <SelectValue placeholder="Select a wipe method" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-2 border-gray-200">
                        <SelectItem
                          value="dod_5220_22_m"
                          className="text-gray-900 hover:bg-blue-50 focus:bg-blue-100"
                        >
                          DoD 5220.22-M (3-pass)
                        </SelectItem>
                        <SelectItem
                          value="nist_800_88"
                          className="text-gray-900 hover:bg-blue-50 focus:bg-blue-100"
                        >
                          NIST 800-88 (1-pass)
                        </SelectItem>
                        <SelectItem
                          value="gutmann"
                          className="text-gray-900 hover:bg-blue-50 focus:bg-blue-100"
                        >
                          Gutmann Method (35-pass)
                        </SelectItem>
                        <SelectItem
                          value="random_overwrite"
                          className="text-gray-900 hover:bg-blue-50 focus:bg-blue-100"
                        >
                          Random Overwrite (7-pass)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                      <Shield className="h-5 w-5 text-blue-600 mr-2" />
                      Security Standards
                    </h4>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        Military-grade data destruction
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        Cryptographically signed certificates
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        Compliance with DoD and NIST standards
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        Tamper-evident verification
                      </li>
                    </ul>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white h-12 text-base font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02]"
                    disabled={wiping}
                  >
                    {wiping ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                        Wiping Drive...
                      </div>
                    ) : (
                      <>
                        <Shield className="h-5 w-5 mr-2" />
                        Start Secure Wipe
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}