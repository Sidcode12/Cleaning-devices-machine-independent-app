// "use client"

// import { useState, useEffect } from "react"
// import { useRouter, useParams } from "next/navigation"
// import Link from "next/link"
// import { Navigation } from "@/components/navigation"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { ArrowLeft, FileCheck, Download, Shield, HardDrive } from "lucide-react"
// import { getProfile } from "@/lib/auth"
// import { getCertificate, downloadCertificatePDF } from "@/lib/api"

// export default function CertificateDetailPage() {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [downloading, setDownloading] = useState(false)
//   const [certificate, setCertificate] = useState<any>(null)
//   const [error, setError] = useState("")
//   const router = useRouter()
//   const params = useParams()
//   const certificateId = params.id as string

//   useEffect(() => {
//     const loadData = async () => {
//       const profile = await getProfile()
//       if (!profile) {
//         router.push("/login")
//         return
//       }

//       setUser(profile)

//       try {
//         const cert = await getCertificate(certificateId)
//         setCertificate(cert)
//       } catch (err) {
//         setError("Failed to load certificate details")
//       }

//       setLoading(false)
//     }

//     loadData()
//   }, [router, certificateId])

//   const handleDownload = async () => {
//     setDownloading(true)
//     try {
//       await downloadCertificatePDF(certificateId)
//     } catch (error) {
//       console.error("Download failed:", error)
//     }
//     setDownloading(false)
//   }

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//       timeZoneName: "short",
//     })
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
//       </div>
//     )
//   }

//   if (!user) return null

//   if (error || !certificate) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navigation />
//         <div className="md:pl-64">
//           <main className="p-6">
//             <div className="max-w-4xl mx-auto">
//               <Card className="bg-card border-border">
//                 <CardContent className="pt-6">
//                   <div className="text-center py-12">
//                     <FileCheck className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
//                     <h3 className="text-lg font-medium text-foreground mb-2">Certificate Not Found</h3>
//                     <p className="text-muted-foreground mb-4">
//                       The requested certificate could not be found or you don't have access to it.
//                     </p>
//                     <Link href="/certificates">
//                       <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
//                         Back to Certificates
//                       </Button>
//                     </Link>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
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
//           <div className="max-w-4xl mx-auto">
//             {/* Header */}
//             <div className="mb-8">
//               <Link href="/certificates">
//                 <Button variant="ghost" className="mb-4 text-muted-foreground hover:text-foreground">
//                   <ArrowLeft className="h-4 w-4 mr-2" />
//                   Back to Certificates
//                 </Button>
//               </Link>

//               <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//                 <div>
//                   <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center">
//                     <FileCheck className="h-8 w-8 text-accent mr-3" />
//                     Certificate Details
//                   </h1>
//                   <p className="text-muted-foreground">Secure wipe certificate verification and details</p>
//                 </div>

//                 <Button
//                   onClick={handleDownload}
//                   disabled={downloading}
//                   className="bg-accent hover:bg-accent/90 text-accent-foreground"
//                 >
//                   {downloading ? (
//                     <div className="flex items-center">
//                       <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent-foreground mr-2"></div>
//                       Downloading...
//                     </div>
//                   ) : (
//                     <>
//                       <Download className="h-4 w-4 mr-2" />
//                       Download PDF
//                     </>
//                   )}
//                 </Button>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//               {/* Certificate Overview */}
//               <div className="lg:col-span-2 space-y-6">
//                 <Card className="bg-card border-border">
//                   <CardHeader>
//                     <div className="flex items-center justify-between">
//                       <CardTitle className="text-foreground">Certificate Information</CardTitle>
//                       <Badge variant="secondary" className="bg-green-400/10 text-green-400 border-green-400/20">
//                         Verified
//                       </Badge>
//                     </div>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       <div>
//                         <p className="text-sm text-muted-foreground">Certificate ID</p>
//                         <p className="font-mono text-foreground break-all">{certificate.certificate_id}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">Issuer</p>
//                         <p className="text-foreground">{certificate.issuer}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">User ID</p>
//                         <p className="font-mono text-foreground">{certificate.user_id}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">Issue Date</p>
//                         <p className="text-foreground">{formatDate(certificate.created_at)}</p>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>

//                 {/* Device Information */}
//                 <Card className="bg-card border-border">
//                   <CardHeader>
//                     <CardTitle className="text-foreground flex items-center">
//                       <HardDrive className="h-5 w-5 text-accent mr-2" />
//                       Device Information
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       <div>
//                         <p className="text-sm text-muted-foreground">Device ID</p>
//                         <p className="font-mono text-foreground">{certificate.device_id}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">Model</p>
//                         <p className="text-foreground">{certificate.device?.model || "N/A"}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">Firmware</p>
//                         <p className="text-foreground">{certificate.device?.firmware || "N/A"}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">Capacity</p>
//                         <p className="text-foreground">{certificate.device?.capacity_gb || "N/A"} GB</p>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>

