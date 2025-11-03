import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { loginSchema, type LoginFormData } from "@/schemas/auth";
import { useLogin } from "@/hooks/authHooks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";

export function LoginForm() {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const loginMutation = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        setShowSuccess(true);
        navigate("/");
      },
      onError: (error) => {
        console.error(error);
      },
    });
  };

  let serverError: string | null = null;
  const err = loginMutation.error as AxiosError | undefined;
  if (
    err?.response?.data &&
    typeof (err.response.data as any).error === "string"
  ) {
    serverError = (err.response.data as { error: string }).error;
  } else if (loginMutation.error instanceof Error) {
    serverError = loginMutation.error.message;
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          Enter your credentials to access your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="text"
              placeholder="email@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          {loginMutation.isError && serverError && (
            <Alert variant="destructive">
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          {showSuccess && (
            <Alert>
              <AlertDescription>
                Login successful. Redirecting...
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
