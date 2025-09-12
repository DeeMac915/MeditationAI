console.log('Register.tsx: File loading started');

import { useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import { useToast } from "@/hooks/useToast"
import { Mail } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

console.log('Register.tsx: All imports completed');

type RegisterForm = {
  email: string
}

export function Register() {
  const [loading, setLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const { toast } = useToast()
  const { sendMagicLink } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, getValues } = useForm<RegisterForm>()

  const onSubmit = async (data: RegisterForm) => {
    try {
      setLoading(true)
      await sendMagicLink(data.email);
      setEmailSent(true)
      toast({
        title: "Magic link sent",
        description: "Check your email for a magic link to create your account",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.message || "Failed to send magic link",
      })
    } finally {
      setLoading(false)
    }
  }

  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 p-4">
        <Card className="w-full max-w-md border-amber-200 shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center">
              <Mail className="h-6 w-6 text-amber-600" />
            </div>
            <CardTitle className="text-amber-900">Check your email</CardTitle>
            <CardDescription className="text-amber-700">
              We've sent a magic link to <strong>{getValues('email')}</strong>
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-amber-600">
              Click the link in your email to create your account and sign in. You can close this window.
            </p>
            <Button
              variant="outline"
              onClick={() => setEmailSent(false)}
              className="border-amber-300 text-amber-700 hover:bg-amber-50"
            >
              Send another link
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <Card className="w-full max-w-md border-amber-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-amber-900">Create your account</CardTitle>
          <CardDescription className="text-amber-700">
            Enter your email to receive a magic link
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-amber-800">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                {...register("email", { required: true })}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 focus:ring-amber-500"
              disabled={loading}
            >
              {loading ? (
                "Sending magic link..."
              ) : (
                <>
                  <Mail className="mr-2 h-4 w-4" />
                  Create Account
                </>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button
            variant="link"
            className="text-sm text-amber-600"
            onClick={() => navigate("/login")}
          >
            Already have an account? Sign in
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

console.log('Register.tsx: Register component exported');
console.log('Register.tsx: File loading completed')