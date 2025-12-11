'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Workflow } from "lucide-react";
import { useAuth, useUser } from "@/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fill="currentColor"
      d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.36 1.67-4.66 1.67-3.86 0-6.99-3.16-6.99-7.02s3.13-7.02 6.99-7.02c2.2 0 3.63.86 4.47 1.64l2.69-2.69C18.02 2.73 15.65 1.5 12.48 1.5 7.02 1.5 3 5.58 3 11s4.02 9.5 9.48 9.5c2.79 0 4.9-1.02 6.55-2.73 1.74-1.84 2.33-4.35 2.33-6.55 0-.75-.07-1.45-.2-2.18h-8.88Z"
    />
  </svg>
);

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);


  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push('/dashboard');
    } catch (error) {
      console.error("Error signing in with Google: ", error);
    }
  };
  
  if (isUserLoading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm mx-4 shadow-2xl">
        <CardHeader className="text-center">
            <div className="flex items-center justify-center mb-4">
                <Workflow className="w-12 h-12 text-primary" />
            </div>
          <h1 className="text-3xl font-bold font-headline">TaskFlow Collab</h1>
          <CardDescription>The ultimate platform for collaborative success.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleSignIn} variant="default" className="w-full bg-primary hover:bg-primary/90">
              <GoogleIcon className="w-5 h-5 mr-2" />
              Sign in with Google
          </Button>
          <div className="text-center text-sm text-muted-foreground">
            <Link href="/dashboard" className="transition-colors hover:text-primary">
              or continue as a guest
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
