import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import { api } from "@/lib/api";

export interface UserRecord {
  _id: string;
  email: string;
  createdAt: string;
}

export const useMe = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["private", "me", user?.uid],
    queryFn: () => api<{ email: string; isAdmin: boolean }>("/me", { signedIn: true }),
    enabled: Boolean(user),
    staleTime: Infinity,
  });
};

export const useUsers = () =>
  useQuery({
    queryKey: ["private", "users"],
    queryFn: () => api<UserRecord[]>("/users", { signedIn: true }),
  });