//                 {/* Wipe Details */}
//                 <Card className="bg-card border-border">
//                   <CardHeader>
//                     <CardTitle className="text-foreground flex items-center">
//                       <Shield className="h-5 w-5 text-accent mr-2" />
//                       Wipe Operation Details
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     {certificate.wipe && (
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                           <p className="text-sm text-muted-foreground">Wipe Method</p>
//                           <p className="text-foreground">{certificate.wipe.method || "N/A"}</p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Passes</p>
//                           <p className="text-foreground">{certificate.wipe.passes || "N/A"}</p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Start Time</p>
//                           <p className="text-foreground">
//                             {certificate.wipe.start_time ? formatDate(certificate.wipe.start_time) : "N/A"}
//                           </p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">End Time</p>
//                           <p className="text-foreground">
//                             {certificate.wipe.end_time ? formatDate(certificate.wipe.end_time) : "N/A"}
//                           </p>
//                         </div>
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//               </div>

//               {/* Sidebar */}
//               <div className="space-y-6">
//                 {/* Security Status */}
//                 <Card className="bg-card border-border">
//                   <CardHeader>
//                     <CardTitle className="text-foreground">Security Status</CardTitle>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <span className="text-muted-foreground">Digital Signature</span>
//                       <Badge variant="secondary" className="bg-green-400/10 text-green-400 border-green-400/20">
//                         Valid
//                       </Badge>
//                     </div>
//                     <div className="flex items-center justify-between">
//                       <span className="text-muted-foreground">Tamper Detection</span>
//                       <Badge variant="secondary" className="bg-green-400/10 text-green-400 border-green-400/20">
//                         Intact
//                       </Badge>
//                     </div>
//                     <div className="flex items-center justify-between">
//                       <span className="text-muted-foreground">Chain of Trust</span>
//                       <Badge variant="secondary" className="bg-green-400/10 text-green-400 border-green-400/20">
//                         Verified
//                       </Badge>
//                     </div>
//                   </CardContent>
//                 </Card>

//                 {/* Compliance */}
//                 <Card className="bg-card border-border">
//                   <CardHeader>
//                     <CardTitle className="text-foreground">Compliance Standards</CardTitle>
//                   </CardHeader>
//                   <CardContent className="space-y-3">
//                     <div className="flex items-center">
//                       <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
//                       <span className="text-foreground">DoD 5220.22-M</span>
//                     </div>
//                     <div className="flex items-center">
//                       <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
//                       <span className="text-foreground">NIST 800-88</span>
//                     </div>
//                     <div className="flex items-center">
//                       <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
//                       <span className="text-foreground">HIPAA Compliant</span>
//                     </div>
//                     <div className="flex items-center">
//                       <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
//                       <span className="text-foreground">GDPR Compliant</span>
//                     </div>
//                   </CardContent>
//                 </Card>

//                 {/* Actions */}
//                 <Card className="bg-card border-border">
//                   <CardHeader>
//                     <CardTitle className="text-foreground">Actions</CardTitle>
//                   </CardHeader>
//                   <CardContent className="space-y-3">
//                     <Link href="/verify">
//                       <Button
//                         variant="outline"
//                         className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
//                       >
//                         <FileCheck className="h-4 w-4 mr-2" />
//                         Verify Certificate
//                       </Button>
//                     </Link>
//                     <Link href="/certificates">
//                       <Button
//                         variant="outline"
//                         className="w-full border-border text-foreground hover:bg-muted bg-transparent"
//                       >
//                         View All Certificates
//                       </Button>
//                     </Link>
//                   </CardContent>
//                 </Card>
//               </div>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   )
// }
"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, FileCheck, Download, Shield, HardDrive, CheckCircle2, Clock } from "lucide-react"
import { getProfile } from "@/lib/auth"
import { getCertificate, downloadCertificatePDF } from "@/lib/api"

export default function CertificateDetailPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)
  const [certificate, setCertificate] = useState<any>(null)
  const [error, setError] = useState("")
  const router = useRouter()
  const params = useParams()
  const certificateId = params.id as string

  useEffect(() => {
    const loadData = async () => {
      const profile = await getProfile()
      if (!profile) {
        router.push("/login")
        return
      }

      setUser(profile)

      try {
        const cert = await getCertificate(certificateId)
        setCertificate(cert)
      } catch (err) {
        setError("Failed to load certificate details")
      }

      setLoading(false)
    }

    loadData()
  }, [router, certificateId])

  const handleDownload = async () => {
    setDownloading(true)
    try {
      await downloadCertificatePDF(certificateId)
    } catch (error) {
      console.error("Download failed:", error)
    }
    setDownloading(false)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading certificate details...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  if (error || !certificate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Navigation />
        <div className="md:pl-64">
          <main className="p-6">
            <div className="max-w-4xl mx-auto">
              <Card className="bg-white border-2 border-gray-200 shadow-xl">
                <CardContent className="pt-6">
                  <div className="text-center py-12">
                    <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FileCheck className="h-10 w-10 text-gray-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Certificate Not Found</h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      The requested certificate could not be found or you don't have access to it.
                    </p>
                    <Link href="/certificates">
                      <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200">
                        Back to Certificates
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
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
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <Link href="/certificates">
                <Button variant="ghost" className="mb-4 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Certificates
                </Button>
              </Link>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl p-6 shadow-md border-2 border-gray-200">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
                    <div className="p-2 bg-blue-100 rounded-xl mr-3">
                      <FileCheck className="h-7 w-7 text-blue-600" />
                    </div>
                    Certificate Details
                  </h1>
                  <p className="text-gray-600">Secure wipe certificate verification and details</p>
                </div>

                <Button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                >
                  {downloading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Downloading...
                    </div>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Certificate Overview */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl font-bold text-gray-900">Certificate Information</CardTitle>
                      <Badge className="bg-green-100 text-green-700 border-2 border-green-300 px-3 py-1 rounded-full font-semibold">
                        <CheckCircle2 className="h-4 w-4 mr-1 inline" />
                        Verified
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Certificate ID</p>
                        <p className="font-mono text-sm text-gray-900 break-all">{certificate.certificate_id}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Issuer</p>
                        <p className="text-gray-900 font-medium">{certificate.issuer}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2">User ID</p>
                        <p className="font-mono text-sm text-gray-900">{certificate.user_id}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2 flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Issue Date
                        </p>
                        <p className="text-gray-900 font-medium">{formatDate(certificate.created_at)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Device Information */}
                <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                      <div className="p-2 bg-purple-100 rounded-lg mr-2">
                        <HardDrive className="h-5 w-5 text-purple-600" />
                      </div>
                      Device Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Device ID</p>
                        <p className="font-mono text-sm text-gray-900">{certificate.device_id}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Model</p>
                        <p className="text-gray-900 font-medium">{certificate.device?.model || "N/A"}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Firmware</p>
                        <p className="text-gray-900 font-medium">{certificate.device?.firmware || "N/A"}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="text-sm font-semibold text-gray-600 mb-2">Capacity</p>
                        <p className="text-gray-900 font-medium">{certificate.device?.capacity_gb || "N/A"} GB</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Wipe Details */}
                <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                      <div className="p-2 bg-red-100 rounded-lg mr-2">
                        <Shield className="h-5 w-5 text-red-600" />
                      </div>
                      Wipe Operation Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {certificate.wipe && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-sm font-semibold text-gray-600 mb-2">Wipe Method</p>
                          <p className="text-gray-900 font-medium">{certificate.wipe.method || "N/A"}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-sm font-semibold text-gray-600 mb-2">Passes</p>
                          <p className="text-gray-900 font-medium">{certificate.wipe.passes || "N/A"}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-sm font-semibold text-gray-600 mb-2">Start Time</p>
                          <p className="text-gray-900 font-medium">
                            {certificate.wipe.start_time ? formatDate(certificate.wipe.start_time) : "N/A"}
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-sm font-semibold text-gray-600 mb-2">End Time</p>
                          <p className="text-gray-900 font-medium">
                            {certificate.wipe.end_time ? formatDate(certificate.wipe.end_time) : "N/A"}
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Security Status */}
                <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-gray-900">Security Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between bg-green-50 rounded-lg p-3 border border-green-200">
                      <span className="text-gray-700 font-medium">Digital Signature</span>
                      <Badge className="bg-green-100 text-green-700 border border-green-300 px-2 py-1 rounded-full text-xs font-semibold">
                        Valid
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between bg-green-50 rounded-lg p-3 border border-green-200">
                      <span className="text-gray-700 font-medium">Tamper Detection</span>
                      <Badge className="bg-green-100 text-green-700 border border-green-300 px-2 py-1 rounded-full text-xs font-semibold">
                        Intact
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between bg-green-50 rounded-lg p-3 border border-green-200">
                      <span className="text-gray-700 font-medium">Chain of Trust</span>
                      <Badge className="bg-green-100 text-green-700 border border-green-300 px-2 py-1 rounded-full text-xs font-semibold">
                        Verified
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Compliance */}
                <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-gray-900">Compliance Standards</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center bg-gray-50 rounded-lg p-3 border border-gray-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-900 font-medium">DoD 5220.22-M</span>
                    </div>
                    <div className="flex items-center bg-gray-50 rounded-lg p-3 border border-gray-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-900 font-medium">NIST 800-88</span>
                    </div>
                    <div className="flex items-center bg-gray-50 rounded-lg p-3 border border-gray-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-900 font-medium">HIPAA Compliant</span>
                    </div>
                    <div className="flex items-center bg-gray-50 rounded-lg p-3 border border-gray-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-900 font-medium">GDPR Compliant</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <Card className="bg-white border-2 border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-gray-900">Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link href="/verify">
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 h-11">
                        <FileCheck className="h-4 w-4 mr-2" />
                        Verify Certificate
                      </Button>
                    </Link>
                    <Link href="/certificates">
                      <Button className="w-full bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300 hover:border-gray-400 rounded-lg font-semibold transition-all duration-200 h-11">
                        View All Certificates
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}