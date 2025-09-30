// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import Link from "next/link"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import { Shield, Eye, EyeOff, CheckCircle } from "lucide-react"
// import { register, getProfile } from "@/lib/auth"

// export default function RegisterPage() {
//   const [username, setUsername] = useState("")
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [confirmPassword, setConfirmPassword] = useState("")
//   const [showPassword, setShowPassword] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")
//   const [success, setSuccess] = useState(false)
//   const router = useRouter()

//   useEffect(() => {
//     const checkAuth = async () => {
//       const user = await getProfile()
//       if (user) {
//         router.push("/")
//       }
//     }
//     checkAuth()
//   }, [router])

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     setError("")

//     if (password !== confirmPassword) {
//       setError("Passwords do not match")
//       setLoading(false)
//       return
//     }

//     if (password.length < 6) {
//       setError("Password must be at least 6 characters long")
//       setLoading(false)
//       return
//     }

//     const result = await register(username, email, password)

//     if (result.success) {
//       setSuccess(true)
//       setTimeout(() => {
//         router.push("/login")
//       }, 2000)
//     } else {
//       setError(result.message || "Registration failed")
//     }

//     setLoading(false)
//   }

//   if (success) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center p-4">
//         <Card className="w-full max-w-md bg-card border-border">
//           <CardContent className="pt-6">
//             <div className="text-center">
//               <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
//               <h2 className="text-2xl font-bold text-foreground mb-2">Account Created!</h2>
//               <p className="text-muted-foreground mb-4">
//                 Your account has been successfully created. Redirecting to login...
//               </p>
//               <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-accent mx-auto"></div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         {/* Logo */}
//         <div className="flex items-center justify-center mb-8">
//           <Shield className="h-12 w-12 text-accent" />
//           <span className="ml-3 text-2xl font-bold text-foreground">SecureDrive</span>
//         </div>

//         <Card className="bg-card border-border">
//           <CardHeader className="space-y-1">
//             <CardTitle className="text-2xl font-bold text-center text-foreground">Create Account</CardTitle>
//             <CardDescription className="text-center text-muted-foreground">
//               Join the secure drive management platform
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {error && (
//                 <Alert className="border-destructive bg-destructive/10">
//                   <AlertDescription className="text-destructive">{error}</AlertDescription>
//                 </Alert>
//               )}

//               <div className="space-y-2">
//                 <Label htmlFor="username" className="text-foreground">
//                   Username
//                 </Label>
//                 <Input
//                   id="username"
//                   type="text"
//                   placeholder="Choose a username"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   required
//                   className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="email" className="text-foreground">
//                   Email
//                 </Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="password" className="text-foreground">
//                   Password
//                 </Label>
//                 <div className="relative">
//                   <Input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Create a password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent pr-10"
//                   />
//                   <Button
//                     type="button"
//                     variant="ghost"
//                     size="sm"
//                     className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? (
//                       <EyeOff className="h-4 w-4 text-muted-foreground" />
//                     ) : (
//                       <Eye className="h-4 w-4 text-muted-foreground" />
//                     )}
//                   </Button>
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="confirmPassword" className="text-foreground">
//                   Confirm Password
//                 </Label>
//                 <Input
//                   id="confirmPassword"
//                   type="password"
//                   placeholder="Confirm your password"
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                   required
//                   className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-accent focus:border-accent"
//                 />
//               </div>

//               <Button
//                 type="submit"
//                 className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <div className="flex items-center">
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent-foreground mr-2"></div>
//                     Creating Account...
//                   </div>
//                 ) : (
//                   "Create Account"
//                 )}
//               </Button>
//             </form>

//             <div className="mt-6 text-center">
//               <p className="text-sm text-muted-foreground">
//                 Already have an account?{" "}
//                 <Link href="/login" className="text-accent hover:text-accent/80 font-medium">
//                   Sign in
//                 </Link>
//               </p>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Security Notice */}
//         <div className="mt-6 text-center">
//           <p className="text-xs text-muted-foreground">🔒 Your data is protected with military-grade encryption</p>
//         </div>
//       </div>
//     </div>
//   )
// }
"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Eye, EyeOff, CheckCircle, User, Mail, Lock, ArrowLeft, Sparkles } from "lucide-react"
import { register, getProfile } from "@/lib/auth"

export default function RegisterPage() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const user = await getProfile()
      if (user) {
        router.push("/")
      }
    }
    checkAuth()
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long")
      setLoading(false)
      return
    }

    const result = await register(username, email, password)

    if (result.success) {
      setSuccess(true)
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    } else {
      setError(result.message || "Registration failed")
    }

    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-white border-2 border-gray-200 shadow-xl">
          <CardContent className="pt-12 pb-12">
            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-green-400 to-green-600 p-4 rounded-full">
                  <CheckCircle className="h-16 w-16 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Account Created!</h2>
              <p className="text-gray-600 text-lg mb-6">
                Your account has been successfully created. <br />
                Redirecting to login...
              </p>
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-200 border-t-blue-600"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back to Home Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors duration-200 group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <span className="ml-3 text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            SecureWipe
          </span>
        </div>

        <Card className="bg-white border-2 border-gray-200 shadow-xl">
          <CardHeader className="space-y-2 pb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="h-6 w-6 text-purple-600" />
              <CardTitle className="text-3xl font-bold text-center text-gray-900">
                Create Account
              </CardTitle>
            </div>
            <CardDescription className="text-center text-gray-600 text-base">
              Join the secure drive management platform
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <Alert className="border-2 border-red-300 bg-red-50">
                  <AlertDescription className="text-red-700 font-medium">{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="text-gray-700 font-semibold text-sm">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Choose a username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-semibold text-sm">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 font-semibold text-sm">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password (min. 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 pr-12 h-12 rounded-lg transition-all duration-200"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 px-2 hover:bg-gray-200 rounded-md transition-colors duration-200"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-500" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-500" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-700 font-semibold text-sm">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10 h-12 rounded-lg transition-all duration-200"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white h-12 text-base font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02]"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-3 border-white border-t-transparent mr-3"></div>
                    Creating Account...
                  </div>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link 
                  href="/login" 
                  className="text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors duration-200"
                >
                  Sign in instead
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 bg-white border-2 border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-center gap-2 text-gray-700">
            <Lock className="h-5 w-5 text-green-600" />
            <p className="text-sm font-medium">
              Your data is protected with military-grade encryption
            </p>
          </div>
        </div>

        {/* Additional Trust Signals */}
        <div className="mt-4 flex items-center justify-center gap-6 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <div className="h-2 w-2 bg-green-500 rounded-full"></div>
            Secure Connection
          </span>
          <span className="flex items-center gap-1">
            <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
            Data Encrypted
          </span>
          <span className="flex items-center gap-1">
            <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
            Privacy First
          </span>
        </div>
      </div>
    </div>
  )
}