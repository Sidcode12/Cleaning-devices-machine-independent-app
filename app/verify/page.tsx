// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Navigation } from "@/components/navigation"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import { FileCheck, Upload, CheckCircle, XCircle, FileText } from "lucide-react"
// import { getProfile } from "@/lib/auth"
// import { verifyPDF } from "@/lib/api"

// export default function VerifyPage() {
//   const [user, setUser] = useState<any>(null)
//   const [loading, setLoading] = useState(true)
//   const [verifying, setVerifying] = useState(false)
//   const [dragActive, setDragActive] = useState(false)
//   const [file, setFile] = useState<File | null>(null)
//   const [result, setResult] = useState<any>(null)
//   const [error, setError] = useState("")
//   const router = useRouter()

//   useEffect(() => {
//     const loadUser = async () => {
//       const profile = await getProfile()
//       setUser(profile)
//       setLoading(false)
//     }
//     loadUser()
//   }, [router])

//   const handleDrag = (e: React.DragEvent) => {
//     e.preventDefault()
//     e.stopPropagation()
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true)
//     } else if (e.type === "dragleave") {
//       setDragActive(false)
//     }
//   }

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setDragActive(false)

//     const files = e.dataTransfer.files
//     if (files && files[0]) {
//       handleFileSelect(files[0])
//     }
//   }

//   const handleFileSelect = (selectedFile: File) => {
//     if (selectedFile.type !== "application/pdf") {
//       setError("Please select a PDF file")
//       return
//     }

//     setFile(selectedFile)
//     setError("")
//     setResult(null)
//   }

//   const handleVerify = async () => {
//     if (!file) return

//     setVerifying(true)
//     setError("")

//     try {
//       const verificationResult = await verifyPDF(file)
//       setResult(verificationResult)
//     } catch (err) {
//       setError("Verification failed. Please try again.")
//     }

//     setVerifying(false)
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
//       </div>
//     )
//   }

//   // Shared content used for both authenticated and anonymous layouts
//   const Content = () => (
//     <>
//       <h1 className="text-3xl font-bold text-foreground mb-4 flex items-center justify-center">
//         <FileCheck className="h-8 w-8 text-accent mr-2" />
//         Certificate Verification
//       </h1>
//       <p className="text-muted-foreground text-center mb-6">
//         Verify the authenticity of wipe certificates using cryptographic signatures
//       </p>

