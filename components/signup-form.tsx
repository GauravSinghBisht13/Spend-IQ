"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { TOAST_MESSAGES } from "../app/string/string";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [profession, setProfession] = useState("");
  const [budget, setBudget] = useState("");
  const [currency, setCurrency] = useState("INR");

  const router = useRouter();

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(TOAST_MESSAGES.ACCOUNT_CREATE_SUCCESS);

    router.push("/login");
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="rounded-3xl border-0 shadow-2xl shadow-green-100/50">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-3xl font-bold">
            Create your Account
          </CardTitle>

          <CardDescription className="text-base">
            Start managing your expenses in just a few seconds.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-6" onSubmit={handleSignup}>
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field>
                <FieldLabel className="mb-2">Full Name</FieldLabel>

                <Input
                  placeholder="John Doe"
                  className="h-11 rounded-xl"
                  onChange={(e) => setName(e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel className="mb-2">Email Address</FieldLabel>

                <Input
                  type="email"
                  placeholder="john@example.com"
                  className="h-11 rounded-xl"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field>
                <FieldLabel className="mb-2">Mobile Number</FieldLabel>

                <Input
                  type="tel"
                  placeholder="+91 9876543210"
                  className="h-11 rounded-xl"
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel className="mb-2">Profession</FieldLabel>

                <select
                  className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-green-500"
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                >
                  <option value="">Select Profession</option>
                  <option>Student</option>
                  <option>Working Professional</option>
                </select>
              </Field>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field>
                <FieldLabel className="mb-2">Password</FieldLabel>

                <Input
                  type="password"
                  placeholder="••••••••"
                  className="h-11 rounded-xl"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel className="mb-2">Confirm Password</FieldLabel>

                <Input
                  type="password"
                  placeholder="••••••••"
                  className="h-11 rounded-xl"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </Field>
            </div>

            {/* Budget */}
            <Field>
              <FieldLabel className="mb-2">Monthly Budget</FieldLabel>

              <div className="flex rounded-xl overflow-hidden border">
                <div className="bg-green-600 text-white flex items-center px-4 font-semibold">
                  ₹
                </div>

                <Input
                  type="number"
                  placeholder="50,000"
                  className="border-0 rounded-none h-11 focus-visible:ring-0"
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>
            </Field>

            <FieldDescription className="text-sm text-gray-500">
              Your budget helps us provide personalized spending insights.
            </FieldDescription>

            <Button className="w-full h-12 rounded-xl text-base font-semibold bg-green-600 hover:bg-green-700">
              Create Account
            </Button>

            <div className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <a
                href="/login"
                className="font-semibold text-green-600 hover:underline"
              >
                Login
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
