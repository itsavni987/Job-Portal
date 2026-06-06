"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Eye, EyeOff, Lock, Mail, User, UserCheck } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";
import {
  RegisterUserWithConfirmData,
  registerUserWithConfirmSchema,
} from "@/features/auth/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { registerUserAction } from "../server/auth.actions";

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterUserWithConfirmData>({
    resolver: zodResolver(registerUserWithConfirmSchema),

    // ✅ FIX 1: default value
    defaultValues: {
      role: "",
    },
  });

  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onSubmit = async (data: RegisterUserWithConfirmData) => {
    console.log("DATA:", data);

    const result = await registerUserAction(data);

    console.log("RESULT:", result);

    // ✅ FIX 2: safe check
    if (result?.status === "SUCCESS") {
      toast.success(result.message);

      if (data.role === "employer") router.push("/employer-dashboard");
      else router.push("/dashboard");
    } else {
      toast.error(result?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
            <UserCheck className="w-8 h-8 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl">Join Our Job Portal</CardTitle>
          <CardDescription>Create your account to get started</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* Name */}
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input {...register("name")} placeholder="Enter your full name" />
            </div>

            {/* Username */}
            <div className="space-y-2">
              <Label>Username *</Label>
              <Input {...register("userName")} placeholder="Choose username" />
              {errors.userName && (
                <p className="text-sm text-destructive">
                  {errors.userName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input type="email" {...register("email")} />
            </div>

            {/* ✅ FIXED ROLE SELECT */}
            <div className="space-y-2">
              <Label>I am a *</Label>
              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value || ""}   // ✅ FIX 3
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="applicant">Job Applicant</SelectItem>
                      <SelectItem value="employer">Employer</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label>Password *</Label>
              <Input
                type={showPassword ? "text" : "password"}
                {...register("password")}
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label>Confirm Password *</Label>
              <Input
                type={showConfirmPassword ? "text" : "password"}
                {...register("confirmPassword")}
              />
            </div>

            <Button type="submit" className="w-full">
              Create Account
            </Button>

            <p className="text-center text-sm">
              Already have an account?{" "}
              <Link href="/login" className="text-primary underline">
                Sign in here
              </Link>
            </p>

          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegistrationForm;