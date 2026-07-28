"use client";

import { useState, useEffect } from "react";
import { User, Pencil, Save, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth-client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProfile, updateProfile } from "../gateways/profileCall";
import { toast } from "sonner";

export default function Profile({ user }) {
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",

    profession: "",
    budget: "",
    currency: "",
  });

  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });

  const users = data?.data;

  useEffect(() => {
    if (users) {
      setFormData({
        name: users.name || "",
        email: users.email || "",
        phone: users.phone || "",
        profession: users.profession || "",
        budget: users.budget || "",
        currency: users.currency || "INR",
      });
    }
  }, [users]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: updateProfile,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });

      toast.success("Profile updated successfully");

      setIsEditing(false);
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  async function handleSave() {
    await mutation.mutateAsync(formData);
  }

  const router = useRouter();

  async function handleLogout() {
    try {
      await authClient.signOut();
      router.replace("/login");
    } catch (error) {
      console.error(error);
      router.replace("/login");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border">
        {/* Header */}

        <div className="flex items-center justify-between border-b px-10 py-8">
          <div className="flex items-center gap-6">
            <div className="h-28 w-28 rounded-full bg-green-100 flex items-center justify-center overflow-hidden border-4 border-green-600">
              {user.image ? (
                <img
                  src={user.image}
                  className="h-full w-full object-cover"
                  width={38}
                  height={38}
                />
              ) : (
                <User size={55} className="text-green-600" />
              )}
            </div>

            <div>
              <h2 className="text-3xl font-bold">{user.name}</h2>

              <p className="text-gray-500 mt-1">
                Manage your profile information
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            {isEditing ? (
              <Button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700"
              >
                <Save className="mr-2 h-4 w-4" />
                Save
              </Button>
            ) : (
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-green-600 hover:bg-green-700"
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
            )}

            <Button variant="destructive" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Body */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10">
          {/* Name */}

          <div>
            <label className="text-sm font-medium text-gray-500">
              Full Name
            </label>

            <Input
              name="name"
              value={formData.name}
              disabled={!isEditing}
              onChange={handleChange}
              className="mt-2"
            />
          </div>

          {/* Email */}

          <div>
            <label className="text-sm font-medium text-gray-500">Email</label>

            <Input
              name="email"
              value={formData.email}
              disabled={!isEditing}
              onChange={handleChange}
              className="mt-2"
            />
          </div>

          {/* Password */}

          <div>
            <label className="text-sm font-medium text-gray-500">
              Password
            </label>

            <Input type="password" value="********" disabled />
          </div>

          {/* Phone */}

          <div>
            <label className="text-sm font-medium text-gray-500">
              Phone Number
            </label>

            <Input
              name="phone"
              value={formData.phone}
              disabled={!isEditing}
              onChange={handleChange}
              className="mt-2"
            />
          </div>

          {/* Budget */}

          <div>
            <label className="text-sm font-medium text-gray-500">
              Monthly Budget
            </label>

            <Input
              name="budget"
              value={formData.budget}
              disabled={!isEditing}
              onChange={handleChange}
              className="mt-2"
            />
          </div>

          {/* Profession */}

          <div>
            <label className="text-sm font-medium text-gray-500">
              Profession
            </label>

            {isEditing ? (
              <select
                name="profession"
                value={formData.profession}
                onChange={handleChange}
                className="mt-2 w-full h-10 rounded-md border border-gray-300 px-3"
              >
                <option value="Student">Student</option>
                <option value="Working">Working</option>
              </select>
            ) : (
              <Input value={formData.profession} disabled className="mt-2" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
