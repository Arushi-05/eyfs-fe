import { loginUser, logoutUser, checkAuth } from "@/src/api/auth";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
export const AUTH_QUERY_KEY = ["auth", "me"];

export function useAuth() {
  const query = useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: checkAuth,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
  });
  const isLoggedIn = !!query.data;
  return { ...query, isLoggedIn };
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => loginUser(email, password),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: AUTH_QUERY_KEY,
      });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutUser,
    onSuccess: async () => {
      await Promise.all([
       queryClient.setQueryData(AUTH_QUERY_KEY, null),
       queryClient.cancelQueries({ queryKey: AUTH_QUERY_KEY }),
       queryClient.clear()
      ])
    },
  });
}