//       <Card className="bg-card border-border">
//         <CardHeader>
//           <CardTitle className="text-foreground text-center">Upload Certificate</CardTitle>
//           <CardDescription className="text-muted-foreground text-center">
//             Upload a PDF certificate to verify its authenticity and integrity
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           {error && (
//             <Alert className="mb-4 border-destructive bg-destructive/10">
//               <AlertDescription className="text-destructive">{error}</AlertDescription>
//             </Alert>
//           )}

//           <div
//             className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
//               dragActive ? "border-accent bg-accent/10" : "border-border hover:border-accent/50"
//             }`}
//             onDragEnter={handleDrag}
//             onDragLeave={handleDrag}
//             onDragOver={handleDrag}
//             onDrop={handleDrop}
//             role="presentation"
//           >
//             {file ? (
//               <div className="space-y-4">
//                 <FileText className="h-12 w-12 text-accent mx-auto" />
//                 <div>
//                   <p className="text-foreground font-medium text-center">{file.name}</p>
//                   <p className="text-sm text-muted-foreground text-center">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
//                 </div>
//                 <div className="flex gap-2 justify-center">
//                   <Button
//                     onClick={handleVerify}
//                     disabled={verifying}
//                     className="bg-accent hover:bg-accent/90 text-accent-foreground"
//                   >
//                     {verifying ? (
//                       <div className="flex items-center">
//                         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent-foreground mr-2"></div>
//                         Verifying...
//                       </div>
//                     ) : (
//                       <>
//                         <FileCheck className="h-4 w-4 mr-2" />
//                         Verify Certificate
//                       </>
//                     )}
//                   </Button>
//                   <Button
//                     variant="outline"
//                     onClick={() => setFile(null)}
//                     className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
//                   >
//                     Remove
//                   </Button>
//                 </div>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
//                 <div>
//                   <p className="text-foreground font-medium text-center">Drop your PDF certificate here</p>
//                   <p className="text-sm text-muted-foreground text-center">or click to browse files</p>
//                 </div>
//                 <input
//                   type="file"
//                   accept=".pdf"
//                   onChange={(e) => {
//                     const selectedFile = e.target.files?.[0]
//                     if (selectedFile) handleFileSelect(selectedFile)
//                   }}
//                   className="hidden"
//                   id="file-upload"
//                 />
//                 <label htmlFor="file-upload" className="flex justify-center">
//                   <Button
//                     variant="outline"
//                     className="border-accent text-accent hover:bg-accent hover:text-accent-foreground cursor-pointer bg-transparent"
//                     asChild
//                   >
//                     <span>Browse Files</span>
//                   </Button>
//                 </label>
//               </div>
//             )}
//           </div>
//         </CardContent>
//       </Card>

//       {/* Verification Result */}
//       {result && (
//         <Card className="bg-card border-border mt-6">
//           <CardHeader>
//             <CardTitle className="text-foreground flex items-center justify-center">
//               {result.valid ? (
//                 <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
//               ) : (
//                 <XCircle className="h-5 w-5 text-destructive mr-2" />
//               )}
//               Verification Result
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               <Alert
//                 className={`${
//                   result.valid ? "border-green-400 bg-green-400/10" : "border-destructive bg-destructive/10"
//                 }`}
//               >
//                 <AlertDescription className={result.valid ? "text-green-400" : "text-destructive"}>
//                   {result.message}
//                 </AlertDescription>
//               </Alert>
//             </div>
//           </CardContent>
//         </Card>
//       )}
//     </>
//   )

//   // If anonymous: center content and show small banner
//   if (!user) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center p-6">
//         <div className="w-full max-w-2xl space-y-4">
//           <Alert className="border-yellow-400 bg-yellow-50">
//             <AlertDescription className="text-yellow-700">
//               <strong>Notice:</strong> You’re not logged in — results won’t be saved to your account.
//             </AlertDescription>
//           </Alert>
//           <Content />
//         </div>
//       </div>
//     )
//   }

//   // Authenticated view: keep original layout with Navigation
//   return (
//     <div className="min-h-screen bg-background">
//       <Navigation />
//       <div className="md:pl-64">
//         <main className="p-6">
//           <div className="max-w-2xl mx-auto">
//             <Content />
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileCheck, Upload, CheckCircle, XCircle, FileText, Shield, AlertCircle } from "lucide-react"
import { getProfile } from "@/lib/auth"
import { verifyPDF } from "@/lib/api"

export default function VerifyPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [verifying, setVerifying] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    const loadUser = async () => {
      const profile = await getProfile()
      setUser(profile)
      setLoading(false)
    }
    loadUser()
  }, [router])

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFileSelect(files[0])
    }
  }

  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.type !== "application/pdf") {
      setError("Please select a PDF file")
      return
    }

    setFile(selectedFile)
    setError("")
    setResult(null)
  }

  const handleVerify = async () => {
    if (!file) return

    setVerifying(true)
    setError("")

    try {
      const verificationResult = await verifyPDF(file)
      setResult(verificationResult)
    } catch (err) {
      setError("Verification failed. Please try again.")
    }

    setVerifying(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading verification tool...</p>
        </div>
      </div>
    )
  }

  // Shared content used for both authenticated and anonymous layouts
  const Content = () => (
    <>
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center mb-4">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg">
            <FileCheck className="h-10 w-10 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Certificate Verification
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Verify the authenticity of wipe certificates using cryptographic signatures
        </p>
      </div>

      <Card className="bg-white border-2 border-gray-200 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 text-center flex items-center justify-center">
            <Shield className="h-6 w-6 text-blue-600 mr-2" />
            Upload Certificate
          </CardTitle>
          <CardDescription className="text-gray-600 text-center text-base">
            Upload a PDF certificate to verify its authenticity and integrity
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert className="mb-4 border-2 border-red-300 bg-red-50">
              <AlertDescription className="text-red-700 font-medium flex items-center">
                <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
              dragActive 
                ? "border-blue-500 bg-blue-50 scale-[1.02]" 
                : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            role="presentation"
          >
            {file ? (
              <div className="space-y-6">
                <div className="p-4 bg-blue-100 rounded-full inline-block">
                  <FileText className="h-12 w-12 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-900 font-bold text-lg">{file.name}</p>
                  <p className="text-sm text-gray-600 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={handleVerify}
                    disabled={verifying}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                  >
                    {verifying ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                        Verifying...
                      </div>
                    ) : (
                      <>
                        <FileCheck className="h-4 w-4 mr-2" />
                        Verify Certificate
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => setFile(null)}
                    className="bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300 hover:border-gray-400 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="p-4 bg-gray-100 rounded-full inline-block">
                  <Upload className="h-12 w-12 text-gray-400" />
                </div>
                <div>
                  <p className="text-gray-900 font-bold text-lg">Drop your PDF certificate here</p>
                  <p className="text-sm text-gray-600 mt-2">or click to browse files</p>
                </div>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0]
                    if (selectedFile) handleFileSelect(selectedFile)
                  }}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="flex justify-center">
                  <Button
                    className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 hover:border-blue-700 px-8 py-3 rounded-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
                    asChild
                  >
                    <span>Browse Files</span>
                  </Button>
                </label>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Verification Result */}
      {result && (
        <Card className={`mt-6 border-2 shadow-xl ${
          result.valid 
            ? "bg-green-50 border-green-300" 
            : "bg-red-50 border-red-300"
        }`}>
          <CardHeader>
            <CardTitle className="text-2xl font-bold flex items-center justify-center">
              {result.valid ? (
                <>
                  <div className="p-2 bg-green-100 rounded-full mr-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <span className="text-green-700">Verification Successful</span>
                </>
              ) : (
                <>
                  <div className="p-2 bg-red-100 rounded-full mr-3">
                    <XCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <span className="text-red-700">Verification Failed</span>
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert className={`border-2 ${
                result.valid 
                  ? "border-green-400 bg-white" 
                  : "border-red-400 bg-white"
              }`}>
                <AlertDescription className={`font-medium text-lg ${
                  result.valid ? "text-green-700" : "text-red-700"
                }`}>
                  {result.message}
                </AlertDescription>
              </Alert>
              
              {result.valid && (
                <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                  <div className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Certificate is authentic and unmodified</p>
                      <p className="text-gray-600">The cryptographic signature has been verified successfully. This certificate can be trusted.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )

  // If anonymous: center content and show small banner
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl space-y-6">
          <Alert className="border-2 border-yellow-300 bg-yellow-50 shadow-md">
            <AlertDescription className="text-yellow-800 font-medium flex items-start">
              <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Notice:</strong> You're not logged in — results won't be saved to your account.
              </div>
            </AlertDescription>
          </Alert>
          <Content />
        </div>
      </div>
    )
  }

  // Authenticated view: keep original layout with Navigation
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      <div className="md:pl-64">
        <main className="p-6">
          <div className="max-w-2xl mx-auto">
            <Content />
          </div>
        </main>
      </div>
    </div>
  )
}