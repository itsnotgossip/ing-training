import { Suspense } from "react";
import { AuthCard } from "@/components/AuthCard";
import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  // Set once the training's front page lives on the main website, so people
  // who land here first can find out what the training is.
  const aboutUrl = process.env.MAIN_SITE_TRAINING_URL;

  return (
    <AuthCard title="Log in">
      <Suspense>
        <LoginForm />
      </Suspense>
      {aboutUrl && (
        <p className="mt-6 border-t border-lilac-200 pt-5 text-center text-sm">
          New here?{" "}
          <a href={aboutUrl} className="font-bold text-pink hover:underline">
            Find out about the training
          </a>
        </p>
      )}
    </AuthCard>
  );
}
