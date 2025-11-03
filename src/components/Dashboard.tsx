import type { AxiosError } from "axios";
import { useMe, useLogout } from "@/hooks/authHooks";
import { getAccessToken, getRefreshToken } from "@/lib/authStorage";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function Dashboard() {
  const me = useMe(true);
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (me.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading user data...</p>
        </div>
      </div>
    );
  }

  if (me.isError) {
    let message = "Failed to load user data. Please try again.";
    const err = me.error as AxiosError | undefined;
    if (
      err?.response?.data &&
      typeof (err.response.data as any).error === "string"
    ) {
      message = (err.response.data as { error: string }).error;
    } else if (me.error instanceof Error) {
      message = me.error.message;
    }
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">You are signed in</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
          >
            {logoutMutation.isPending ? "Logging out..." : "Logout"}
          </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="relative overflow-hidden">
            <CardHeader>
              <CardTitle>Your profile</CardTitle>
              <CardDescription>Basic account information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                  {me.data?.name?.[0]?.toUpperCase() ||
                    me.data?.email?.[0]?.toUpperCase()}
                </div>
                <div className="space-y-1">
                  <div className="text-base font-medium">
                    {me.data?.name || "Demo User"}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {me.data?.email}
                  </div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3">
                <div className="rounded-md border p-3">
                  <div className="text-xs uppercase text-muted-foreground">
                    User ID
                  </div>
                  <div className="font-mono text-sm break-all">
                    {me.data?.id}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Token status</CardTitle>
              <CardDescription>Where your tokens are stored</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Access Token
                  </p>
                  <p className="text-xs font-mono break-all text-muted-foreground">
                    {getAccessToken()
                      ? `${getAccessToken()?.substring(0, 80)}...`
                      : "Not available"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {getAccessToken() ? "✓ In memory (session)" : "✗ Not set"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Refresh Token
                  </p>
                  <p className="text-xs font-mono break-all text-muted-foreground">
                    {getRefreshToken()
                      ? `${getRefreshToken()?.substring(0, 80)}...`
                      : "Not available"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {getRefreshToken()
                      ? "✓ localStorage (persistent)"
                      : "✗ Not set"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
